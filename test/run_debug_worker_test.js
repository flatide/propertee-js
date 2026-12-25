#!/usr/bin/env node
// Host-API debugger contract: worker debug/step stops carry logical-thread identity,
// stepping stays on the paused worker, and monitor bodies never stop.
import antlr4 from 'antlr4';
import ProperTeeLexer from '../ProperTeeLexer.js';
import ProperTeeParser from '../ProperTeeParser.js';
import ProperTeeCustomVisitor from '../ProperTeeCustomVisitor.js';
import Scheduler from '../Scheduler.js';

function parse(source) {
    const chars = new antlr4.InputStream(source);
    const lexer = new ProperTeeLexer(chars);
    lexer.removeErrorListeners();
    const tokens = new antlr4.CommonTokenStream(lexer);
    const parser = new ProperTeeParser(tokens);
    parser.removeErrorListeners();
    return parser.root();
}

const source = `function worker(n) do
    debug
    x = n + 1
    return x
end
multi r limit 1 do
    thread a: worker(1)
    thread b: worker(10)
monitor 1
    debug
end
PRINT(r.a.value, r.b.value)
`;

const stdout = [];
const stderr = [];
const visitor = new ProperTeeCustomVisitor({}, {}, {
    stdout: (...args) => stdout.push(args.join(' ')),
    stderr: (...args) => stderr.push(args.join(' '))
}, {});
const scheduler = new Scheduler(visitor);
const pauses = [];

scheduler.setDebugMode(true);
scheduler.setBreakpoints(new Set([4]));
scheduler.debugContinue();              // run to explicit debug; do not stop at program entry
scheduler.onStep = event => {
    if (!event.willPause) return;
    pauses.push({
        reason: event.reason,
        threadId: event.threadId,
        threadName: event.threadName,
        key: event.threadResultKey,
        line: event.line
    });
    // The resume command is asynchronous, like a UI/DAP request arriving after the stop event.
    setTimeout(() => {
        if (event.reason === 'debug') scheduler.debugStep();
        else scheduler.debugContinue();
    }, 0);
};

await scheduler.run(visitor.visitRoot(parse(source)));

const expectedPauses = [
    { reason: 'debug', threadId: 1, threadName: 'worker', key: 'a', line: 2 },
    { reason: 'step', threadId: 1, threadName: 'worker', key: 'a', line: 3 },
    { reason: 'breakpoint', threadId: 1, threadName: 'worker', key: 'a', line: 4 },
    { reason: 'debug', threadId: 2, threadName: 'worker', key: 'b', line: 2 },
    { reason: 'step', threadId: 2, threadName: 'worker', key: 'b', line: 3 },
    { reason: 'breakpoint', threadId: 2, threadName: 'worker', key: 'b', line: 4 }
];

if (JSON.stringify(pauses) !== JSON.stringify(expectedPauses)
        || JSON.stringify(stdout) !== JSON.stringify(['2 11'])
        || stderr.length !== 0) {
    console.error('worker debug mismatch');
    console.error('pauses', JSON.stringify(pauses));
    console.error('stdout', JSON.stringify(stdout));
    console.error('stderr', JSON.stringify(stderr));
    process.exit(1);
}

// Stepping: one stop for each statement, a SLEEP included, and one more for each iteration of a
// loop. The breakpoint is there because a step stays on its own thread, here the main one.
const stepped = `function work(n) do
    if true then
        PRINT(n, 1)
    end
    SLEEP(1)
    loop i in [1, 2] do
        PRINT(n, i + 1)
    end
end
multi limit 1 do
    thread a: work("a")
end
multi do
    thread a: PRINT("a")
    thread b: PRINT("b")
end
function stops() do
    if STOP_THREAD("a") == {} then
        PRINT("a stop is taken at the end of this statement")
        PRINT("never")
    end
end
multi do
    thread a: stops()
end
`;
const lines = [];
const output = [];
const print = (...args) => output.push(args.join(' '));
const stepper = new Scheduler(new ProperTeeCustomVisitor({}, {}, { stdout: print, stderr: print }, {}));
stepper.setDebugMode(true);
stepper.setBreakpoints(new Set([2]));
stepper.onStep = event => {
    if (!event.willPause) return;
    lines.push(event.line);
    setTimeout(() => {
        if (event.line === 10) stepper.debugContinue();
        else stepper.debugStep();
    }, 0);
};
await stepper.run(stepper.visitor.visitRoot(parse(stepped)));
const expectedLines = [1, 10, 2, 3, 5, 6, 6, 7, 6, 7];   // then on, to the end
if (JSON.stringify(lines) !== JSON.stringify(expectedLines)
        || JSON.stringify(output) !== JSON.stringify(['a 1', 'a 2', 'a 3', 'a', 'b',
        'a stop is taken at the end of this statement'])) {
    console.error('stepping mismatch');
    console.error('lines', JSON.stringify(lines));
    console.error('output', JSON.stringify(output));
    process.exit(1);
}

// A `debug` statement is one stop, with the reason `debug`, also when a step or a breakpoint gets to
// it: at the top level, in a block, in a function's body and in a multi block's worker.
const withDebug = `debug
x = 1
debug
if x == 1 then
    debug
    x = 2
end
function f() do
    debug
    return 1
end
x = f()
multi do
    thread a: f()
end
`;
const stops = { step: [], continue: [] };
for (const mode of ['step', 'continue']) {
    const scheduler = new Scheduler(new ProperTeeCustomVisitor({}, {}, { stdout() {}, stderr() {} }, {}));
    scheduler.setDebugMode(true);
    scheduler.setBreakpoints(new Set([3, 5, 9]));
    scheduler.onStep = event => {
        if (!event.willPause) return;
        stops[mode].push(event.threadId + ':' + event.line + ' ' + event.reason);
        setTimeout(() => { if (mode === 'step') scheduler.debugStep(); else scheduler.debugContinue(); }, 0);
    };
    await scheduler.run(scheduler.visitor.visitRoot(parse(withDebug)));
}
const expectedStops = {
    step: ['0:1 debug', '0:2 step', '0:3 debug', '0:4 step', '0:5 debug', '0:6 step', '0:8 step',
        '0:12 step', '0:9 debug', '0:10 step', '0:13 step', '0:14 step', '1:9 debug', '1:10 step'],
    continue: ['0:1 debug', '0:3 debug', '0:5 debug', '0:9 debug', '1:9 debug']
};
if (JSON.stringify(stops) !== JSON.stringify(expectedStops)) {
    console.error('debug statement mismatch');
    console.error('stops', JSON.stringify(stops));
    process.exit(1);
}

console.log('OK');
