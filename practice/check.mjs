#!/usr/bin/env node
// Check a hands-on exercise in your practice repo. Offline: it only runs local git commands.
//
//   node ~/git-github-course/practice/check.mjs 1.2            checks ~/git-practice/<the exercise's folder>
//   node ~/git-github-course/practice/check.mjs 1.2 --dir path  checks another folder
//   node ~/git-github-course/practice/check.mjs --list         lists the exercises
//
// Needs Node 22 or later. Exit code 0 when every check passes, 1 otherwise.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { LOCAL, runLocal } from '../app/src/lib/check/index.js';

if (Number(process.versions.node.split('.')[0]) < 22) {
	console.error(`This checker needs Node 22 or later; you have ${process.version}. See the setup checklist.`);
	process.exit(1);
}

const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); return i >= 0 ? args.splice(i, 2)[1] : null; };
const dirArg = flag('--dir');
const color = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (c, s) => (color ? `\x1b[${c}m${s}\x1b[0m` : s);

if (!args.length || args[0] === '--list' || args[0] === '-h' || args[0] === '--help') {
	console.log('Usage: node check.mjs <exercise> [--dir <folder>]\n\nExercises:');
	for (const [id, ex] of Object.entries(LOCAL).sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true }))) console.log(`  ${id.padEnd(6)} ${ex.title}  (~/git-practice/${ex.dir})`);
	process.exit(args.length ? 0 : 1);
}

const id = args[0];
const ex = LOCAL[id];
if (!ex) { console.error(`No check called "${id}". Run with --list to see them.`); process.exit(1); }

const root = process.env.PRACTICE_ROOT || join(homedir(), 'git-practice');
const dir = resolve(dirArg || join(root, ex.dir));
if (!existsSync(dir)) { console.error(`${dir} does not exist. Do the lesson's Try it first, or pass --dir.`); process.exit(1); }

const git = (a) => execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_OPTIONAL_LOCKS: '0' } });
let text = null;
try { text = await import('../app/src/lib/check/text.js'); } catch { /* yaml not installed: checks that need it say so */ }
const ctx = {
	dir,
	exists: (p) => existsSync(join(dir, p)),
	readFile: (p) => readFileSync(join(dir, p), 'utf8'),
	isExecutable: (p) => { try { return (statSync(join(dir, p)).mode & 0o111) !== 0; } catch { return false; } },
	get text() { if (!text) throw new Error('this check needs the course app installed: cd ~/git-github-course/app && npm install'); return text; }
};

console.log(paint('1', ex.title));
console.log(paint('2', dir) + '\n');
const res = runLocal(id, git, ctx);
for (const r of res) {
	console.log(`${r.pass ? paint('32', '✓') : paint('31', '✗')} ${r.name}`);
	if (!r.pass) console.log(paint('2', `  ${r.error ? r.error : 'Hint: ' + r.hint}`));
}
const passed = res.filter((r) => r.pass).length;
console.log(`\n${passed} of ${res.length} checks pass.${passed === res.length ? ' Well done.' : ''}`);
process.exit(passed === res.length ? 0 : 1);
