#!/usr/bin/env node
// Host-API test: a host function gets copies of the script's values, also one that answers at once
// (registerExternal). It got the values themselves, so a host that sorted an array in place or set a
// property changed the script's variable, and one that kept an argument saw it change later.
// Prints "OK" when every case behaves.
import antlr4 from 'antlr4';
import ProperTeeLexer from '../ProperTeeLexer.js';
import ProperTeeParser from '../ProperTeeParser.js';
import ProperTeeCustomVisitor from '../ProperTeeCustomVisitor.js';
import Scheduler from '../Scheduler.js';

async function run(source) {
    const lines = [];
    const print = (...args) => lines.push(args.join(' '));
    const visitor = new ProperTeeCustomVisitor({}, {}, { stdout: print, stderr: print }, {});
    let kept;
    const lowest = (list) => list.sort((a, b) => a - b)[0];
    const addTax = (order) => { order.tax = 10; order.lines.push('tax'); return order; };
    const isResult = (value) => { value.value = 'changed'; return value; };
    for (const [prefix, register] of [['', 'registerExternal'], ['LATER_', 'registerExternalAsync']]) {
        visitor[register](prefix + 'LOWEST', lowest);
        visitor[register](prefix + 'ADD_TAX', addTax);
        visitor[register](prefix + 'SAME', isResult);
        visitor[register](prefix + 'KEEP', (value) => { kept = value; return true; });
        visitor[register](prefix + 'KEPT', () => kept);
    }
    const parser = new ProperTeeParser(new antlr4.CommonTokenStream(new ProperTeeLexer(new antlr4.InputStream(source))));
    try {
        await new Scheduler(visitor).run(visitor.visitRoot(parser.root()));
    } catch (e) {
        lines.push('run failed: ' + e.message);
    }
    return lines.join('\n');
}

const script = `list = [3, 1, 2]
PRINT(LOWEST(list).value, list)
order = {"total": 100, "lines": ["book"]}
answer = ADD_TAX(order)
PRINT(answer.value, order)
res = OK("mine")
answer = SAME(res)
PRINT(answer.value.value, IS_RESULT(answer.value), res.value)
note = {"n": 1}
x = KEEP(note)
note.n = 2
PRINT(KEPT().value, note)
function sorts() do
    return LOWEST(::list).value
end
function reads() do
    SLEEP(20)
    return ::list
end
multi r do
    thread a: sorts()
    thread b: reads()
    thread c: LOWEST(::list)
end
PRINT(r.a.value, r.b.value, r.c.value.value, list)`;
const expected = `1 [ 3, 1, 2 ]
{ "total": 100, "lines": [ 'book', 'tax' ], "tax": 10 } { "total": 100, "lines": [ 'book' ] }
changed true mine
{ "n": 1 } { "n": 2 }
1 [ 3, 1, 2 ] 1 [ 3, 1, 2 ]`;

const failures = [];
for (const [name, source] of [
    ['registerExternal', script],
    ['registerExternalAsync', script.replace(/\b(LOWEST|ADD_TAX|SAME|KEEP|KEPT)\(/g, 'LATER_$1(')]
]) {
    const actual = await run(source);
    if (actual !== expected) failures.push(`${name}:\n${actual}\nexpected\n${expected}`);
}

if (failures.length === 0) {
    console.log('OK');
} else {
    console.log(failures.join('\n'));
    process.exit(1);
}
