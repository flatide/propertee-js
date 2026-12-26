#!/usr/bin/env node
// Host-API test: a JS null the host gives, as a property or in a host function's result, is the
// script's null, the empty object, at any depth; and what the script hands the host has JS null in
// its place again. So it is for a function registered and for one put into visitor.functions. It used to stay a JS null in the script, which LEN, a loop, == {} and a write of
// a member do not take. Prints "OK" when every case behaves.
import antlr4 from 'antlr4';
import ProperTeeLexer from '../ProperTeeLexer.js';
import ProperTeeParser from '../ProperTeeParser.js';
import ProperTeeCustomVisitor from '../ProperTeeCustomVisitor.js';
import Scheduler from '../Scheduler.js';

const problems = [];

async function run(properties, source) {
    const lines = [];
    const got = [];
    const print = (...args) => lines.push(args.join(' '));
    const visitor = new ProperTeeCustomVisitor(properties, {}, { stdout: print, stderr: print }, {});
    const functions = {
        ROW: () => ({ id: 1, manager: null, tags: [null] }),
        NULL: () => null,
        NOTHING: () => {},
        SAVE: (...args) => { got.push(args); return args[0]; }
    };
    for (const [name, body] of Object.entries(functions)) {
        visitor.registerExternal(name, body);
        visitor.registerExternalAsync('LATER_' + name, async (...args) => body(...args));
        visitor.functions['PUT_' + name] = body;   // no Result: the value itself
    }
    const parser = new ProperTeeParser(new antlr4.CommonTokenStream(new ProperTeeLexer(new antlr4.InputStream(source))));
    let value;
    let handled;
    try {
        value = await new Scheduler(visitor).run(visitor.visitRoot(parser.root()));
    } catch (e) {
        lines.push(e.message);
        handled = e.handler;
    }
    // JSON.stringify writes the runtime's own null as {}, so it shows which one the host got
    return { output: lines.join('\n'), got: JSON.stringify(got), result: JSON.stringify(visitor.scriptResult()),
        value: JSON.stringify(value), handled: JSON.stringify(handled?.value) };
}

function check(name, actual, expected) {
    if (actual !== expected) problems.push(`${name}:\n--- expected\n${expected}\n--- actual\n${actual}`);
}

// What works on {} works on a property that is null, or holds one.
const given = { n: null, user: { name: 'Kim', manager: null }, list: [null, 1] };
check('a null property', (await run(given, `PRINT(n, LEN(n), n == {}, n == null, TYPE_OF(n), KEYS(n), HAS_KEY(n, "a"))
loop v in n do
    PRINT("never")
end
loop k, v in user do
    PRINT(k, LEN(v))
end
PRINT(user.manager == {}, GET(user, "manager").value == null, HAS_KEY(user, "manager", "name"))
PRINT(LEN(list.1), JOIN(list, "-"), _PROPS.n == {}, JSON_FORMAT(_PROPS))
n.a = 1
user.manager.name = "Lee"
list.1.b = 2
PRINT(n, user, list)
PRINT(_PROPS)
PRINT(_PROPS.n.a)`)).output, `null 0 true true object [] false
name 3
manager 0
true true false
0 null-1 true {"n":null,"user":{"name":"Kim","manager":null},"list":[null,1]}
{ "a": 1 } { "name": 'Kim', "manager": { "name": 'Lee' } } [ { "b": 2 }, 1 ]
{ "n": null, "user": { "name": 'Kim', "manager": null }, "list": [ null, 1 ] }
Runtime Error at line 15:7: Property 'a' does not exist`);
check("the host's object is unchanged", JSON.stringify(given), '{"n":null,"user":{"name":"Kim","manager":null},"list":[null,1]}');

// A host function's result, and what the host gets as arguments. One that returns nothing gives {}.
const calls = `r = ROW()
PRINT(r.value, r.value.manager == {}, LEN(r.value.tags.1))
r.value.manager.name = "Lee"
PRINT(r.value.manager)
PRINT(NULL(), NULL().value == {})
PRINT(NOTHING(), NOTHING().value == {})
x = SAVE(user, n, null, {"a": [null]})
PRINT(x.value == user)`;
for (const [name, source] of [['registerExternal', calls],
    ['registerExternalAsync', calls.replace(/\b(ROW|NULL|NOTHING|SAVE)\(/g, 'LATER_$1(')]]) {
    const outcome = await run(given, source);
    check(name, outcome.output, `{ "id": 1, "manager": null, "tags": [ null ] } true 0
{ "name": 'Lee' }
{ "status": 'done', "ok": true, "value": null } true
{ "status": 'done', "ok": true, "value": {} } true
true`);
    check(name + ': the arguments', outcome.got, '[[{"name":"Kim","manager":null},null,null,{"a":[null]}]]');
}

const put = await run(given, `r = PUT_ROW()
PRINT(r, r.manager == {}, LEN(r.tags.1))
r.manager.name = "Lee"
PRINT(r.manager, PUT_NULL(), PUT_NULL() == {}, PUT_NOTHING())
PRINT(PUT_SAVE(user, n, null, {"a": [null]}) == user, IS_RESULT(PUT_SAVE(OK(null))))
multi t do
    thread a: PUT_NULL()
end
PRINT(t.a.value, LEN(t.a.value))`);
check('visitor.functions', put.output, `{ "id": 1, "manager": null, "tags": [ null ] } true 0
{ "name": 'Lee' } null true {}
true true
null 0`);
check('visitor.functions: the arguments', put.got,
    '[[{"name":"Kim","manager":null},null,null,{"a":[null]}],[{"status":"done","ok":true,"value":null}]]');

// A row without the key's value keeps its place in the order: null sorts as the text null.
const rows = [{ id: 'a', age: 30, name: 'zoe' }, { id: 'b', age: null, name: null }, { id: 'c', age: 5, name: 'amy' }];
check('SORT_BY with null', (await run({ rows }, `function ids(list) do
    all = ""
    loop row in list do
        all = all + row.id
    end
    return all
end
own = [{"id": "a", "age": 30}, {"id": "b", "age": null}, {"id": "c", "age": 5}]
PRINT(ids(SORT_BY(rows, "age")), ids(SORT_BY_DESC(rows, "age")), ids(SORT_BY(rows, "name")), ids(SORT_BY(own, "age")))`)).output,
    'cab bac cba cab');

// The run's result, however the host reads it.
const all = '{"user":{"name":"Kim","manager":null},"own":[null]}';
const returned = await run(given, 'return {"user": user, "own": [null]}');
check('a top-level return', `${returned.result} ${returned.value}`, `${all} ${all}`);
const lone = await run(given, 'return n');
check('return n', `${lone.result} ${lone.value}`, 'null null');
const global = await run(given, 'result = {"user": user, "own": [null]}');
check('the result global', `${global.result} ${global.value}`, `${all} ${all}`);
check('nothing returned', (await run(given, 'x = n')).result, '{}');
const failed = await run(given, 'onerror do\n    return user\nend\nFAIL("no")');
check("an onerror handler's value", failed.handled, '{"name":"Kim","manager":null}');

if (problems.length === 0) {
    console.log('OK');
} else {
    console.log(problems.join('\n'));
    process.exit(1);
}
