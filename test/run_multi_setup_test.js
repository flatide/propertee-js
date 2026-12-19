#!/usr/bin/env node
// Runtime test: each thread sets up its own multi blocks. A multi setup collects the `thread`
// statements of the thread that runs it — two workers can set up blocks of their own at once, a
// multi run inside a setup (directly or by a function) has its own, and a `thread` statement
// outside every setup of its own thread fails even while another thread is setting one up. The
// expected output is the Java runtime's. Prints "OK" when every case behaves.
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

// The script's printed lines, then its error message if it fails; and the distinct lines it wrote
// to stderr (a monitor's error repeats once per iteration, as often as the timing allows).
async function run(source) {
    const out = [];
    const err = [];
    const visitor = new ProperTeeCustomVisitor({}, {}, {
        stdout: (...args) => out.push(args.join(' ')),
        stderr: (...args) => {
            const line = args.join(' ');
            if (!err.includes(line)) err.push(line);
        }
    }, {});
    try {
        await new Scheduler(visitor).run(visitor.visitRoot(parse(source)));
    } catch (e) {
        out.push(e.message);
    }
    return { out: out.join('\n'), err: err.join('\n') };
}

const failures = [];
async function expect(name, source, expectedOut, expectedErr = '') {
    const actual = await run(source);
    if (actual.out !== expectedOut || actual.err !== expectedErr) {
        failures.push(`${name}:\n  expected ${JSON.stringify(expectedOut)} / stderr ${JSON.stringify(expectedErr)}`
            + `\n  actual   ${JSON.stringify(actual.out)} / stderr ${JSON.stringify(actual.err)}`);
    }
}
const notInMulti = at => `Runtime Error at line ${at}: thread can only be used inside multi blocks`;

const one = 'function one(n) do\n    return n\nend\n';

// Two workers, each running a multi block of its own; their setups interleave at statement
// boundaries.
await expect('two workers', one +
    'function pair() do\n' +
    '    multi inner do\n' +
    '        thread x: one(1)\n' +
    '        thread y: one(2)\n' +
    '    end\n' +
    '    return LEN(inner)\n' +
    'end\n' +
    'function triple() do\n' +
    '    multi inner do\n' +
    '        thread p: one(1)\n' +
    '        thread q: one(2)\n' +
    '        thread r: one(3)\n' +
    '    end\n' +
    '    return LEN(inner)\n' +
    'end\n' +
    'multi outer do\n' +
    '    thread first: pair()\n' +
    '    thread second: triple()\n' +
    'end\n' +
    'PRINT(outer.first.value, outer.second.value)', '2 3');

// The same with dynamic keys, and with setups that sleep between their thread statements.
await expect('two workers, keys from a loop, setups that sleep', one +
    'function batch(names, wait) do\n' +
    '    multi inner do\n' +
    '        loop name in names do\n' +
    '            SLEEP(wait)\n' +
    '            thread $name: one(name)\n' +
    '        end\n' +
    '    end\n' +
    '    return KEYS(inner)\n' +
    'end\n' +
    'multi outer do\n' +
    '    thread first: batch(["x", "y", "z"], 30)\n' +
    '    thread second: batch(["p", "q"], 50)\n' +
    'end\n' +
    'PRINT(outer.first.value)\n' +
    'PRINT(outer.second.value)', "[ 'x', 'y', 'z' ]\n[ 'p', 'q' ]");

// A multi block inside a setup: the outer setup goes on collecting after it.
await expect('multi inside a setup', one +
    'multi outer do\n' +
    '    multi inner do\n' +
    '        thread a: one(1)\n' +
    '        thread b: one(2)\n' +
    '    end\n' +
    '    thread c: one(LEN(inner))\n' +
    '    thread d: one(inner.b.value)\n' +
    'end\n' +
    'PRINT(outer.c.value, outer.d.value)', '2 2');

// A function that runs a multi block, called in a setup and in a thread statement's argument.
await expect('function with a multi called in a setup', one +
    'function helper() do\n' +
    '    multi r do\n' +
    '        thread a: one(10)\n' +
    '    end\n' +
    '    return r.a.value\n' +
    'end\n' +
    'multi outer do\n' +
    '    v = helper()\n' +
    '    thread b: one(v)\n' +
    '    thread c: one(helper() + 1)\n' +
    'end\n' +
    'PRINT(outer.b.value, outer.c.value)', '10 11');

// A worker's thread statement outside a multi block fails while another worker is in a setup,
// and does not join that worker's block.
await expect('thread statement outside a setup of its own thread', one +
    'function slowSetup() do\n' +
    '    multi inner do\n' +
    '        SLEEP(200)\n' +
    '        thread a: one(1)\n' +
    '    end\n' +
    '    return KEYS(inner)\n' +
    'end\n' +
    'function stray() do\n' +
    '    thread z: one(9)\n' +
    '    return "stray ran"\n' +
    'end\n' +
    'multi outer do\n' +
    '    thread first: slowSetup()\n' +
    '    thread second: stray()\n' +
    'end\n' +
    'PRINT(outer.first.value)\n' +
    'PRINT(outer.second.status, outer.second.value)',
    `[ 'a' ]\nerror ${notInMulti('12:5')}`,
    `[THREAD ERROR] ${notInMulti('12:5')}`);

// A monitor body's thread statement fails, while a worker of its block is in a setup.
await expect('thread statement in a monitor body', one +
    'function setupSlow() do\n' +
    '    multi inner do\n' +
    '        SLEEP(300)\n' +
    '        thread a: one(1)\n' +
    '    end\n' +
    '    return KEYS(inner)\n' +
    'end\n' +
    'multi outer do\n' +
    '    thread first: setupSlow()\n' +
    'monitor 100\n' +
    '    thread m: one(5)\n' +
    'end\n' +
    'PRINT(outer.first.status, outer.first.value)',
    "done [ 'a' ]",
    `[MONITOR ERROR] ${notInMulti('14:5')}`);

// Outside every multi block, as before.
await expect('thread statement at the top level', one + 'thread z: one(1)', notInMulti('4:1'));

if (failures.length === 0) {
    console.log('OK');
} else {
    console.log(failures.join('\n'));
    process.exit(1);
}
