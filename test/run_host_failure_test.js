#!/usr/bin/env node
// Host-API test: a host function that fails with something other than an Error. JavaScript throws
// any value and a Promise rejects with any, and each is an error the script can read: an error
// Result from a registered function, a runtime error from one put into visitor.functions. A thrown
// text used to be lost, a rejection with nothing ended the Node process (or left the script waiting),
// and an `onerror` handler did not run. Prints "OK" when every case behaves.
import antlr4 from 'antlr4';
import ProperTeeLexer from '../ProperTeeLexer.js';
import ProperTeeParser from '../ProperTeeParser.js';
import ProperTeeCustomVisitor from '../ProperTeeCustomVisitor.js';
import Scheduler from '../Scheduler.js';

const problems = [];
const giveUp = setTimeout(() => { console.log('a script waits without end'); process.exit(1); }, 20000);

// The lines the script writes, then the run's own error if it fails.
async function run(register, source) {
    const lines = [];
    const print = (...args) => lines.push(args.join(' '));
    const visitor = new ProperTeeCustomVisitor({}, {}, { stdout: print, stderr: print }, {});
    register(visitor);
    const parser = new ProperTeeParser(new antlr4.CommonTokenStream(new ProperTeeLexer(new antlr4.InputStream(source))));
    try {
        await new Scheduler(visitor).run(visitor.visitRoot(parser.root()));
    } catch (e) {
        lines.push(`run failed: ${e?.message}`);
    }
    return lines.join('\n');
}

function check(name, actual, expected) {
    if (actual !== expected) problems.push(`${name}:\n--- expected\n${expected}\n--- actual\n${actual}`);
}

const cyclic = {};
cyclic.self = cyclic;
const hostile = { get message() { throw new Error('inner'); } };

// what is thrown, and the message the script gets
const cases = [
    ['an Error', new Error('no account'), 'no account'],
    ['an Error without a message', new Error(), 'Error'],
    ['a TypeError without a message', new TypeError(), 'TypeError'],
    ['a text', 'no account', 'no account'],
    ['an empty text', '', 'Error'],
    ['nothing', undefined, 'Error'],
    ['null', null, 'Error'],
    ['a number', 404, '404'],
    ['an object with a message', { message: 'no account', code: 7 }, 'no account'],
    ['an object without one', { code: 7, why: null }, '{"code":7,"why":null}'],
    ['an empty object', {}, 'Error'],
    ['a symbol', Symbol('s'), 'Symbol(s)'],
    ['an object without a prototype', Object.create(null), 'Error'],
    ['an object that holds itself', cyclic, 'Error'],
    ['an object that cannot be read', hostile, 'Error'],
];
for (const [name, thrown, text] of cases) {
    const call = 'r = GO()\nPRINT(r.status, r.ok, TYPE_OF(r.value), LEN(r.value), r.value)\nv = GO() otherwise "fallback"\nPRINT(v)';
    const expected = `error false string ${text.length} ${text}\nfallback`;
    check(`${name}, thrown`, await run(v => v.registerExternal('GO', () => { throw thrown; }), call), expected);
    check(`${name}, thrown by an asynchronous function`,
        await run(v => v.registerExternalAsync('GO', () => { throw thrown; }), call), expected);
    check(`${name}, a Promise rejected with it`,
        await run(v => v.registerExternalAsync('GO', () => Promise.reject(thrown)), call), expected);
    const at = `Runtime Error at line 4:5: ${text}`;
    check(`${name}, thrown by a function without a Result`,
        await run(v => { v.functions.GO = () => { throw thrown; }; },
            'onerror e do\n    PRINT("handler:", e.message, e.line)\nend\nr = GO()\nPRINT("never")'),
        `Runtime error: ${at}\nhandler: ${text} 4\nrun failed: ${at}`);
}

// What an asynchronous function gave cannot be copied: the script goes on with an error too.
const unreadable = { get size() { throw 'no size'; } };
check('a value that cannot be read',
    await run(v => v.registerExternalAsync('GO', async () => unreadable), 'PRINT(GO())'),
    `{ "status": 'error', "ok": false, "value": 'no size' }`);
check('a value that holds itself',
    await run(v => v.registerExternalAsync('GO', async () => cyclic), 'PRINT(GO().ok)'), 'false');

// In a thread: its own entry, and the others go on.
check('in a multi block', await run(v => {
    v.registerExternalAsync('LATER', () => Promise.reject());
    v.registerExternal('NOW', () => { throw 'no account'; });
    v.functions.PUT = () => { throw 'no table'; };
    v.registerExternalAsync('FINE', async () => 1);
}, `function later() do
    return LATER().value
end
function now() do
    return NOW().value
end
function put() do
    return PUT()
end
function fine() do
    return FINE().value
end
multi all do
    thread a: later()
    thread b: now()
    thread c: put()
    thread d: fine()
end
loop k, r in all do
    PRINT(k, r.status, r.value)
end`), `[THREAD ERROR] Runtime Error at line 8:12: no table
a done Error
b done no account
c error Runtime Error at line 8:12: no table
d done 1`);

// A rejection after the call's time is over changes nothing.
check('a late rejection', await run(v => {
    v.registerExternalAsync('GO', () => new Promise((_, reject) => setTimeout(reject, 40)), 10);
}, 'PRINT(GO().value)\nSLEEP(80)\nPRINT("goes on")'), 'timeout\ngoes on');

clearTimeout(giveUp);
if (problems.length === 0) {
    console.log('OK');
} else {
    console.log(problems.join('\n'));
    process.exit(1);
}
