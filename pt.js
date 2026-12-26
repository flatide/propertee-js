#!/usr/bin/env node
import { readFileSync, existsSync, readdirSync, realpathSync, statSync } from 'fs';
import { resolve, dirname, join, relative, isAbsolute, sep } from 'path';
import { createInterface } from 'readline';
import antlr4 from 'antlr4';
import ProperTeeLexer from './ProperTeeLexer.js';
import ProperTeeParser from './ProperTeeParser.js';
import ProperTeeCustomVisitor, { TEE_NULL, firstNonFinite } from './ProperTeeCustomVisitor.js';
import Scheduler from './Scheduler.js';

const VERSION = '0.6.0';

// Parse CLI args
const args = process.argv.slice(2);

if (args.includes('--version') || args.includes('-v')) {
    console.log(`ProperTee ${VERSION}`);
    process.exit(0);
}

if (args.includes('--help') || args.includes('-h')) {
    console.log('Usage: node pt.js [options] [script.tee] [args...]');
    console.log('Arguments after the script are exposed to it as the _ARGS array.');
    console.log('');
    console.log('  If no script file is given (or the file does not exist),');
    console.log('  starts an interactive REPL.');
    console.log('');
    console.log('Options:');
    console.log('  -p, --props <json>    Built-in properties as JSON string');
    console.log('  -f, --props-file <f>  Built-in properties from JSON file');
    console.log('  --max-iterations <n>  Max loop iterations (default: 1000)');
    console.log('  --warn-loops          Warn instead of error on loop limit');
    console.log('  --module-root <dir>   Module root (default: entry file directory)');
    console.log('  --result-only         Print only the script\'s result, as JSON: its top-level');
    console.log('                        return value (else the final `result` global, else {}).');
    console.log('                        PRINT output is discarded; stderr output is kept.');
    console.log('                        A result JSON cannot hold (Infinity, NaN) exits 1');
    console.log('  -v, --version         Show version');
    console.log('  -h, --help            Show this help');
    process.exit(0);
}

let propsJson = '{}';
let maxIterations = 1000;
let iterationLimitBehavior = 'error';
let scriptFile = null;
let scriptArgs = [];
let moduleRootArg = null;
let resultOnly = false;

for (let i = 0; i < args.length; i++) {
    if (scriptFile !== null) {
        // Everything after the script goes to the script as _ARGS (spec v0.20.0)
        scriptArgs.push(args[i]);
        continue;
    }
    switch (args[i]) {
        case '-p':
        case '--props':
            propsJson = args[++i];
            break;
        case '-f':
        case '--props-file':
            propsJson = readFileSync(resolve(args[++i]), 'utf-8');
            break;
        case '--max-iterations':
            maxIterations = parseInt(args[++i], 10);
            break;
        case '--warn-loops':
            iterationLimitBehavior = 'warn';
            break;
        case '--module-root':
            moduleRootArg = args[++i];
            break;
        case '--result-only':
            resultOnly = true;
            break;
        default:
            scriptFile = args[i];
    }
}

// --result-only prints a run's result, so it needs a script that exists (no REPL fallback)
if (resultOnly && scriptFile === null) {
    console.error('Error: --result-only needs a script file');
    process.exit(2);
}
if (resultOnly && !existsSync(resolve(scriptFile))) {
    console.error(`Error: Cannot read file '${scriptFile}': no such file`);
    process.exit(1);
}

// Parse properties
let properties;
try {
    properties = JSON.parse(propsJson);
} catch (e) {
    console.error(`Error: Invalid properties JSON: ${e.message}`);
    process.exit(1);
}
// a numeral too large to represent is refused, as JSON_PARSE refuses it (spec v0.35.0)
const tooLarge = firstNonFinite(properties, 'props');
if (tooLarge) {
    console.error(`Error: Invalid properties: ${tooLarge.path} is a number too large to represent`);
    process.exit(1);
}

// Error listener
class ErrorListener extends antlr4.error.ErrorListener {
    constructor() {
        super();
        this.errors = [];
    }
    syntaxError(recognizer, offendingSymbol, line, column, msg) {
        this.errors.push(`Line ${line}:${column + 1} - ${msg}`);   // the column from 1 (spec v0.37.0)
    }
}

// Shared setup
const ioStreams = {
    stdout: (...args) => console.log(...args),
    stderr: (...args) => console.error(...args)
};
const options = { maxIterations, iterationLimitBehavior };

function createFileModuleResolver(rootDir) {
    const root = realpathSync(resolve(rootDir));
    if (!statSync(root).isDirectory()) throw new Error(`Module root is not a directory: ${root}`);
    const read = (moduleId, version, candidate, requested) => {
        if (!existsSync(candidate)) throw new Error(`Module '${requested}' was not found`);
        const real = realpathSync(candidate);
        const rel = relative(root, real);
        if (rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) {
            throw new Error(`Module '${requested}' escapes module root`);
        }
        if (!statSync(real).isFile()) throw new Error(`Module '${requested}' is not a regular file`);
        return { moduleId, version, sourceId: real, source: readFileSync(real, 'utf-8') };
    };
    return ({ moduleId, version }) => {
        const segments = moduleId.split('.');
        const base = segments.pop();
        const directory = join(root, ...segments);
        const requested = version === null ? moduleId : `${moduleId}.${version}`;
        if (version !== null) return read(moduleId, version,
            join(directory, `${base}.${version}.tee`), requested);
        let newest = null;
        if (existsSync(directory) && statSync(directory).isDirectory()) {
            const pattern = new RegExp('^' + base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\.([1-9][0-9]*)\\.tee$');
            for (const name of readdirSync(directory)) {
                const match = pattern.exec(name);
                if (!match) continue;
                const n = Number(match[1]);
                if (n <= 2147483647 && (newest === null || n > newest)) newest = n;
            }
        }
        return newest !== null
            ? read(moduleId, newest, join(directory, `${base}.${newest}.tee`), requested)
            : read(moduleId, null, join(directory, `${base}.tee`), requested);
    };
}

// --- Parse and run a script string, returning the result ---
function parseScript(scriptText) {
    const chars = new antlr4.InputStream(scriptText);
    const lexer = new ProperTeeLexer(chars);
    const lexerErrors = new ErrorListener();
    lexer.removeErrorListeners();
    lexer.addErrorListener(lexerErrors);

    const tokens = new antlr4.CommonTokenStream(lexer);
    const parser = new ProperTeeParser(tokens);
    const parserErrors = new ErrorListener();
    parser.removeErrorListeners();
    parser.addErrorListener(parserErrors);

    const tree = parser.root();

    if (lexerErrors.errors.length > 0) {
        return { error: 'Lexer errors:\n' + lexerErrors.errors.map(e => '  ' + e).join('\n') };
    }
    if (parserErrors.errors.length > 0) {
        return { error: 'Parser errors:\n' + parserErrors.errors.map(e => '  ' + e).join('\n') };
    }

    return { tree };
}

// --- File mode ---
if (scriptFile && existsSync(resolve(scriptFile))) {
    let scriptText;
    try {
        scriptText = readFileSync(resolve(scriptFile), 'utf-8');
    } catch (e) {
        console.error(`Error: Cannot read file '${scriptFile}': ${e.message}`);
        process.exit(1);
    }

    const { tree, error } = parseScript(scriptText);
    if (error) {
        console.error(error);
        process.exit(1);
    }

    const entryPath = realpathSync(resolve(scriptFile));
    let moduleResolver;
    try {
        moduleResolver = createFileModuleResolver(moduleRootArg || dirname(entryPath));
    } catch (e) {
        console.error(`Error: ${e.message}`);
        process.exit(1);
    }
    // --result-only: PRINT output is discarded and only the run's result reaches stdout, as
    // JSON; stderr (thread/monitor errors, warnings, a runtime error) is untouched.
    const streams = resultOnly ? { stdout: () => {}, stderr: ioStreams.stderr } : ioStreams;
    const visitor = new ProperTeeCustomVisitor(properties, {}, streams, {
        ...options,
        moduleResolver
    });
    visitor.setArgs(scriptArgs);
    const scheduler = new Scheduler(visitor);
    const mainGenerator = visitor.visitRoot(tree);

    try {
        await scheduler.run(mainGenerator);
    } catch (e) {
        // A failure an `onerror` handler followed was reported before the handler ran (spec
        // v0.37.0); under --result-only the handler's value is the result.
        if (!e.handler) console.error(`Runtime error: ${e.message}`);
        else if (resultOnly) console.log(visitor.functions['JSON_FORMAT'](e.handler.value));
        process.exit(1);
    }
    if (resultOnly) {
        // JSON has no form for Infinity, -Infinity or NaN (spec v0.32.0), so such a result fails
        // like a runtime error rather than printing text that is not JSON
        const result = visitor.scriptResult();
        const found = ProperTeeCustomVisitor.firstNonFinite(result, 'result');
        if (found) {
            console.error('Error: ' + (found.path === 'result'
                ? `the result is ${found.number}`
                : `the result contains ${found.number} at ${found.path}`) + ', which JSON cannot represent');
            process.exit(1);
        }
        console.log(visitor.functions['JSON_FORMAT'](result));
    }

} else {
    // --- Interactive REPL mode ---
    if (scriptFile) {
        console.error(`File '${scriptFile}' not found. Entering interactive mode.\n`);
    }

    console.log(`ProperTee ${VERSION} Interactive Mode`);
    console.log('Type ProperTee statements. Multi-line blocks auto-detected (do/end, if/end, multi/end).');
    console.log('Type .exit to quit, .vars to show variables.\n');

    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: 'tee> '
    });

    // Single persistent visitor so state carries across lines
    let moduleResolver;
    try {
        moduleResolver = createFileModuleResolver(moduleRootArg || process.cwd());
    } catch (e) {
        console.error(`Error: ${e.message}`);
        process.exit(1);
    }
    const visitor = new ProperTeeCustomVisitor(properties, {}, ioStreams, {
        ...options,
        moduleResolver
    });

    let buffer = '';
    let depth = 0;

    function countDepth(line) {
        const tokens = line.trim().split(/\s+/);
        let delta = 0;
        for (const tok of tokens) {
            if (['do', 'if'].includes(tok)) delta++;
            if (tok === 'end') delta--;
        }
        return delta;
    }

    async function executeBuffer(text) {
        const { tree, error } = parseScript(text);
        if (error) {
            console.error(error);
            return;
        }

        const scheduler = new Scheduler(visitor);
        const mainGenerator = visitor.visitRoot(tree);

        try {
            const result = await scheduler.run(mainGenerator);
            if (result != null || visitor.hasExplicitReturn) {   // `return null` gives null
                console.log('=>', visitor.functions['TO_STRING'](result));
            }
        } catch (e) {
            // reported already when the snippet's `onerror` handler ran (spec v0.37.0)
            if (!e.handler) console.error(`Runtime error: ${e.message}`);
        }
    }

    rl.prompt();

    rl.on('line', async (line) => {
        // Commands
        const trimmed = line.trim();
        if (trimmed === '.exit') {
            rl.close();
            return;
        }
        if (trimmed === '.vars') {
            const vars = visitor.variables;
            if (Object.keys(vars).length === 0) {
                console.log('(no variables)');
            } else {
                for (const [k, v] of Object.entries(vars)) {
                    // TEE_NULL-aware: plain stringify would write {} for null (spec v0.41.0)
                    console.log(`  ${k} = ${JSON.stringify(v === TEE_NULL ? null : v, (key, x) => x === TEE_NULL ? null : x)}`);
                }
            }
            rl.prompt();
            return;
        }

        // Accumulate buffer
        buffer += (buffer ? '\n' : '') + line;
        depth += countDepth(line);

        if (depth > 0) {
            // Inside a block, keep collecting
            rl.setPrompt('... ');
            rl.prompt();
            return;
        }

        // depth <= 0, execute the accumulated buffer
        depth = 0;
        const text = buffer;
        buffer = '';
        rl.setPrompt('tee> ');

        if (text.trim() === '') {
            rl.prompt();
            return;
        }

        await executeBuffer(text);
        rl.prompt();
    });

    rl.on('close', () => {
        console.log('\nBye.');
        process.exit(0);
    });
}
