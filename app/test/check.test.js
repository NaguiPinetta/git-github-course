// Level 3: every check is tested. Local exercises: build the good and the bad fixture repo and run the
// checks on both. Browser exercises: their sample answer must pass its validator. Validators: unit tests.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, execSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { LOCAL, BROWSER, runLocal } from '../src/lib/check/index.js';
import * as text from '../src/lib/check/text.js';

const COURSE = resolve(import.meta.dirname, '../..');
const base = mkdtempSync(join(tmpdir(), 'gg-check-'));
const ENV = {
	...process.env,
	COURSE,
	GIT_AUTHOR_NAME: 'Test Person', GIT_AUTHOR_EMAIL: 'test@example.com',
	GIT_COMMITTER_NAME: 'Test Person', GIT_COMMITTER_EMAIL: 'test@example.com',
	GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0',
	GIT_EDITOR: 'true', EDITOR: 'true', HOME: base
};

function build(id, kind) {
	const root = join(base, id.replace(/\W/g, '_') + '-' + kind);
	execSync(`mkdir -p "${root}"`);
	const env = { ...ENV, PRACTICE_ROOT: root };
	// global hooks and init defaults off, so fixtures behave the same on every machine
	execSync('git config --file "$HOME/.gitconfig-fixtures" init.defaultBranch main', { env, cwd: root });
	for (const cmd of LOCAL[id].fixtures[kind]) execSync(cmd, { cwd: root, env: { ...env, GIT_CONFIG_GLOBAL: join(base, '.gitconfig-fixtures') }, stdio: 'pipe', shell: '/bin/bash' });
	return join(root, LOCAL[id].dir);
}

function run(id, dir) {
	const git = (a) => execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...ENV, GIT_CONFIG_GLOBAL: join(base, '.gitconfig-fixtures') } });
	const ctx = {
		dir, text,
		exists: (p) => existsSync(join(dir, p)),
		readFile: (p) => readFileSync(join(dir, p), 'utf8'),
		isExecutable: (p) => { try { return (statSync(join(dir, p)).mode & 0o111) !== 0; } catch { return false; } }
	};
	return runLocal(id, git, ctx);
}

for (const id of Object.keys(LOCAL)) {
	test(`local check ${id}: good fixture passes every check`, () => {
		const r = run(id, build(id, 'good'));
		assert.deepEqual(r.filter((x) => !x.pass).map((x) => x.name + (x.error ? ` (${x.error})` : '')), []);
	});
	test(`local check ${id}: bad fixture fails at least one check`, () => {
		const r = run(id, build(id, 'bad'));
		assert.ok(r.some((x) => !x.pass), 'the bad fixture passed everything');
		for (const x of r) assert.ok(x.hint, `check "${x.name}" has no hint`);
	});
}

for (const [slug, list] of Object.entries(BROWSER)) {
	for (const ex of list) {
		test(`browser check ${slug} · ${ex.title}: sample passes, empty fails`, () => {
			const v = text.VALIDATORS[ex.validator];
			assert.ok(v, `unknown validator ${ex.validator}`);
			assert.ok(ex.sample, 'needs a sample answer');
			assert.equal(v(ex.sample, ex.args).ok, true, JSON.stringify(v(ex.sample, ex.args).messages));
			assert.equal(v(ex.wrong ?? '', ex.args).ok, false, 'a wrong answer passed');
		});
	}
}

// ---------- validators ----------
test('gitCommand', () => {
	assert.equal(text.gitCommand('git status --short').ok, true);
	assert.equal(text.gitCommand('git stauts').ok, false);
	assert.match(text.gitCommand('git stauts').messages[0].text, /status/);
	assert.equal(text.gitCommand('git commit -m "Add notes').ok, false);
	assert.equal(text.gitCommand('git commit -m').ok, false);
	assert.equal(text.gitCommand('status').ok, false);
	assert.equal(text.gitCommand('git switch -c fix', { sub: 'switch', has: ['-c'] }).ok, true);
	assert.equal(text.gitCommand('git checkout -b fix', { sub: 'switch' }).ok, false);
	assert.ok(text.gitCommand('git push --force').messages.some((m) => m.level === 'warn'));
	assert.ok(text.gitCommand('git log --onelin').messages.some((m) => m.level === 'warn' && /--oneline/.test(m.text)));
	assert.equal(text.gitCommand('git log -3 --oneline').messages.some((m) => m.level === 'warn'), false);
});

test('ghCommand', () => {
	const gh = text.ghCommand;
	assert.equal(gh('gh pr create --fill --draft', { sub: 'pr create', has: ['--draft'] }).ok, true);
	assert.equal(gh('$ gh pr list --json number,title --jq \'.[] | .title\'').ok, true);
	assert.equal(gh('gh auth status').ok, true);
	assert.equal(gh('gh pr checkout 12', { sub: 'pr checkout' }).ok, true);
	// wrong group, with a suggestion
	const g = gh('gh isue list');
	assert.equal(g.ok, false);
	assert.match(g.messages[0].text, /issue/);
	assert.equal(gh('git pr list').ok, false);
	assert.equal(gh('gh').ok, false);
	// wrong subcommand
	const s = gh('gh pr creat --fill');
	assert.equal(s.ok, false);
	assert.match(s.messages[0].text, /create/);
	assert.equal(gh('gh pr list', { sub: 'pr create' }).ok, false);
	assert.match(gh('gh pr list', { sub: 'pr create' }).messages[0].text, /pr create/);
	// missing expected flag, alternatives, leave-out
	const h = gh('gh pr create --fill', { sub: 'pr create', has: ['--draft'] });
	assert.equal(h.ok, false);
	assert.ok(h.messages.some((x) => x.text === 'Missing "--draft".'));
	assert.equal(gh('gh pr create -d', { sub: 'pr create', has: ['--draft|-d'] }).ok, true);
	assert.equal(gh('gh pr merge 3 --admin', { not: ['--admin'] }).ok, false);
	// tokens
	assert.equal(gh('gh auth login --with-token ghp_' + 'a'.repeat(36)).ok, false);
	assert.match(gh('gh auth login --with-token ghp_' + 'a'.repeat(36)).messages[0].text, /token/);
	assert.equal(gh('gh api user -H "Authorization: Bearer github_pat_' + 'a'.repeat(30) + '"').ok, false);
	assert.equal(gh('gh auth login --with-token mytoken').ok, false);
	assert.equal(gh('gh auth login --with-token < token.txt').ok, true);
	// unknown flags warn but stay valid; quotes
	const w = gh('gh pr list --bogus');
	assert.equal(w.ok, true);
	assert.ok(w.messages.some((x) => x.level === 'warn'));
	assert.equal(gh('gh pr create --title "Add notes').ok, false);
	// several lines only when allowed
	assert.equal(gh('gh pr list\ngh issue list').ok, false);
	assert.equal(gh('gh pr list\ngh issue list', { multi: true }).ok, true);
	assert.equal(gh('gh pr list\ngh issue list', { multi: true, sub: 'pr create' }).ok, false);
	assert.ok('ghCommand' in text.VALIDATORS);
});

test('gitignore matches like git', () => {
	const r = text.parseIgnore('*.log\n!keep.log\nbuild/\n/secret.txt\ndocs/**/*.tmp\n');
	const ig = (p) => text.isIgnored(r, p).ignored;
	assert.equal(ig('app.log'), true);
	assert.equal(ig('logs/app.log'), true);
	assert.equal(ig('keep.log'), false);
	assert.equal(ig('build/out.js'), true);
	assert.equal(ig('src/build/out.js'), true);
	assert.equal(ig('build'), false); // a file called build is not a directory
	assert.equal(ig('secret.txt'), true);
	assert.equal(ig('sub/secret.txt'), false);
	assert.equal(ig('docs/a/b/x.tmp'), true);
	assert.equal(ig('docs/x.tmp'), true);
	assert.equal(ig('x.tmp'), false);
	assert.equal(text.gitignore('*.log', { ignore: ['a.log'], keep: ['a.txt'] }).ok, true);
	assert.equal(text.gitignore('*', { keep: ['README.md'] }).ok, false);
	assert.equal(text.gitignore('# only a comment').ok, false);
});

test('gitignore agrees with git check-ignore', () => {
	const dir = mkdtempSync(join(tmpdir(), 'gg-ign-'));
	const pats = '*.log\n!keep.log\nbuild/\n/secret.txt\ndocs/**/*.tmp\nnode_modules\n*.py[co]\n';
	execSync('git init -q', { cwd: dir, env: ENV });
	writeFileSync(join(dir, '.gitignore'), pats);
	const rules = text.parseIgnore(pats);
	for (const p of ['app.log', 'logs/app.log', 'keep.log', 'build/out.js', 'src/build/x', 'secret.txt', 'sub/secret.txt', 'docs/a/b/x.tmp', 'docs/x.tmp', 'x.tmp', 'node_modules/x.js', 'a/node_modules/b', 'm.pyc', 'm.py']) {
		let gitSays = true;
		try { execFileSync('git', ['check-ignore', '-q', '--no-index', p], { cwd: dir, env: ENV }); } catch { gitSays = false; }
		assert.equal(text.isIgnored(rules, p).ignored, gitSays, p);
	}
});

test('commitMessage', () => {
	assert.equal(text.commitMessage('Add stand-up time').ok, true);
	assert.equal(text.commitMessage('').ok, false);
	assert.equal(text.commitMessage('Add x\nbody right after').ok, false);
	assert.equal(text.commitMessage('x'.repeat(80)).ok, false);
	assert.ok(text.commitMessage('Added the thing.').messages.filter((m) => m.level === 'warn').length >= 2);
	assert.equal(text.commitMessage('fix(login): accept passkeys', { conventional: true }).ok, true);
	assert.equal(text.commitMessage('Fix login', { conventional: true }).ok, false);
});

test('branchName', () => {
	assert.equal(text.branchName('feature/login-page').ok, true);
	assert.equal(text.branchName('my branch').ok, false);
	assert.equal(text.branchName('fix..x').ok, false);
	assert.equal(text.branchName('x.lock').ok, false);
	assert.equal(text.branchName('feature/x', { pattern: '^(feature|fix)/[a-z0-9-]+$' }).ok, true);
	assert.equal(text.branchName('stuff', { pattern: '^(feature|fix)/[a-z0-9-]+$' }).ok, false);
	for (const n of ['feature/login-page', 'my branch', 'fix..x', 'x.lock', '-x', 'a//b', '.hidden']) {
		let gitOk = true;
		try { execFileSync('git', ['check-ref-format', '--branch', n], { env: ENV, stdio: 'pipe' }); } catch { gitOk = false; }
		assert.equal(text.branchName(n).ok, gitOk, n);
	}
});

test('yaml and workflow', () => {
	assert.equal(text.yaml('a: 1\nb: [1, 2]').ok, true);
	assert.equal(text.yaml('a: [1, 2').ok, false);
	assert.equal(text.yaml('a:\n\tb: 1').ok, false);
	const good = 'name: CI\non:\n  push:\n    branches: [main]\n  schedule:\n    - cron: "30 6 * * 1-5"\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v5\n      - run: npm test\n';
	assert.equal(text.workflow(good).ok, true);
	assert.equal(text.workflow(good.replace('runs-on: ubuntu-latest\n    ', '')).ok, false);
	assert.equal(text.workflow(good.replace('"30 6 * * 1-5"', '"30 25 * * *"')).ok, false);
	assert.equal(text.workflow(good.replace('actions/checkout@v5', 'actions/checkout')).ok, false);
	assert.equal(text.workflow('jobs: {}').ok, false);
	assert.ok(text.workflow(good.replace('actions/checkout@v5', 'someone/tool@v1')).messages.some((m) => m.level === 'warn'));
});

test('issueForm', () => {
	const good = 'name: Bug report\ndescription: Something is broken\nlabels: [bug]\nbody:\n  - type: markdown\n    attributes:\n      value: Thanks!\n  - type: textarea\n    id: what\n    attributes:\n      label: What happened?\n    validations:\n      required: true\n  - type: dropdown\n    id: where\n    attributes:\n      label: Where?\n      options: [Web, Mobile]\n';
	assert.equal(text.issueForm(good).ok, true);
	assert.equal(text.issueForm(good.replace('name: Bug report\n', '')).ok, false);
	assert.equal(text.issueForm(good.replace('      options: [Web, Mobile]\n', '')).ok, false);
	assert.equal(text.issueForm(good.replace('type: textarea', 'type: text')).ok, false);
});

test('dependabot, codeowners, markdownSections', () => {
	assert.equal(text.dependabot('version: 2\nupdates:\n  - package-ecosystem: npm\n    directory: /\n    schedule:\n      interval: weekly\n').ok, true);
	assert.equal(text.dependabot('version: 2\nupdates: []').ok, false);
	assert.equal(text.codeowners('* @org/devs\n/docs/ @writer docs@example.com\n').ok, true);
	assert.equal(text.codeowners('/docs/ writer\n').ok, false);
	assert.equal(text.markdownSections('# App\n\n## Install\n\n## Usage\n', ['Install', 'Usage']).ok, true);
	assert.equal(text.markdownSections('# App\n\n## Install\n', ['Install', 'Usage']).ok, false);
});
