#!/usr/bin/env node
// Runtime test: the call of a `thread` statement. Whatever fails in it once its arguments are
// evaluated — a name nobody has, FAIL, too many arguments — is that thread's error, and the run goes
// on; its arguments are copied at the statement; and a host function, an asynchronous one included,
// can be the thread's own function. The expected output is the Java runtime's. Prints "OK" when
// every case behaves.
import antlr4 from 'antlr4';
import ProperTeeLexer from '../ProperTeeLexer.js';
import ProperTeeParser from '../ProperTeeParser.js';
import ProperTeeCustomVisitor from '../ProperTeeCustomVisitor.js';
import Scheduler from '../Scheduler.js';

// The lines the script writes, its errors among them, and its own error if the run fails.
async function run(source) {
    const lines = [];
    const print = (...args) => lines.push(args.join(' '));
    const visitor = new ProperTeeCustomVisitor({}, {}, { stdout: print, stderr: print }, {});
    visitor.registerExternal('NOW', (text) => 'now ' + text);
    visitor.registerExternalAsync('LATER', async (text, ms) => {
        await new Promise(resolve => setTimeout(resolve, ms));
        if (text === 'broken') throw new Error('host failed');
        return 'later ' + text;
    });
    const parser = new ProperTeeParser(new antlr4.CommonTokenStream(new ProperTeeLexer(new antlr4.InputStream(source))));
    try {
        await new Scheduler(visitor).run(visitor.visitRoot(parser.root()));
    } catch (e) {
        lines.push('run failed: ' + e.message);
    }
    return lines.join('\n');
}

const failures = [];
async function expect(name, source, expected) {
    const actual = await run(source);
    if (actual !== expected) failures.push(`${name}:\n  expected ${JSON.stringify(expected)}\n  actual   ${JSON.stringify(actual)}`);
}

// One at a time, so that each failing thread has to let the next one start.
await expect('a call that fails', `function work(n) do
    return n
end
multi r limit 1 do
    thread unknown: NO_SUCH_FUNCTION()
    thread fail: FAIL("on purpose")
    thread unwrap: UNWRAP(ERR("no file"), "reading")
    thread many: work(1, 2)
    thread value: UNWRAP(OK("a value"))
    thread fine: work(3)
end
loop name, entry in r do
    PRINT(name, entry.status, entry.value)
end`, `[THREAD ERROR] Runtime Error at line 5:21: Unknown function 'NO_SUCH_FUNCTION'
[THREAD ERROR] Runtime Error at line 6:18: on purpose
[THREAD ERROR] Runtime Error at line 7:20: reading: no file
[THREAD ERROR] Runtime Error at line 8:18: Function 'work' expects 1 argument(s), but 2 were provided
unknown error Runtime Error at line 5:21: Unknown function 'NO_SUCH_FUNCTION'
fail error Runtime Error at line 6:18: on purpose
unwrap error Runtime Error at line 7:20: reading: no file
many error Runtime Error at line 8:18: Function 'work' expects 1 argument(s), but 2 were provided
value done a value
fine done 3`);

// Names every JavaScript object has are no functions of the language: valueOf() gave the script the
// runtime's own table of functions, the ones the host has blocked included.
await expect('a name of JavaScript objects', `multi r do
    thread a: valueOf()
end
PRINT(r.a.status)
PRINT(toString())`, `[THREAD ERROR] Runtime Error at line 2:15: Unknown function 'valueOf'
error
run failed: Runtime Error at line 5:7: Unknown function 'toString'`);

// What the setup changes after the statement reaches the threads after it only, and a value a
// thread returns shares nothing with the script's own.
await expect('arguments are copied at the statement', `function work(job) do
    return "did " + job.name
end
list = [[1], [2]]
multi r do
    job = {"retries": 3}
    loop name in ["a", "b"] do
        job.name = name
        thread $name: work(job)
    end
    thread json: JSON_FORMAT(job)
    thread turned: REVERSE(::list)
    job.name = "c"
end
r.turned.value.1.1 = "X"
PRINT(r.a.value, r.b.value, r.json.value, list)`,
    'did a did b {"retries":3,"name":"b"} [ [ 1 ], [ 2 ] ]');

await expect('a host function', `function waits(text) do
    return LATER(text, 10)
end
multi r do
    thread sync: NOW("a")
    thread async: LATER("b", 10)
    thread broken: LATER("broken", 10)
    thread inside: waits("c")
end
loop name, entry in r do
    PRINT(name, entry.status, entry.value.ok, entry.value.value)
end`, `sync done true now a
async done true later b
broken done false host failed
inside done true later c`);

// The others run while it waits, and a stop given meanwhile ends it once the host has answered.
await expect('stopped while it waits', `function stop() do
    SLEEP(20)
    PRINT("asks it to stop")
    STOP_THREAD("slow", "enough")
    SLEEP(20)
    PRINT("goes on")
end
multi r do
    thread slow: LATER("d", 120)
    thread s: stop()
end
PRINT(r.slow.status, r.slow.value, r.s.status)`, `asks it to stop
goes on
stopped enough done`);

if (failures.length === 0) {
    console.log('OK');
} else {
    console.log(failures.join('\n'));
    process.exit(1);
}
