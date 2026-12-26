# ProperTee for JavaScript v0.5.0

A JavaScript implementation of the [ProperTee](https://github.com/flatide/ProperTee) language using **generator-based cooperative multithreading**. Built with ANTLR4 for parsing and JavaScript generators for scheduling — every interpreter method is a generator function, enabling a central scheduler to round-robin between threads at statement boundaries.

For language specification, syntax reference, and built-in functions, see the [ProperTee Language Home](https://github.com/flatide/ProperTee) — this repository keeps no copy of the specification ([`LANGUAGE.md`](https://github.com/flatide/ProperTee/blob/main/LANGUAGE.md)). See its [Changelog](https://github.com/flatide/ProperTee/blob/main/LANGUAGE.md#changelog) for what's new.

**[Try the Playground](https://flatide.github.io/propertee-js/)**

## Quick Start

```bash
npm install
./build-all.sh

# Run a script
node pt.js script.tee

# Interactive REPL
node pt.js
```

## How Concurrency Works

Every `visit*` method in the interpreter is a `function*` generator:

- **Statement visitors** `yield` after each statement -- the scheduler can switch threads here
- **Expression visitors** use `yield*` delegation -- expressions evaluate atomically
- Threads communicate with the scheduler via yield values (`SLEEP`, `SPAWN_THREADS`)

Thread functions are **pure** with respect to global state:
- Can read globals via a snapshot taken at `multi` block entry
- Cannot write globals (enforced at runtime)
- Return results via `thread key: func()` syntax; results assigned only after all threads complete
- No locks, no shared mutable state

With a `monitor` clause, each captured thread Result keeps its `status`/`ok`, while its copied
`value` becomes `{id, key, functionName, state, returnValue, shell}` for that monitor iteration.
`shell.output` is a default one-line progress tail when the host can provide it; no `tail` syntax
is required. The ordinary worker value is restored after `multi ... end` because the live result
collection is never mutated.

In scheduler debug mode, `debug` statements and breakpoints also stop inside `multi` workers.
Debug callbacks carry the worker's thread id/name/result key and pause reason; a requested step
stays on that worker. Monitor bodies are intentionally not debugged.

## Imports

```propertee
import util.file as file
import util.file.1 as old_file

file::init("/data")
PRINT(file::read("input.txt"))
```

Imported sources expose only root-level functions: top-level test code is skipped and globals are
private. An imported source can import others; a run has one instance of each module and version,
shared by every source that imports it, and a circular import is refused before the first statement
(spec v0.47.0). The Node CLI resolves modules below the entry directory
by default (`--module-root` overrides it), selecting the greatest numeric `file.N.tee` or falling
back to `file.tee` only when no numeric version exists. Browser embedders provide a synchronous
`moduleResolver({moduleId, version})` returning `{moduleId, version, sourceId, source}`.

## External Functions & Result Pattern

Host applications can register external functions. The call gives the script a Result: what the
function returns is its value, and what it throws an error carrying the message (spec v0.37.0, as
in the Java runtime — a Result the function builds itself nests inside):

```javascript
import ProperTeeCustomVisitor from './ProperTeeCustomVisitor.js';

const interpreter = new ProperTeeCustomVisitor();

interpreter.registerExternal("GET_BALANCE", (user) => {
    if (userExists(user)) return getBalance(user);
    throw new Error("account not found");
});
```

```
// ProperTee script checks the result:
res = GET_BALANCE("alice")
if res.ok == true then
    PRINT("Balance:", res.value)
else
    PRINT("Error:", res.value)
end
```

The function gets copies of the arguments: sorting an array it was given, or setting a property of an
object, does not change the script's variables. What it has to tell the script is its return value.
An argument is plain data: an object of a class (a `Date`, a `Map`, a connection) given to the script
as a property arrives without its methods. Give the script an id and look the object up in the function.

JavaScript's `null` is ProperTee's `null`, the empty object, in both directions and at any depth: a
`null` in a property or in what a function returns is `== {}` in the script, and a script's `null` is
`null` in the function's arguments and in the run's result (`visitor.scriptResult()`). A function that
returns nothing gives `{}`.

Throw an `Error` whose message the script's author can read. JavaScript can throw any value, and a
Promise can be rejected with any, so what is not an `Error` becomes a message too: a text is the
message itself, an object with a `message` gives that one, other data is written as JSON. Without
anything to say the message is the error's type name (`TypeError`), or `Error`.

## CLI Usage

```bash
node pt.js script.tee                          # run a script
node pt.js -p '{"width":100}' script.tee       # with built-in properties
node pt.js -f props.json script.tee             # properties from JSON file
node pt.js --max-iterations 5000 script.tee     # custom loop limit
node pt.js --module-root ./modules script.tee   # import root override
node pt.js --result-only script.tee            # print only the script's result, as JSON
node pt.js                                     # interactive REPL
```

REPL commands: `.vars` (show variables), `.exit` (quit).

`--result-only` discards the script's `PRINT` output and prints only its result as one line of
JSON: the top-level `return` value, else the final `result` global, else `{}` — the value TeeBox
reports for a run, and the same rule as the Java CLI's `propertee2 --result-only`. stderr output
(`[THREAD ERROR]`, warnings, a runtime error) is kept, and a runtime error exits 1; after a
failure the result is the value an `onerror` handler returned, when one ran (spec v0.37.0). A result
always fits JSON: numbers are finite (spec v0.36.0), so arithmetic past the range of numbers is a
runtime error (`Number overflow: the result is too large to represent`), not an Infinity that JSON
could not hold. The check of the result stays as a guard (spec v0.32.0). Options go
before the script path (later words are `_ARGS`); embedding hosts read the same value with
`visitor.scriptResult()` after the run.

## Build

```bash
# Full build (parser + browser bundle + docs)
./build-all.sh

# Or use npm scripts:
npm run build              # full build
npm run build:parser       # ANTLR4 parser regeneration only
npm run build:browser      # browser bundle only
npm run setup:antlr4       # one-time: wrap antlr4 runtime for browser
```

Prerequisites: [antlr4 CLI](https://www.antlr.org/) (`brew install antlr` on macOS), Node.js, `npm install`.

## Testing

```bash
# Run every fixture (test/*.tee) and the host-API tests
npm test

# Run a single test
./test/run_tests.sh test/16_thread_basic.tee
```

Each `test/*.tee` file has a matching `.expected` file. Sample scripts in `sample/` cover all language features.

## Embedding in a Web Page

```html
<script src="propertee-bundle.js"></script>

<script>
const properties = { user: { name: "Test", score: 100 } };
const scriptText = `
PRINT("Hello,", user.name)
user.score = user.score + 10
PRINT("New score:", user.score)
`;

const chars = new antlr4.InputStream(scriptText);
const lexer = new ProperTeeLexer(chars);
const tokens = new antlr4.CommonTokenStream(lexer);
const parser = new ProperTeeParser(tokens);
const tree = parser.root();

const visitor = new ProperTeeCustomVisitor(properties, {}, {
    stdout: (...args) => console.log(...args),
    stderr: (...args) => console.error(...args)
});
const scheduler = new Scheduler(visitor);
const mainGenerator = visitor.visitRoot(tree);
const result = await scheduler.run(mainGenerator);
</script>
```

The script works on copies of the properties, made in the `ProperTeeCustomVisitor` constructor: after
this run `properties.user.score` is still 100, and what the page does to `properties` later does not
reach the script. What the script has to tell the page is what it returns (`visitor.scriptResult()`).

Full example: [scratch.html](https://github.com/flatide/propertee-js/blob/main/docs/dist/scratch.html)

## Restricting Language Features

Hide keywords and block functions to create sandboxed environments:

```javascript
// Hide language keywords — scripts using them get a runtime error
visitor.setHiddenKeywords(["multi", "loop"]);

// Block specific functions
visitor.setIgnoredFunctions(["SHELL", "SLEEP"]);
```

Keywords that can be hidden: `if`, `loop`, `function`, `multi`, `thread`, `debug`. Both built-in and external functions can be blocked. A script that names a hidden keyword or blocked function **anywhere** (dead branches included) is refused at load, before the first statement runs (spec v0.14.0): `Runtime Error at line L:C: 'X' is not available in this environment`. `visitor.validate(tree)` lists every violation without running the script.

## Checking a Script (syntax + built-in typo lint)

`checkScript(source)` answers "does this script have a problem" in one call, without running it —
the parser plus a **zero-false-positive** unknown-built-in lint (ALL-CAPS names are reserved for
built-ins/host functions since spec v0.12.0, so an ALL-CAPS call outside the known set is a
guaranteed call-time failure; lowercase calls are never flagged). The playground runs it before
every execution; in the browser bundle it is exposed as `window.checkScript`.

```javascript
import checkScript from './checkScript.js';

checkScript('x = SHEL("echo hi")\n');
// { ok: false, problems: [{ kind: 'unknown-function', line: 1, column: 5,
//     message: "unknown function 'SHEL' (did you mean 'SHELL'?)",
//     name: 'SHEL', suggestion: 'SHELL' }] }
```

Problems carry `kind: 'syntax' | 'load' | 'unknown-function'` with lines and columns counted from
1, as in the runtime's error report (spec v0.37.0). A `load` problem is a rule the runtime refuses
a script for before it starts: a misplaced `onerror`, a `return` value on a later line, a `break`
or `continue` outside a loop. When syntax problems exist the other checks are skipped (they need a
clean tree). Hosts that registered external
functions pass their visitor so those names are recognized:
`checkScript(source, { visitor })`. The name set itself is available as
`visitor.knownFunctionNames()` (catalog + dispatched `FAIL`/`UNWRAP` + host-registered externals).

### Check-only embedding (validate without running)

An embedding host can pre-flight a script — e.g. before saving a user-submitted one — with the
same visitor it executes with, so its registered externals are part of the known set (and of the
"did you mean" suggestions). Nothing is executed:

```javascript
import checkScript from './checkScript.js';
import ProperTeeCustomVisitor from './ProperTeeCustomVisitor.js';

// The visitor you embed with — registered externals become known names
const visitor = new ProperTeeCustomVisitor({}, {}, { stdout() {}, stderr() {} }, {});
visitor.registerExternal("GET_BALANCE", (user) => balanceOf(user));

const userScript = 'res = GET_BALANC("alice")\nif res.ok == true then\n    PRINT(res.value)\nend\n';

const { ok, problems } = checkScript(userScript, { visitor });
if (!ok) {
    // Every reported problem is a guaranteed failure — safe to reject the script outright
    for (const p of problems) {
        console.error(`line ${p.line}:${p.column} [${p.kind}] ${p.message}`);
        // line 1:7 [unknown-function] unknown function 'GET_BALANC' (did you mean 'GET_BALANCE'?)
    }
}
```

In the browser the same call is `window.checkScript(source, { visitor })` — the playground runs
exactly this before every execution.

### Writing JSON from a host

JSON has no form for Infinity, -Infinity or NaN (spec v0.32.0). A host function that turns a script
value into JSON, as the playground's `WRITE_JSON_FILE` and `HTTP_POST` do, can use the runtime's own
check:

- `ProperTeeCustomVisitor.json(value, fn, name)` returns `JSON_FORMAT`'s text, or throws
  `Runtime Error: <fn>() <name>.list.2 is NaN, which JSON cannot represent`.
- `ProperTeeCustomVisitor.firstNonFinite(value, name)` returns `{path, number}` for the first such
  number, or `null`, without writing anything.

A function registered with `registerExternal` turns any throw into an error Result. For the throw
to be a runtime error, as in the built-ins, install the function in `visitor.functions` directly:
whatever it throws is then a runtime error at its call, in a `multi` worker too, so the script's
`onerror` handler sees it (spec v0.37.0). One that throws after calling the scheduler's
`debugStop()` stops the run instead: a stop asked for before an error is the stop's.

A script's numbers are finite since spec v0.36.0, so these checks matter only for values a host
builds itself. A host must not hand Infinity or NaN to a script either: an external's result
holding one becomes an error Result (`FN() result.2 is NaN, which ProperTee numbers cannot
represent`), and a property holding one makes the `ProperTeeCustomVisitor` constructor throw.

## Project Structure

| File | Role |
|---|---|
| `ProperTee.g4` | ANTLR4 grammar |
| `ProperTeeCustomVisitor.js` | Generator-based interpreter |
| `Scheduler.js` | Round-robin cooperative scheduler |
| `ThreadContext.js` | Per-thread state management |
| `checkScript.js` | One-call script check: syntax + built-in typo lint |
| `pt.js` | CLI runner and REPL |
| `build-browser.js` | Browser bundle generator |
| `docs/index.html` | Playground (GitHub Pages) |

## License

BSD 3-Clause License. See [LICENSE](LICENSE).
