#!/usr/bin/env node
// Host-API test: the script works on copies of the properties the host gives. What it writes into one
// stays in the script, `_PROPS` keeps the inputs, and what the host does to its object during the run
// does not reach the script, a loop over it included. Prints "OK" when every case behaves.
import antlr4 from 'antlr4';
import ProperTeeLexer from '../ProperTeeLexer.js';
import ProperTeeParser from '../ProperTeeParser.js';
import ProperTeeCustomVisitor from '../ProperTeeCustomVisitor.js';
import Scheduler from '../Scheduler.js';

const problems = [];

async function run(properties, source, during = () => {}) {
    const before = JSON.stringify(properties);
    const lines = [];
    const print = (...args) => lines.push(args.join(' '));
    const visitor = new ProperTeeCustomVisitor(properties, {}, { stdout: print, stderr: print }, {});
    visitor.registerExternal('HOST_CHANGES', () => { during(properties); return true; });
    const parser = new ProperTeeParser(new antlr4.CommonTokenStream(new ProperTeeLexer(new antlr4.InputStream(source))));
    try {
        await new Scheduler(visitor).run(visitor.visitRoot(parser.root()));
    } catch (e) {
        lines.push(e.message);
    }
    return { output: lines.join('\n'), unchanged: JSON.stringify(properties) === before };
}

function check(name, actual, expected) {
    if (actual !== expected) problems.push(`${name}:\n--- expected\n${expected}\n--- actual\n${actual}`);
}

// The script writes: into a property, into _PROPS, from a function and from a multi setup
// (whose threads see the globals of the block's start).
const written = await run(
    { user: { name: 'Test', score: 100 }, list: [{ n: 1 }, { n: 2 }] },
    `user.score = user.score + 10
PRINT(user.score, _PROPS.user.score)
_PROPS.user.score = 1
PRINT(user.score, _PROPS.user.score)
function rename() do
    ::user.name = "changed"
    return ::user.name + " " + ::_PROPS.user.name
end
PRINT(rename())
function read() do
    loop v in ::list do
        SLEEP(1)
        PRINT("thread", v.n)
    end
end
multi r do
    thread a: read()
    ::list.2.n = "setup"
end
PRINT(list.2.n, _PROPS.list.2.n)
list.3.n = 1`);
check('the script writes into a property', written.output, `110 100
110 1
changed Test
thread 1
thread 2
setup 2
Runtime Error at line 21:1: Array index out of bounds`);
check("the host's object is unchanged", String(written.unchanged), 'true');

// The host changes its object while the script goes over the property.
const during = await run(
    { orders: [{ id: 1 }, { id: 2 }] },
    `loop order in orders do
    HOST_CHANGES()
    PRINT(order.id, LEN(orders))
end
PRINT(orders.2.id, _PROPS.orders.2.id)`,
    (properties) => { properties.orders[1].id = 'host'; properties.orders.push({ id: 3 }); });
check('the host changes its object during the run', during.output, `1 2
2 2
2 2`);

// Given as `_PROPS` by the host itself
const own = await run({ _PROPS: { a: { b: 1 } } }, '_PROPS.a.b = 2\nPRINT(_PROPS.a.b)');
check('a _PROPS of the host', `${own.output} ${own.unchanged}`, '2 true');

console.log(problems.length === 0 ? 'OK' : problems.join('\n'));
