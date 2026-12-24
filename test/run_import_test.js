import antlr4 from 'antlr4';
import ProperTeeLexer from '../ProperTeeLexer.js';
import ProperTeeParser from '../ProperTeeParser.js';
import ProperTeeCustomVisitor from '../ProperTeeCustomVisitor.js';
import Scheduler from '../Scheduler.js';

function parse(source) {
    const lexer = new ProperTeeLexer(new antlr4.InputStream(source));
    const parser = new ProperTeeParser(new antlr4.CommonTokenStream(lexer));
    lexer.removeErrorListeners();
    parser.removeErrorListeners();
    return parser.root();
}

function resolver(sources) {
    return ({ moduleId, version }) => {
        const identity = version === null ? moduleId : `${moduleId}.${version}`;
        if (!Object.prototype.hasOwnProperty.call(sources, identity)) return null;
        return { moduleId, version, sourceId: `module:${identity}`, source: sources[identity] };
    };
}

async function evaluate(visitor, source) {
    return new Scheduler(visitor).run(visitor.visitRoot(parse(source)));
}

function check(condition, message) {
    if (!condition) throw new Error(message);
}

const output = [];
const modules = resolver({
    ok: 'function value() do return 7 end\n',
    outer: 'import inner as i\nfunction value() do return 1 end\n',
    circle: 'import back as b\n',
    back: '\n import circle as c\n',
    lead: 'import circle as c\n',
    twice: 'import ok as a\nimport ok as b\n',
    config: 'function init(v) do ::v = v end\nfunction get() do return ::v end\n',
    report: 'import config as settings\nfunction make() do return settings::get() end\n'
        + 'function entrys() do return c::get() end\n',
    isolated: 'function read() do return ::secret end\n',
    threads: 'function echo(x) do return x end\n'
        + 'function start() do\n    thread d: ecko(1)\n    thread e: echo(1, 2)\n    thread f: ABS("a")\nend\n'
});
const visitor = new ProperTeeCustomVisitor({}, {}, {
    stdout: (...args) => output.push(args.join(' ')),
    stderr: () => {}
}, { sourceId: 'entry.tee', moduleResolver: modules });

async function errorOf(target, source) {
    try {
        await evaluate(target, source);
    } catch (e) {
        return e.message;
    }
    return 'no error';
}

// A later invalid import cannot execute entry code or leave an earlier alias installed. An error in a
// module's own import is reported in that module (spec v0.47.0: a module imports too).
for (const [name, expected] of Object.entries({
    outer: "Runtime Error at module:outer line 1:1: Module 'inner' was not found",
    circle: 'Runtime Error at module:back line 2:2: Circular import: circle -> back -> circle',
    lead: 'Runtime Error at module:back line 2:2: Circular import: circle -> back -> circle',   // not the way to it
    twice: "Runtime Error at module:twice line 2:1: Duplicate import of module 'ok'"
})) {
    const error = await errorOf(visitor, `import ok as good\nimport ${name} as bad\nPRINT("must not run")\n`);
    check(error === expected, `import of ${name}: ${error}`);
}
check(output.length === 0, 'entry side effect ran before all imports validated');

await evaluate(visitor, 'import ok as good\nPRINT(good::value())\n');
check(output.join('\n') === '7', 'failed import polluted the persistent visitor namespace');

// One instance of a module in a run, whoever imports it, and in a session when it is imported later.
// The host is asked once for a module, and a module sees its own aliases only.
const asked = [];
const shared = [];
const session = new ProperTeeCustomVisitor({}, {}, { stdout: (...args) => shared.push(args.join(' ')), stderr: () => {} },
    { sourceId: 'entry.tee', moduleResolver: (request) => { asked.push(request.moduleId); return modules(request); } });
await evaluate(session, 'import report as r\nimport config as c\nc::init("/etc/app")\nPRINT(r::make())\n');
check(shared.join() === '/etc/app', `the module was not shared: ${shared.join()}`);
check(asked.join() === 'report,config', `the host was asked for ${asked.join()}`);
check(await errorOf(session, 'r::entrys()\n')
    === "Runtime Error at module:report line 3:29: Unknown module alias 'c'", 'a module saw an alias of the entry');
const later = new ProperTeeCustomVisitor({}, {}, { stdout: (...args) => shared.push(args.join(' ')), stderr: () => {} },
    { sourceId: 'entry.tee', moduleResolver: modules });
await evaluate(later, 'import config as c\nc::init(1)\n');
await evaluate(later, 'import report as r\nPRINT(r::make())\nc::init(2)\nPRINT(r::make())\n');
check(shared.join() === '/etc/app,1,2', `the session has two instances of a module: ${shared.join()}`);

// Entry globals are not visible through an imported function.
const isolated = new ProperTeeCustomVisitor({}, {}, { stdout: () => {}, stderr: () => {} },
    { sourceId: 'entry.tee', moduleResolver: modules });
let isolatedFailure = false;
try {
    await evaluate(isolated,
        'import isolated as lib\nsecret = 99\nPRINT(lib::read())\n');
} catch (e) {
    isolatedFailure = e.message.includes('module:isolated line 1:27')
        && e.message.includes("Variable 'secret' is not defined");   // the spec's message (v0.37.0 fix)
}
check(isolatedFailure, 'module globals were not isolated from entry globals');

// A `thread` statement's call that fails is reported where the statement stands: in the entry when it
// calls an imported function, in the module when the module's function holds the statement.
const threadErrors = [];
await evaluate(new ProperTeeCustomVisitor({}, {}, {
    stdout: () => {},
    stderr: (...args) => threadErrors.push(args.join(' '))
}, { sourceId: 'entry.tee', moduleResolver: modules }), `import threads as t
multi r do
    thread a: t::ecko(1)
    thread b: t::echo(1, 2)
    thread c: ABS("a")
    t::start()
end
`);
const at = (place, message) => `[THREAD ERROR] Runtime Error at ${place}: ${message}`;
const expectedErrors = [
    at('entry.tee line 3:15', "Unknown function 'ecko'"),
    at('entry.tee line 4:15', "Function 'echo' expects 1 argument(s), but 2 were provided"),
    at('entry.tee line 5:15', 'ABS() requires numeric arguments'),
    at('module:threads line 3:15', "Unknown function 'ecko'"),
    at('module:threads line 4:15', "Function 'echo' expects 1 argument(s), but 2 were provided"),
    at('module:threads line 5:15', 'ABS() requires numeric arguments')
];
check(threadErrors.join('\n') === expectedErrors.join('\n'),
    `thread statement errors:\n${threadErrors.join('\n')}`);

console.log('OK');
