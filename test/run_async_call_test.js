#!/usr/bin/env node
// Runtime test: a call of an asynchronous host function inside a statement. The thread waits at the
// call and goes on with its result, so what the statement did before the call happens once, and the
// host is asked once for each call. Statements used to run again from the start when the host had
// answered: a call after a function of several statements, or with an argument that differs each
// time, never ended and asked the host again and again. Prints "OK" when every case behaves.
import antlr4 from 'antlr4';
import ProperTeeLexer from '../ProperTeeLexer.js';
import ProperTeeParser from '../ProperTeeParser.js';
import ProperTeeCustomVisitor from '../ProperTeeCustomVisitor.js';
import Scheduler from '../Scheduler.js';

const MAX_ASKED = 40;   // a statement that repeats its call ends here, as the run's error

// The lines the script writes and its own error if the run fails, then what the host was asked.
async function run(source) {
    const lines = [];
    const asked = [];
    const print = (...args) => lines.push(args.join(' '));
    const visitor = new ProperTeeCustomVisitor({}, {}, { stdout: print, stderr: print }, { maxIterations: 5 });
    const scheduler = new Scheduler(visitor);
    const ask = (text) => {
        asked.push(text);
        if (asked.length === MAX_ASKED) scheduler.threads.get(0).generator.next = () => { throw new Error('asked again and again'); };
        return asked.length;
    };
    visitor.registerExternalAsync('ASK', async (text) => ask(text) && 'answer ' + text);
    visitor.registerExternalAsync('COUNT', async () => ask('count'));
    // the first call has no answer in its time; it comes while the second one waits for its own
    let answerFirst;
    visitor.registerExternalAsync('SLOW_FIRST', (text) => {
        if (ask(text) === 1) return new Promise(resolve => { answerFirst = resolve; });
        answerFirst('answer 1');
        return new Promise(resolve => setTimeout(() => resolve('answer 2'), 20));
    }, 300);
    // the answer is there at once, but the scheduler looks for it only after the call's time
    visitor.registerExternalAsync('IN_TIME', async (text) => {
        scheduler.threads.get(0).asyncCall.startedAt -= 10000;
        return 'answer ' + text;
    }, 5000);
    // two that answer at once; the first fails while there is no job
    const jobs = [];
    visitor.registerExternal('ADD_JOB', (job) => { jobs.push(job); return true; });
    visitor.registerExternal('NEXT_JOB', () => {
        if (jobs.length === 0) throw new Error('no job');
        return jobs.shift();
    });
    const parser = new ProperTeeParser(new antlr4.CommonTokenStream(new ProperTeeLexer(new antlr4.InputStream(source))));
    try {
        await scheduler.run(visitor.visitRoot(parser.root()));
    } catch (e) {
        lines.push('run failed: ' + e.message);
    }
    return lines.join('\n') + '\nasked: ' + asked.join(', ');
}

const failures = [];
async function expect(name, source, expected) {
    const actual = await run(source);
    if (actual !== expected) failures.push(`${name}:\n  expected ${JSON.stringify(expected)}\n  actual   ${JSON.stringify(actual.slice(0, 600))}`);
}

await expect('after a function of several statements', `made = 0
function command(name) do
    PRINT("makes", name)
    ::made = ::made + 1
    return name + "!"
end
r = ASK(command("a"))
PRINT(r.value, made)
PRINT(command("b") + ASK(command("c")).value + command("d") + ASK("e").value, made)`,
`makes a
answer a! 1
makes b
makes c
makes d
b!answer c!d!answer e 4
asked: a!, c!, e`);

await expect('an argument that differs each time', `PRINT(COUNT(RANDOM()).value, COUNT(RANDOM()).value)`, `1 2
asked: count, count`);

await expect('the same call twice', `PRINT(COUNT().value, COUNT().value)
PRINT([COUNT().value, COUNT().value], {"a": COUNT().value})`, `1 2
[ 3, 4 ] { "a": 5 }
asked: count, count, count, count, count`);

// The condition of a loop is part of the loop: the rounds before it are not forgotten.
await expect('a condition', `n = 0
loop COUNT().value < 4 do
    n = n + 1
end
PRINT(n)
if COUNT().value == 1 then
    PRINT("no")
elseif COUNT().value == 6 then
    PRINT("yes")
end
loop COUNT().ok do
    n = n + 1
end`, `3
yes
run failed: Runtime Error at line 11:1: Loop exceeded maximum iterations (5). Use 'loop ... infinite do' if you need unlimited iterations.
asked: count, count, count, count, count, count, count, count, count, count, count, count`);

await expect('in threads', `function name(n) do
    x = "t"
    return x + n
end
function work(n) do
    PRINT("starts", n)
    return ASK(name(n)).value + ASK(name(n)).value
end
multi r do
    thread a: work(1)
    thread b: ASK(name(2))
    thread c: work(ASK(name(3)).value)
end
PRINT(r.a.value, r.b.value.value, r.c.value)`, `starts 1
starts answer t3
answer t1answer t1 answer t2 answer tanswer t3answer tanswer t3
asked: t3, t2, t1, tanswer t3, t1, tanswer t3`);

await expect('otherwise and an assignment to a member', `function place() do
    PRINT("place")
    return 2
end
o = {"list": [1, 2]}
o.list.$(place()) = ASK("x").value
PRINT(o)
v = ASK(place()) otherwise e do
    v = "failed"
end
PRINT(v)`, `place
{ "list": [ 1, 'answer x' ] }
place
answer 2
asked: x, 2`);

// The second call is the same as the first, whose late answer is not taken for it.
await expect('the same call after a timeout', `a = SLOW_FIRST("k")
b = SLOW_FIRST("k")
PRINT(a.value, b.value)`, `timeout answer 2
asked: k, k`);

await expect('an answer in time, noticed late', `PRINT(IN_TIME("k").value)`, `answer k
asked: `);

// A thread that stopped itself earlier in the statement ends there: the host is not asked, and a
// SLEEP does not wait.
await expect('a call after the thread stopped itself', `function load(k) do
    data = ERR("empty") otherwise return STOP_THREAD(k, "nothing to send")
    return data
end
function send(data) do
    answer = ASK(data)
    PRINT("sent")
end
function work(k) do
    send(load(k))
end
function direct(k) do
    x = [STOP_THREAD(k), ASK("directly")]
end
function wait(k) do
    if STOP_THREAD(k) == {} then
        SLEEP(300)
    end
end
function outer() do
    multi r do
        thread a: work("a")
        thread b: direct("b")
        thread c: wait("c")
    end
    PRINT(r.a.value, r.b.status, r.c.status)
end
function later() do
    SLEEP(100)
    PRINT("100 ms")
end
multi do
    thread : outer()
    thread : later()
end`, `nothing to send stopped stopped
100 ms
asked: `);

// A call that the host answers at once ends the thread's turn too: a loop that asks again and
// again, no statement of which ends, lets the other threads and the monitor run.
await expect('a loop that asks the host until it has something', `function consumer() do
    loop true infinite do
        job = NEXT_JOB() otherwise continue
        PRINT("got", job)
        break
    end
end
function producer() do
    PRINT("preparing")
    PRINT("adding")
    ADD_JOB("job 1")
end
function waits() do
    loop NEXT_JOB().ok == false infinite do
    end
end
multi r do
    thread a: consumer()
    thread b: producer()
end
PRINT(r.a.status, r.b.status)
multi r do
    thread a: waits()
monitor 50
    STOP_THREAD("a", "gave up")
end
PRINT(r.a.value)`, `preparing
adding
got job 1
done done
gave up
asked: `);

if (failures.length === 0) {
    console.log('OK');
} else {
    console.log(failures.join('\n'));
    process.exit(1);
}
