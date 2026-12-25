#!/usr/bin/env node
// Runtime test: names that every JavaScript object has. `toString`, `constructor` and `__proto__` are
// names like any other: not defined until the script gives them a value, and then variables,
// parameters, members, keys in JSON or thread keys as the script wrote them. A write through
// `__proto__` reached the object all others inherit from, so another script of the same process saw
// it, and a member of that name was lost. The expected output is the Java runtime's. Prints "OK"
// when every case behaves.
import antlr4 from 'antlr4';
import ProperTeeLexer from '../ProperTeeLexer.js';
import ProperTeeParser from '../ProperTeeParser.js';
import ProperTeeCustomVisitor from '../ProperTeeCustomVisitor.js';
import Scheduler from '../Scheduler.js';

// The lines the script writes, its errors among them, and its own error if the run fails.
async function run(source, properties, options) {
    const lines = [];
    const print = (...args) => lines.push(args.join(' '));
    const visitor = new ProperTeeCustomVisitor(properties, {}, { stdout: print, stderr: print }, options);
    const parser = new ProperTeeParser(new antlr4.CommonTokenStream(new ProperTeeLexer(new antlr4.InputStream(source))));
    try {
        await new Scheduler(visitor).run(visitor.visitRoot(parser.root()));
    } catch (e) {
        lines.push('run failed: ' + e.message);
    }
    return lines.join('\n');
}

const failures = [];
async function expect(name, source, expected, properties = {}, options = {}) {
    const actual = await run(source, properties, options);
    if (actual !== expected) failures.push(`${name}:\n  expected ${JSON.stringify(expected)}\n  actual   ${JSON.stringify(actual)}`);
    // Whatever the script did, no other object of the process has gained a member.
    for (const key in {}) {
        failures.push(`${name}: every object now has '${key}'`);
        delete Object.prototype[key];
    }
}

const undefinedAt = (at, name) => `run failed: Runtime Error at line ${at}: Variable '${name}' is not defined`;
const notLocal = (at, name) => `${undefinedAt(at, name)} in local scope. Use ::${name} to access the global variable.`;

for (const properties of [{}, { _PROPS: {} }]) {   // a host can give `_PROPS` itself
    await expect('written, not defined', '__proto__.x = 1', undefinedAt('1:1', '__proto__'), properties);
    await expect('written as a global', '::__proto__.x = 1', undefinedAt('1:1', '__proto__'), properties);
    await expect('read, not defined', 'PRINT(toString)', undefinedAt('1:7', 'toString'), properties);
    await expect('a key, not defined', 'o = {}\no.$constructor = 1', undefinedAt('2:3', 'constructor'), properties);
}
await expect('written in a function', 'function f() do\n    __proto__.x = 1\nend\nf()', notLocal('2:5', '__proto__'));
await expect('read in a function', 'function f() do\n    return valueOf\nend\nf()', notLocal('2:12', 'valueOf'));
await expect('read in a thread', `function f() do
    return ::toString
end
multi r do
    thread a: f()
end`, "[THREAD ERROR] Runtime Error at line 2:12: Variable 'toString' is not defined");
await expect('read in a monitor', `multi r do
    thread a: LEN("x")
monitor 1000
    PRINT(::constructor)
end`, "[MONITOR ERROR] Runtime Error at line 4:11: Variable 'constructor' is not defined");

await expect('variables and parameters', `__proto__ = {"x": 1}
__proto__.x = 2
toString = 5
function f(__proto__, constructor) do
    valueOf = __proto__
    ::valueOf = constructor
    return [valueOf, constructor, ::__proto__]
end
PRINT(__proto__, toString, f(1, 2), valueOf)
loop __proto__, constructor in {"a": 1} do
    PRINT(__proto__, constructor)
end
r = JSON_PARSE("{") otherwise __proto__ do
    r = KEYS(__proto__)
end
PRINT(r)`, `{ "x": 2 } 5 [ 1, 2, { "x": 2 } ] 2
a 1
[ 'message', 'value' ]`);

await expect('members', `o = {"__proto__": {"a": 1}, "toString": 2}
PRINT(o, LEN(o), HAS_KEY(o, "a"), o == {"toString": 2})
c = o
c.__proto__.a = 9
c.__proto__.b = null
c.__proto__.b.d = [1]
PRINT(o.__proto__, c.__proto__, MERGE(o, {"__proto__": 3}), REMOVE_KEY(o, "__proto__"))
e = {}
e.__proto__ = 4
k = "__proto__"
e.$k = e.$k + 1
PRINT(e, e.constructor)`, `{ "__proto__": { "a": 1 }, "toString": 2 } 2 false false
{ "a": 1 } { "a": 9, "b": { "d": [ 1 ] } } { "__proto__": 3, "toString": 2 } { "toString": 2 }
run failed: Runtime Error at line 12:10: Property 'constructor' does not exist`);

await expect('JSON and properties', `v = JSON_PARSE(text).value
PRINT(v, JSON_FORMAT(v), HAS_KEY(v, "admin"))
PRINT(__proto__, _PROPS.__proto__, KEYS(_PROPS))`, `{ "__proto__": { "admin": true } } {"__proto__":{"admin":true}} false
7 7 [ 'text', '__proto__' ]`, JSON.parse('{"text": "{\\"__proto__\\": {\\"admin\\": true}}", "__proto__": 7}'));

await expect('threads', `__proto__ = {"g": 1}
function work(__proto__) do
    return {"__proto__": __proto__, "g": ::__proto__.g}
end
multi r do
    thread __proto__: work(1)
    thread toString: work({"__proto__": 2})
monitor 1000
    loop name, entry in r do
        PRINT(name, entry.value.returnValue)
    end
end
PRINT(r.__proto__.value, r.toString.value)
multi __proto__ do
    thread a: work(3)
end
PRINT(__proto__.a.value.g)`, `__proto__ { "__proto__": 1, "g": 1 }
toString { "__proto__": { "__proto__": 2 }, "g": 1 }
{ "__proto__": 1, "g": 1 } { "__proto__": { "__proto__": 2 }, "g": 1 }
1`);

// `__schedulerCommand` is what the runtime calls its own messages; as a member it is only a name.
await expect('a name of the runtime', `PRINT(MERGE({"__schedulerCommand": true, "type": "AWAIT_ASYNC"}, {"a": 1}))
PRINT(REMOVE_KEY({"__schedulerCommand": true, "type": "SLEEP", "a": 1}, "a"), SLEEP(1))`,
    `{ "__schedulerCommand": true, "type": 'AWAIT_ASYNC', "a": 1 }
{ "__schedulerCommand": true, "type": 'SLEEP' } {}`);

const modules = { constructor: `function set(v) do
    ::toString = v
end
function get() do
    return ::toString
end` };
await expect('a module', `import constructor as __proto__
__proto__::set({"__proto__": 1})
multi r do
    thread a: __proto__::get()
end
PRINT(r.a.value, __proto__::get())
__proto__.x = 1`, `{ "__proto__": 1 } { "__proto__": 1 }
${undefinedAt('7:1', '__proto__')}`, {},
    { moduleResolver: ({ moduleId }) => ({ moduleId, version: null, source: modules[moduleId] }) });

if (failures.length === 0) {
    console.log('OK');
} else {
    console.log(failures.join('\n'));
    process.exit(1);
}
