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
    isolated: 'function read() do return ::secret end\n',
    threads: 'function echo(x) do return x end\n'
        + 'function start() do\n    thread d: ecko(1)\n    thread e: echo(1, 2)\n    thread f: ABS("a")\nend\n'
});
const visitor = new ProperTeeCustomVisitor({}, {}, {
    stdout: (...args) => output.push(args.join(' ')),
    stderr: () => {}
}, { sourceId: 'entry.tee', moduleResolver: modules });

// A later invalid import cannot execute entry code or leave an earlier alias installed.
let failed = false;
try {
    await evaluate(visitor, 'import ok as good\nimport outer as bad\nPRINT("must not run")\n');
} catch (e) {
    failed = e.message.includes("module:outer line 1:1")
        && e.message.includes('cannot contain import statements');
}
check(failed, 'nested import was not rejected with module source identity');
check(output.length === 0, 'entry side effect ran before all imports validated');

await evaluate(visitor, 'import ok as good\nPRINT(good::value())\n');
check(output.join('\n') === '7', 'failed import polluted the persistent visitor namespace');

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
