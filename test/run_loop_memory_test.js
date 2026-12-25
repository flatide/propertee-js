#!/usr/bin/env node
// Runtime test: a loop goes over a copy of its collection (spec v0.48.0) and hands each element of the
// copy to the loop variable. What the body puts into the variable is garbage at the next iteration: a
// loop that puts a large text into each row must not hold every text until it ends. The scripts run in
// a process whose heap is smaller than all the texts together. Prints "OK" when every case behaves.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import antlr4 from 'antlr4';
import ProperTeeLexer from '../ProperTeeLexer.js';
import ProperTeeParser from '../ProperTeeParser.js';
import ProperTeeCustomVisitor from '../ProperTeeCustomVisitor.js';
import Scheduler from '../Scheduler.js';

const LOOPS = ['loop row in list', 'loop i, row in list', 'loop row in object', 'loop k, row in object'];

async function run(loop) {
    const source = `list = []
object = {}
n = 1
loop n <= 300 do
    list = PUSH(list, {"n": n})
    object.$("k" + n) = {"n": n}
    n = n + 1
end
total = 0
${loop} do
    row.text = UPPERCASE(text + row.n)
    total = total + 1
end
PRINT(total)`;
    const print = (...args) => console.log(args.join(' '));
    const visitor = new ProperTeeCustomVisitor({ text: 'x'.repeat(1024 * 1024) }, {}, { stdout: print, stderr: print }, {});
    const parser = new ProperTeeParser(new antlr4.CommonTokenStream(new ProperTeeLexer(new antlr4.InputStream(source))));
    await new Scheduler(visitor).run(visitor.visitRoot(parser.root()));
}

if (process.argv[2]) {
    await run(process.argv[2]);
} else {
    const problems = [];
    for (const loop of LOOPS) {
        const child = spawnSync(process.execPath, ['--max-old-space-size=100', fileURLToPath(import.meta.url), loop], { encoding: 'utf8' });
        if (child.stdout !== '300\n') problems.push(`${loop}: ${child.stdout}${child.stderr.split('\n').find(l => l.includes('FATAL')) || child.stderr.slice(0, 300)}`);
    }
    console.log(problems.length === 0 ? 'OK' : problems.join('\n'));
}
