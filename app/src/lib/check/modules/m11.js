// Checks for Module 11. Format: see ../README.md.
// All seven local exercises use one practice repository, ci-lab (built by practice/m11-ci-lab.sh), and read the
// workflow files committed in it. They need the `yaml` package through ctx.text (cd app && npm install).
// The workflow texts below are the same as in the lessons. In this file `§{` stands for `${`, so that the
// template strings do not try to fill in GitHub's expressions; Y() turns it back.

const SLUG = 'modules/m11-github-actions/';
const Y = (s) => s.replace(/§\{/g, '${');

// ---------- the workflows the lessons ask for ----------
const HELLO = Y(`name: Hello
on:
  push:
  workflow_dispatch:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Get the code
        uses: actions/checkout@v5
      - name: Say hello
        run: echo "Hello from a workflow"
      - name: Run the tests
        run: npm test
`);

const TRIGGERS = Y(`name: Triggers
on:
  push:
    branches: [main]
  pull_request:
    paths:
      - "src/**"
      - "test/**"
  workflow_dispatch:
    inputs:
      reason:
        description: Why are you running this by hand?
        required: false
        default: testing
  schedule:
    - cron: "17 6 * * 1-5"

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - name: Show what started this run
        run: echo "Started by §{{ github.event_name }}"
      - run: npm test
`);

const MATRIX = Y(`name: Matrix
on:
  push:
  workflow_dispatch:

permissions:
  contents: read

jobs:
  test:
    name: test (§{{ matrix.os }}, node §{{ matrix.node }})
    runs-on: §{{ matrix.os }}
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-latest, windows-latest]
        node: [22, 24]
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: §{{ matrix.node }}
      - run: npm test
`);

const OUTPUTS = Y(`name: Outputs
on:
  push:
  workflow_dispatch:

permissions:
  contents: read

jobs:
  info:
    runs-on: ubuntu-latest
    outputs:
      short_sha: §{{ steps.vars.outputs.short_sha }}
    steps:
      - id: vars
        run: echo "short_sha=§{GITHUB_SHA::7}" >> "$GITHUB_OUTPUT"

  report:
    needs: info
    runs-on: ubuntu-latest
    steps:
      - name: Use the output of the first job
        run: echo "Building commit §{{ needs.info.outputs.short_sha }}"
      - name: Only on main
        if: github.ref_name == 'main'
        run: echo "This run is on main"
      - name: Print the commit message safely
        env:
          MESSAGE: §{{ github.event.head_commit.message }}
        run: echo "$MESSAGE"
      - name: Say so when something failed
        if: failure()
        run: echo "A step above failed"
`);

const SECRETS = Y(`name: Secrets
on:
  workflow_dispatch:

permissions:
  contents: read

env:
  APP_MODE: §{{ vars.APP_MODE }}

jobs:
  check-secret:
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - uses: actions/checkout@v5
      - name: Use the secret without printing it
        env:
          API_KEY: §{{ secrets.API_KEY }}
        run: |
          if [ -z "$API_KEY" ]; then
            echo "API_KEY is not set"
          else
            echo "API_KEY is set"
          fi
`);

const CACHE = Y(`name: Cache and artifact
on:
  push:
  workflow_dispatch:

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/cache@v4
        with:
          path: ~/.npm
          key: §{{ runner.os }}-npm-§{{ hashFiles('package-lock.json') }}
          restore-keys: |
            §{{ runner.os }}-npm-
      - run: npm ci
      - run: npm test > results.txt
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: test-results
          path: results.txt
          retention-days: 7

  report:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with:
          name: test-results
      - run: cat results.txt
`);

const CI = Y(`name: CI
on:
  pull_request:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: ci-§{{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm test
`);

const DEPENDABOT = `version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
`;

const BADGE = '\n[![CI](https://github.com/example-user/practice-sandbox/actions/workflows/ci.yml/badge.svg)](https://github.com/example-user/practice-sandbox/actions/workflows/ci.yml)\n';

// ---------- fixture helpers ----------
const LAB = 'bash "$COURSE/practice/m11-ci-lab.sh"';
// shell command that writes `content` to `path` inside ci-lab (quoted here-document: nothing is expanded)
const put = (path, content) => `cd ci-lab && mkdir -p "$(dirname ${path})" && cat > ${path} <<'END_OF_FILE'\n${content.replace(/\n$/, '')}\nEND_OF_FILE`;
const commit = (msg) => `cd ci-lab && git add -A && git commit -qm "${msg}"`;
const wf = (name, content) => put(`.github/workflows/${name}`, content);

// ---------- reading the committed files ----------
const committed = (r, git, path) => r.fileAt(git, 'HEAD', path);

function load(r, git, ctx, name, { validate = true } = {}) {
	const path = `.github/workflows/${name}`;
	const text = committed(r, git, path);
	if (!text) throw new Error(`${path} is not committed yet (git add it and commit).`);
	if (validate) {
		const v = ctx.text.workflow(text);
		if (!v.ok) throw new Error(v.messages.filter((m) => m.level === 'error').map((m) => m.text).join(' '));
	}
	const y = ctx.text.yaml(text);
	if (!y.ok) throw new Error(y.messages.filter((m) => m.level === 'error').map((m) => m.text).join(' '));
	return { text, d: y.data };
}
// the `on:` key as a mapping { event: options | null }
function events(d) {
	const on = d.on ?? d.true;
	if (typeof on === 'string') return { [on]: null };
	if (Array.isArray(on)) return Object.fromEntries(on.map((e) => [e, null]));
	return on && typeof on === 'object' ? on : {};
}
const jobsOf = (d) => Object.entries(d.jobs || {}).filter(([, j]) => j && typeof j === 'object');
const stepsOf = (j) => (Array.isArray(j.steps) ? j.steps.filter((s) => s && typeof s === 'object') : []);
const allSteps = (d) => jobsOf(d).flatMap(([, j]) => stepsOf(j));
const usesOf = (d) => allSteps(d).map((s) => String(s.uses || '')).filter(Boolean);
const asList = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
const perm = (d) => d.permissions;
const tokenOk = (p) => p != null && p !== 'write-all' && !(typeof p === 'object' && p.contents === 'write');

export const local = {
	'11.1': {
		title: 'Lesson 11.1 · Workflows and YAML syntax',
		dir: 'ci-lab',
		checks: [
			{ name: 'hello.yml is committed in .github/workflows', test: (r, git) => !!committed(r, git, '.github/workflows/hello.yml'), hint: 'Steps 2 and 3: create .github/workflows/hello.yml, then git add it and commit.' },
			{ name: 'The workflow is valid YAML with the right shape', test: (r, git, ctx) => !!load(r, git, ctx, 'hello.yml'), hint: 'Step 2: spaces only, no tabs; the steps are a list with "- ", and every job needs runs-on and steps.' },
			{ name: 'The workflow has a name', test: (r, git, ctx) => !!load(r, git, ctx, 'hello.yml').d.name, hint: 'Step 2: the first line is name: Hello.' },
			{ name: 'It runs when someone pushes', test: (r, git, ctx) => 'push' in events(load(r, git, ctx, 'hello.yml').d), hint: 'Step 2: under on: add push:.' },
			{ name: 'A step checks out the code with actions/checkout', test: (r, git, ctx) => usesOf(load(r, git, ctx, 'hello.yml').d).some((u) => u.startsWith('actions/checkout@')), hint: 'Step 2: the first step is uses: actions/checkout@v5.' },
			{ name: 'A step runs npm test', test: (r, git, ctx) => allSteps(load(r, git, ctx, 'hello.yml').d).some((s) => /npm test/.test(s.run || '')), hint: 'Step 2: add a step with run: npm test.' }
		],
		fixtures: {
			good: [LAB, wf('hello.yml', HELLO), commit('Add a first workflow')],
			bad: [LAB, wf('hello.yml', HELLO.replace('    runs-on: ubuntu-latest\n', '').replace('actions/checkout@v5', 'actions/checkout')), commit('Add a first workflow')]
		}
	},
	'11.2': {
		title: 'Lesson 11.2 · Triggers and scheduled workflows',
		dir: 'ci-lab',
		checks: [
			{ name: 'triggers.yml is committed and valid', test: (r, git, ctx) => !!load(r, git, ctx, 'triggers.yml'), hint: 'Step 1: write .github/workflows/triggers.yml and commit it. A cron line has five fields, for example "17 6 * * 1-5".' },
			{ name: 'push is limited to branches', test: (r, git, ctx) => asList(events(load(r, git, ctx, 'triggers.yml').d).push?.branches).length > 0, hint: 'Step 1: under push: add branches: [main].' },
			{ name: 'pull_request has a paths filter', test: (r, git, ctx) => { const p = events(load(r, git, ctx, 'triggers.yml').d).pull_request; return asList(p?.paths).length > 0 || asList(p?.['paths-ignore']).length > 0; }, hint: 'Step 1: under pull_request: add paths: with "src/**" and "test/**".' },
			{ name: 'workflow_dispatch asks for an input', test: (r, git, ctx) => Object.keys(events(load(r, git, ctx, 'triggers.yml').d).workflow_dispatch?.inputs || {}).length > 0, hint: 'Step 1: under workflow_dispatch: add inputs: and one input, reason.' },
			{ name: 'A schedule exists and is not more often than every five minutes', test: (r, git, ctx) => { const s = asList(events(load(r, git, ctx, 'triggers.yml').d).schedule); const minute = (c) => String(c.cron || '').trim().split(/\s+/)[0]; return s.length > 0 && s.every((c) => c && c.cron && minute(c) !== '*' && !/^\*\/[1-4]$/.test(minute(c))); }, hint: 'Step 1: add schedule: with - cron: "17 6 * * 1-5". GitHub runs at most every five minutes.' },
			{ name: 'It does not use pull_request_target', test: (r, git, ctx) => !('pull_request_target' in events(load(r, git, ctx, 'triggers.yml').d)), hint: 'pull_request_target runs with secrets; use pull_request.' }
		],
		fixtures: {
			good: [LAB, wf('triggers.yml', TRIGGERS), commit('Add a workflow with four triggers')],
			bad: [LAB, wf('triggers.yml', Y(`name: Triggers
on:
  push:
  pull_request_target:
  schedule:
    - cron: "* * * * *"
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - run: npm test
`)), commit('Add a workflow with four triggers')]
		}
	},
	'11.3': {
		title: 'Lesson 11.3 · Runners',
		dir: 'ci-lab',
		checks: [
			{ name: 'matrix.yml is committed and valid', test: (r, git, ctx) => !!load(r, git, ctx, 'matrix.yml'), hint: 'Step 1: write .github/workflows/matrix.yml and commit it (steps 1 and 2).' },
			{ name: 'A job has a matrix with at least two values on one axis', test: (r, git, ctx) => jobsOf(load(r, git, ctx, 'matrix.yml').d).some(([, j]) => Object.entries(j.strategy?.matrix || {}).some(([k, v]) => !['include', 'exclude'].includes(k) && Array.isArray(v) && v.length >= 2)), hint: 'Step 1: under strategy: add matrix: with os: [ubuntu-latest, windows-latest].' },
			{ name: 'The matrix makes at least four jobs (two systems times two versions)', test: (r, git, ctx) => jobsOf(load(r, git, ctx, 'matrix.yml').d).some(([, j]) => Object.entries(j.strategy?.matrix || {}).filter(([k, v]) => !['include', 'exclude'].includes(k) && Array.isArray(v)).reduce((n, [, v]) => n * v.length, 1) >= 4), hint: 'Step 1: give os two values and node two values.' },
			{ name: 'runs-on reads the matrix', test: (r, git, ctx) => jobsOf(load(r, git, ctx, 'matrix.yml').d).some(([, j]) => /\$\{\{\s*matrix\./.test(String(j['runs-on']))), hint: 'Step 1: runs-on: ${{ matrix.os }}.' },
			{ name: 'The Node version comes from the matrix', test: (r, git, ctx) => allSteps(load(r, git, ctx, 'matrix.yml').d).some((s) => /\$\{\{\s*matrix\./.test(String(s.with?.['node-version'] ?? ''))), hint: 'Step 1: give actions/setup-node the input node-version: ${{ matrix.node }}.' },
			{ name: 'Only GitHub-hosted runners', test: (r, git, ctx) => !/self-hosted/.test(committed(r, git, '.github/workflows/matrix.yml')) && !!committed(r, git, '.github/workflows/matrix.yml'), hint: 'Use hosted labels such as ubuntu-latest and windows-latest here, not self-hosted.' }
		],
		fixtures: {
			good: [LAB, wf('matrix.yml', MATRIX), commit('Add a matrix workflow')],
			bad: [LAB, wf('matrix.yml', Y(`name: Matrix
on: push
jobs:
  test:
    runs-on: [self-hosted, linux]
    steps:
      - uses: actions/checkout@v5
      - run: npm test
`)), commit('Add a matrix workflow')]
		}
	},
	'11.4': {
		title: 'Lesson 11.4 · Contexts and expressions',
		dir: 'ci-lab',
		checks: [
			{ name: 'outputs.yml is committed and valid', test: (r, git, ctx) => !!load(r, git, ctx, 'outputs.yml'), hint: 'Step 1: write .github/workflows/outputs.yml and commit it (steps 1 and 2).' },
			{ name: 'A job publishes an output from a step', test: (r, git, ctx) => jobsOf(load(r, git, ctx, 'outputs.yml').d).some(([, j]) => Object.values(j.outputs || {}).some((v) => /steps\.\w[\w-]*\.outputs\./.test(String(v)))), hint: 'Step 1: in job info, add outputs: short_sha: ${{ steps.vars.outputs.short_sha }}.' },
			{ name: 'The step writes it to $GITHUB_OUTPUT', test: (r, git, ctx) => { const s = allSteps(load(r, git, ctx, 'outputs.yml').d); return s.some((x) => /GITHUB_OUTPUT/.test(x.run || '')) && !s.some((x) => /::set-output/.test(x.run || '')); }, hint: 'Step 1: the step runs echo "short_sha=..." >> "$GITHUB_OUTPUT" (not the old ::set-output).' },
			{ name: 'A second job waits with needs and reads the output', test: (r, git, ctx) => { const d = load(r, git, ctx, 'outputs.yml').d; return jobsOf(d).some(([id, j]) => asList(j.needs).some((n) => d.jobs[n]?.outputs) && new RegExp(`needs\\.${asList(j.needs)[0]}\\.outputs\\.`).test(JSON.stringify(j))); }, hint: 'Step 1: job report has needs: info and uses ${{ needs.info.outputs.short_sha }}.' },
			{ name: 'A step has an if: condition', test: (r, git, ctx) => allSteps(load(r, git, ctx, 'outputs.yml').d).some((s) => typeof s.if === 'string' && s.if.trim() !== ''), hint: 'Step 1: add if: github.ref_name == \'main\' to a step.' },
			{ name: 'Untrusted text goes through env:', test: (r, git, ctx) => allSteps(load(r, git, ctx, 'outputs.yml').d).some((s) => Object.values(s.env || {}).some((v) => /github\.(event\.|head_ref)/.test(String(v)))), hint: 'Step 1: set MESSAGE: ${{ github.event.head_commit.message }} under env: and print "$MESSAGE".' },
			{ name: 'No run: script has event text pasted into it', test: (r, git, ctx) => !allSteps(load(r, git, ctx, 'outputs.yml').d).some((s) => /\$\{\{\s*github\.(event\.|head_ref)/.test(s.run || '')), hint: 'A run: script must not contain ${{ github.event... }}; move the value to env: and use "$NAME".' }
		],
		fixtures: {
			good: [LAB, wf('outputs.yml', OUTPUTS), commit('Add outputs and conditions')],
			bad: [LAB, wf('outputs.yml', Y(`name: Outputs
on: [push, pull_request]
jobs:
  report:
    runs-on: ubuntu-latest
    steps:
      - run: echo "Title is §{{ github.event.pull_request.title }}"
`)), commit('Add outputs and conditions')]
		}
	},
	'11.5': {
		title: 'Lesson 11.5 · Secrets and environment variables',
		dir: 'ci-lab',
		checks: [
			{ name: 'secrets.yml is committed and valid', test: (r, git, ctx) => !!load(r, git, ctx, 'secrets.yml'), hint: 'Step 1: write .github/workflows/secrets.yml and commit it (steps 1 and 2).' },
			{ name: 'permissions are set and not write-all', test: (r, git, ctx) => tokenOk(perm(load(r, git, ctx, 'secrets.yml').d)), hint: 'Step 1: add permissions: contents: read at the top of the workflow.' },
			{ name: 'env is set at the workflow level', test: (r, git, ctx) => { const e = load(r, git, ctx, 'secrets.yml').d.env; return !!e && typeof e === 'object' && Object.keys(e).length > 0; }, hint: 'Step 1: add a top-level env: with APP_MODE.' },
			{ name: 'A secret reaches a step through env:', test: (r, git, ctx) => allSteps(load(r, git, ctx, 'secrets.yml').d).some((s) => Object.values(s.env || {}).some((v) => /\$\{\{\s*secrets\.\w+/.test(String(v)))), hint: 'Step 1: under the step add env: API_KEY: ${{ secrets.API_KEY }}.' },
			{ name: 'No run: script contains ${{ secrets... }}', test: (r, git, ctx) => !allSteps(load(r, git, ctx, 'secrets.yml').d).some((s) => /\$\{\{\s*secrets\./.test(s.run || '')), hint: 'Put the secret in env: and use "$API_KEY" in the script.' },
			{
				name: 'No step prints a secret',
				test: (r, git, ctx) => {
					const d = load(r, git, ctx, 'secrets.yml').d;
					const names = new Set();
					for (const e of [d.env, ...jobsOf(d).flatMap(([, j]) => [j.env, ...stepsOf(j).map((s) => s.env)])]) for (const [k, v] of Object.entries(e || {})) if (/secrets\./.test(String(v))) names.add(k);
					if (!names.size) throw new Error('No secret is used yet.');
					return !allSteps(d).some((s) => { const run = s.run || ''; return /\bprintenv\b/.test(run) || /\bset\s+-\w*x/.test(run) || [...names].some((n) => new RegExp(`\\b(echo|printf)\\b[^\\n|;&]*\\$\\{?${n}\\b`).test(run)); });
				},
				hint: 'Test the secret with [ -z "$API_KEY" ] and print a fixed message; never echo it, printenv it or use set -x.'
			},
			{ name: 'A job names an environment', test: (r, git, ctx) => jobsOf(load(r, git, ctx, 'secrets.yml').d).some(([, j]) => !!j.environment), hint: 'Step 1: add environment: staging to the job.' }
		],
		fixtures: {
			good: [LAB, wf('secrets.yml', SECRETS), commit('Add a workflow that uses a secret')],
			bad: [LAB, wf('secrets.yml', Y(`name: Secrets
on: workflow_dispatch
permissions: write-all
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - env:
          API_KEY: §{{ secrets.API_KEY }}
        run: echo "The key is $API_KEY"
`)), commit('Add a workflow that uses a secret')]
		}
	},
	'11.6': {
		title: 'Lesson 11.6 · Caching dependencies and artifacts',
		dir: 'ci-lab',
		checks: [
			{ name: 'cache.yml is committed and valid', test: (r, git, ctx) => !!load(r, git, ctx, 'cache.yml'), hint: 'Step 1: write .github/workflows/cache.yml and commit it (steps 1 and 2).' },
			{ name: 'An actions/cache step has a key built with hashFiles', test: (r, git, ctx) => allSteps(load(r, git, ctx, 'cache.yml').d).some((s) => String(s.uses || '').startsWith('actions/cache@') && /hashFiles\(/.test(String(s.with?.key || ''))), hint: 'Step 1: key: ${{ runner.os }}-npm-${{ hashFiles(\'package-lock.json\') }}.' },
			{ name: 'The cache step has restore-keys', test: (r, git, ctx) => allSteps(load(r, git, ctx, 'cache.yml').d).some((s) => String(s.uses || '').startsWith('actions/cache@') && String(s.with?.['restore-keys'] || '').trim() !== ''), hint: 'Step 1: add restore-keys: with the start of the key.' },
			{ name: 'An artifact is uploaded with a name, a path and retention-days', test: (r, git, ctx) => allSteps(load(r, git, ctx, 'cache.yml').d).some((s) => String(s.uses || '').startsWith('actions/upload-artifact@') && s.with?.name && s.with?.path && s.with?.['retention-days'] != null), hint: 'Step 1: upload-artifact needs name, path and retention-days.' },
			{ name: 'A second job needs the first and downloads the artifact', test: (r, git, ctx) => jobsOf(load(r, git, ctx, 'cache.yml').d).some(([, j]) => asList(j.needs).length > 0 && stepsOf(j).some((s) => String(s.uses || '').startsWith('actions/download-artifact@'))), hint: 'Step 1: job report has needs: test and a step with actions/download-artifact.' }
		],
		fixtures: {
			good: [LAB, wf('cache.yml', CACHE), commit('Add a cache and an artifact')],
			bad: [LAB, wf('cache.yml', Y(`name: Cache
on: push
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/cache@v4
        with:
          path: ~/.npm
          key: npm-cache
      - run: npm ci
      - uses: actions/upload-artifact@v4
        with:
          name: results
          path: results.txt
`)), commit('Add a cache and an artifact')]
		}
	},
	'11.7': {
		title: 'Lesson 11.7 · Workflow status and Marketplace actions',
		dir: 'ci-lab',
		checks: [
			{ name: 'ci.yml is committed, valid and runs on pull requests', test: (r, git, ctx) => 'pull_request' in events(load(r, git, ctx, 'ci.yml').d), hint: 'Step 1: write .github/workflows/ci.yml with pull_request under on:, and commit it.' },
			{ name: 'concurrency cancels older runs', test: (r, git, ctx) => { const d = load(r, git, ctx, 'ci.yml').d; return [d.concurrency, ...jobsOf(d).map(([, j]) => j.concurrency)].some((c) => c && typeof c === 'object' && c.group && c['cancel-in-progress'] != null); }, hint: 'Step 1: add concurrency: with group: ci-${{ github.ref }} and cancel-in-progress: true.' },
			{ name: 'permissions are set at the top and are not write-all', test: (r, git, ctx) => tokenOk(perm(load(r, git, ctx, 'ci.yml').d)), hint: 'Step 1: permissions: contents: read at the top of the workflow.' },
			{ name: 'Every job has timeout-minutes', test: (r, git, ctx) => { const j = jobsOf(load(r, git, ctx, 'ci.yml').d).filter(([, x]) => !x.uses); return j.length > 0 && j.every(([, x]) => x['timeout-minutes'] != null); }, hint: 'Step 1: add timeout-minutes: 10 to the job.' },
			{ name: 'No third-party action is pinned to a tag or branch', test: (r, git, ctx) => usesOf(load(r, git, ctx, 'ci.yml').d).every((u) => /^(actions|github)\//.test(u) || u.startsWith('./') || u.startsWith('docker://') || /@[0-9a-f]{40}$/.test(u)), hint: 'Pin a third-party action to its 40-character commit SHA, with the version in a comment.' },
			{ name: 'The README shows the CI badge', test: (r, git) => /actions\/workflows\/ci\.yml\/badge\.svg/.test(committed(r, git, 'README.md')), hint: 'Steps 2 and 3: add the badge line to README.md and commit it.' },
			{
				name: 'dependabot.yml updates github-actions',
				test: (r, git, ctx) => {
					const t = committed(r, git, '.github/dependabot.yml');
					if (!t) throw new Error('.github/dependabot.yml is not committed yet.');
					const v = ctx.text.dependabot(t);
					if (!v.ok) throw new Error(v.messages.filter((m) => m.level === 'error').map((m) => m.text).join(' '));
					return (ctx.text.yaml(t).data.updates || []).some((u) => u['package-ecosystem'] === 'github-actions');
				},
				hint: 'Step 1: .github/dependabot.yml with version: 2 and an update for package-ecosystem: github-actions, directory: /, weekly.'
			}
		],
		fixtures: {
			good: [LAB, wf('ci.yml', CI), put('.github/dependabot.yml', DEPENDABOT), `cd ci-lab && printf '${BADGE.replace(/\n/g, '\\n')}' >> README.md`, commit('Add CI, a status badge and Dependabot')],
			bad: [LAB, wf('ci.yml', Y(`name: CI
on: push
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: example-org/some-action@v2
      - run: npm test
`)), commit('Add CI')]
		}
	}
};

// ---------- browser exercises ----------
const without = (text, part) => text.replace(part, '');

export const browser = {
	[SLUG + '11-1-workflows-and-yaml-syntax']: [
		{
			after: '**Traps that bite.**',
			k: 'input',
			title: 'Check: YAML with a list and a quoted version',
			prompt: 'Write YAML for a job part: a key python-version with the version 3.10 written so that YAML keeps it as text, and a steps list with two steps (a name and a uses, then a name and a run).',
			validator: 'yaml',
			args: {},
			placeholder: 'python-version: ...\nsteps:\n  - name: ...',
			sample: 'python-version: "3.10"\nsteps:\n  - name: Get the code\n    uses: actions/checkout@v5\n  - name: Run the tests\n    run: npm test\n',
			wrong: 'python-version: "3.10"\nsteps:\n  - name: Get the code\n   uses: actions/checkout@v5\n'
		},
		{
			after: 'The versions in this module are examples',
			k: 'input',
			title: 'Check: a first workflow',
			prompt: 'Write a workflow named Hello that runs on push. One job, test, on ubuntu-latest, with a step that checks out the code and a step that runs npm test.',
			validator: 'workflow',
			args: {},
			placeholder: 'name: Hello\non:\n  push:\njobs:\n  ...',
			sample: HELLO,
			wrong: without(HELLO, '    runs-on: ubuntu-latest\n')
		}
	],
	[SLUG + '11-2-triggers-and-scheduled-workflows']: [
		{
			after: '**Cron.**',
			k: 'input',
			title: 'Check: triggers with filters and a schedule',
			prompt: 'Write a workflow that runs on pushes to main only, on pull requests that change files under src/, by hand with a reason input, and on weekdays at 06:17 UTC. One job on ubuntu-latest that checks out the code and runs npm test.',
			validator: 'workflow',
			args: {},
			placeholder: 'name: Triggers\non:\n  push:\n    branches: [main]\n  ...',
			sample: TRIGGERS,
			wrong: TRIGGERS.replace('17 6 * * 1-5', '17 26 * * 1-5')
		}
	],
	[SLUG + '11-3-runners']: [
		{
			after: '**Matrix builds.**',
			k: 'input',
			title: 'Check: a matrix of two systems and two versions',
			prompt: 'Write a workflow with one job that runs on ubuntu-latest and windows-latest and on Node 22 and 24, using a matrix. The job checks out the code, sets up Node with the matrix version and runs npm test.',
			validator: 'workflow',
			args: {},
			placeholder: 'name: Matrix\non: push\njobs:\n  test:\n    runs-on: ${{ matrix.os }}\n    strategy:\n      matrix:\n  ...',
			sample: MATRIX,
			wrong: MATRIX.replace('      - run: npm test', '      - uses: actions/checkout@v5\n        run: npm test')
		}
	],
	[SLUG + '11-4-contexts-and-expressions']: [
		{
			after: '**Outputs and `needs`.**',
			k: 'input',
			title: 'Check: an output, needs and a condition',
			prompt: 'Write a workflow with a job info that publishes an output short_sha, and a job report that waits for it with needs, prints it, and has one step that runs only on main and one that runs only after a failure. Pass the commit message to a step through env.',
			validator: 'workflow',
			args: {},
			placeholder: 'name: Outputs\non: push\njobs:\n  info:\n    ...\n  report:\n    needs: info\n  ...',
			sample: OUTPUTS,
			wrong: OUTPUTS.replace('  report:\n    needs: info\n    runs-on: ubuntu-latest\n    steps:', '  report:\n    needs: info\n    steps:')
		}
	],
	[SLUG + '11-5-secrets-and-environment-variables']: [
		{
			after: '**`GITHUB_TOKEN`.**',
			k: 'input',
			title: 'Check: least privilege and a secret through env',
			prompt: 'Write a workflow that can be started by hand, with workflow-level permissions of contents: read, one job on ubuntu-latest in the environment staging, and a step that passes the secret API_KEY through env and only reports whether it is set.',
			validator: 'workflow',
			args: {},
			placeholder: 'name: Secrets\non:\n  workflow_dispatch:\npermissions:\n  contents: read\njobs:\n  ...',
			sample: SECRETS,
			wrong: SECRETS.replace('  check-secret:', '  check secret:')
		}
	],
	[SLUG + '11-6-caching-dependencies-and-artifacts']: [
		{
			after: '**Rules of a cache.**',
			k: 'input',
			title: 'Check: a cache and an artifact',
			prompt: 'Write a workflow with a job that caches ~/.npm with a key made from the runner OS and the hash of package-lock.json plus a restore key, runs npm ci and npm test, and uploads results.txt as the artifact test-results for 7 days. A second job downloads it.',
			validator: 'workflow',
			args: {},
			placeholder: 'name: Cache and artifact\non: push\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/cache@v4\n  ...',
			sample: CACHE,
			wrong: CACHE.replace('actions/cache@v4', 'actions/cache')
		}
	],
	[SLUG + '11-7-workflow-status-and-marketplace-actions']: [
		{
			after: '**Concurrency**',
			k: 'input',
			title: 'Check: a CI workflow with concurrency',
			prompt: 'Write a CI workflow that runs on pull requests and on pushes to main, with permissions contents: read, a concurrency group per ref that cancels older runs, and one job with a 10-minute timeout that checks out, sets up Node 22 with the npm cache, installs with npm ci and runs npm test.',
			validator: 'workflow',
			args: {},
			placeholder: 'name: CI\non:\n  pull_request:\n  ...\nconcurrency:\n  group: ...',
			sample: CI,
			wrong: CI.replace('name: CI\non:\n  pull_request:\n  push:\n    branches: [main]\n  workflow_dispatch:\n', 'name: CI\n')
		},
		{
			after: '**Dependabot keeps them current.**',
			k: 'input',
			title: 'Check: Dependabot for actions',
			prompt: 'Write .github/dependabot.yml so that Dependabot checks the GitHub Actions used in your workflows once a week.',
			validator: 'dependabot',
			args: {},
			placeholder: 'version: 2\nupdates:\n  - package-ecosystem: ...',
			sample: DEPENDABOT,
			wrong: DEPENDABOT.replace('    schedule:\n      interval: weekly\n', '')
		}
	]
};
