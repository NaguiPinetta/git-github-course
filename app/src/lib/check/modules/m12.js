// Checks for Module 12. Format: see ../README.md.
// All exercises use one practice repository, gh-lab (built by practice/m12-gh-lab.sh). Nothing here touches
// the network or GitHub: the checks run the learner's script and verifier on saved sample files, with a
// stand-in `gh` first on PATH that refuses to run, so a script that forgets its offline mode cannot call GitHub.
// Two checks need `jq` (Lesson 12.3). They need Node's own modules, fetched with process.getBuiltinModule.
// In this file `§{` stands for `${`, so that template strings do not fill in GitHub's expressions; Y() turns it back.

const SLUG = 'modules/m12-github-cli-api-and-apps/';
const Y = (s) => s.replace(/§\{/g, '${');

const builtin = (name) => {
	const get = globalThis.process?.getBuiltinModule;
	if (!get) throw new Error('this check needs Node 22 or later (node --version)');
	return get.call(globalThis.process, name);
};

// ---------- the files the lessons ask for ----------
const SCRIPT = `#!/bin/sh
set -eu
usage() { echo "Usage: open-prs-waiting-for-review.sh [--file prs.json]" >&2; }
file=""
while [ $# -gt 0 ]; do
  case "$1" in
    --file) file=$2; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    *) usage; exit 2 ;;
  esac
done
filter='map(select(.isDraft == false and (.reviewDecision == null or .reviewDecision == "" or .reviewDecision == "REVIEW_REQUIRED")))
  | sort_by(.createdAt) | .[]
  | ["#\\(.number)", .title, .author.login, .createdAt[0:10]] | @tsv'
if [ -n "$file" ]; then
  jq -r "$filter" "$file"
else
  gh pr list --state open --limit 100 --json number,title,author,createdAt,isDraft,reviewDecision --jq "$filter"
fi
`;

const WORKFLOW = Y(`name: PRs waiting for review
on:
  schedule:
    - cron: "17 6 * * 1-5"
  workflow_dispatch:

permissions:
  contents: read
  pull-requests: read

jobs:
  report:
    runs-on: ubuntu-latest
    timeout-minutes: 5
    steps:
      - uses: actions/checkout@v5
      - name: List pull requests waiting for review
        env:
          GH_TOKEN: §{{ github.token }}
          GH_REPO: §{{ github.repository }}
        run: |
          {
            echo "### Waiting for review"
            sh scripts/gh/open-prs-waiting-for-review.sh
          } >> "$GITHUB_STEP_SUMMARY"
`);

const VERIFIER = `import { createHmac, timingSafeEqual } from 'node:crypto';
import { readFileSync } from 'node:fs';

const [file, header] = process.argv.slice(2);
const secret = process.env.WEBHOOK_SECRET;
if (!file || !header || !secret) {
  console.error('Usage: WEBHOOK_SECRET=<secret> node verify-webhook.mjs <payload-file> <signature-header>');
  process.exit(2);
}

const body = readFileSync(file);
const expected = 'sha256=' + createHmac('sha256', secret).update(body).digest('hex');

const a = Buffer.from(header.trim());
const b = Buffer.from(expected);
const ok = a.length === b.length && timingSafeEqual(a, b);

console.log(ok ? 'signature OK' : 'signature does NOT match');
process.exit(ok ? 0 : 1);
`;

const QUERY = `query($owner: String!, $name: String!, $endCursor: String) {
  repository(owner: $owner, name: $name) {
    pullRequests(states: OPEN, first: 20, after: $endCursor) {
      nodes {
        number
        title
        author { login }
        reviewDecision
      }
      pageInfo { hasNextPage endCursor }
    }
  }
}
`;

const SETUP_NOTES = '# Setup notes\n\n## Sign in\nI sign in with `gh auth login` and the browser.\n\n## Git credentials\n`gh auth setup-git` lets git push over HTTPS with the same login.\n\n## Automation\nScripts get a token from `GH_TOKEN`; in Actions it is `github.token`.\n';
const APP_REVIEW = '# App review\n\n## Installed GitHub Apps\n- example-triage-bot: needs issues and pull requests, not administration.\n\n## Authorized OAuth Apps\n- None I do not recognise.\n\n## Personal access tokens\n- Prefer fine-grained, short expiry, one repository.\n';

// ---------- helpers ----------
const LAB = 'bash "$COURSE/practice/m12-gh-lab.sh"';
const KIT = '"$COURSE/course/kit/files/scripts/gh';
// shell command that writes `content` to `path` inside gh-lab (quoted here-document: nothing is expanded)
const put = (path, content) => `cd gh-lab && mkdir -p "$(dirname ${path})" && cat > ${path} <<'END_OF_FILE'\n${content.replace(/\n$/, '')}\nEND_OF_FILE`;
const commit = (msg) => `cd gh-lab && git add -A && git commit -qm "${msg}"`;
const ISSUES_NODE = `cd gh-lab && mkdir -p out && node -e '
const fs = require("node:fs");
const all = ["sample/issues-page-1.json", "sample/issues-page-2.json"].flatMap((f) => JSON.parse(fs.readFileSync(f, "utf8")));
for (const i of all) console.log("#" + i.number + " " + i.title);
' > out/issue-titles.txt`;
const SAM_NODE = `cd gh-lab && mkdir -p out && node -e '
const prs = JSON.parse(require("node:fs").readFileSync("sample/prs.json", "utf8"));
for (const p of prs) if (p.author.login === "sam-example") console.log("#" + p.number, p.title);
' > out/sam-prs.txt`;
const SUMMARY_NODE = `cd gh-lab && mkdir -p out && node -e '
const prs = JSON.parse(require("node:fs").readFileSync("sample/prs.json", "utf8"));
const rows = prs.map((p) => ({ number: p.number, title: p.title, author: p.author.login, decision: p.reviewDecision || "NONE" }));
console.log(JSON.stringify(rows, null, 2));
' > out/review-summary.json`;
const PERMS_NODE = `cd gh-lab && mkdir -p out && node -e '
const inst = JSON.parse(require("node:fs").readFileSync("sample/app-installation.json", "utf8"));
for (const [name, level] of Object.entries(inst.permissions)) if (level === "write") console.log(name);
' > out/write-permissions.txt`;

// "100755" is an executable file, "" when the file is not committed
const modeOf = (git, path) => { try { return git(['ls-files', '-s', '--', path]).split(/\s/)[0]; } catch { return ''; } };
const lines = (s) => s.split('\n').map((l) => l.trim()).filter(Boolean);

// Look for strings that look like a GitHub token in every file Git knows or could add (not ignored).
const TOKEN = /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}/;
function noTokens(git, ctx) {
	const files = git(['ls-files', '--cached', '--others', '--exclude-standard']).split('\n').filter(Boolean);
	for (const f of files) {
		let t = '';
		try { t = ctx.readFile(f); } catch { continue; }
		if (TOKEN.test(t)) throw new Error(`${f} contains something that looks like a GitHub token. Remove it, and revoke that token on GitHub.`);
	}
	return true;
}

const hasJq = (ctx) => {
	const cp = builtin('node:child_process');
	const r = cp.spawnSync('jq', ['--version'], { encoding: 'utf8' });
	if (r.status !== 0) throw new Error('this check needs jq (Lesson 12.3, step 2 says how to install it)');
	return true;
};

/**
 * Run a command in gh-lab with a stand-in `gh` first on PATH (it always fails), no token and no network use.
 * Returns { status, out, err }.
 */
function runLab(ctx, cmd, args, { env = {}, input } = {}) {
	const fs = builtin('node:fs'), os = builtin('node:os'), path = builtin('node:path'), cp = builtin('node:child_process');
	const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gg-gh-'));
	try {
		const stub = path.join(tmp, 'gh');
		fs.writeFileSync(stub, '#!/bin/sh\necho "gh is switched off while the course checks run" >&2\nexit 1\n', { mode: 0o755 });
		const e = { ...process.env, PATH: tmp + path.delimiter + (process.env.PATH || ''), GH_TOKEN: '', GITHUB_TOKEN: '', ...env };
		const r = cp.spawnSync(cmd, args, { cwd: ctx.dir, env: e, encoding: 'utf8', timeout: 20000, input: input ?? '' });
		return { status: r.status, out: r.stdout || '', err: r.stderr || '' };
	} finally {
		fs.rmSync(tmp, { recursive: true, force: true });
	}
}

const PRS_SCRIPT = 'scripts/gh/open-prs-waiting-for-review.sh';
const EXPECTED_WAITING = ['#41\tAdd opening hours page\tsam-example\t2026-12-01', '#45\tAdd parking info\tlee-example\t2026-12-05', '#46\tBump actions/checkout\tdependabot[bot]\t2026-12-07'];

function loadWorkflow(r, git, ctx) {
	const text = r.fileAt(git, 'HEAD', '.github/workflows/waiting-for-review.yml');
	if (!text) throw new Error('.github/workflows/waiting-for-review.yml is not committed yet (git add it and commit).');
	const v = ctx.text.workflow(text);
	if (!v.ok) throw new Error(v.messages.filter((m) => m.level === 'error').map((m) => m.text).join(' '));
	return { text, d: ctx.text.yaml(text).data };
}

const SIG = '$(cat sample/webhook-signature.txt)';
const SECRET = '$(cat sample/practice-secret.txt)';
const verify = (ctx, { file = 'sample/webhook-payload.json', header, secret } = {}) => {
	const sig = header ?? ctx.readFile('sample/webhook-signature.txt').trim();
	const sec = secret ?? ctx.readFile('sample/practice-secret.txt').trim();
	if (!ctx.exists('verify-webhook.mjs')) throw new Error('verify-webhook.mjs does not exist yet (Lesson 12.6, step 2).');
	return runLab(ctx, 'node', ['verify-webhook.mjs', file, sig], { env: { WEBHOOK_SECRET: sec } });
};

export const local = {
	'12.1': {
		title: 'Lesson 12.1 · Installing and signing in to the GitHub CLI',
		dir: 'gh-lab',
		checks: [
			{ name: 'gh-lab exists with its sample files committed', test: (r, git) => r.isRepo(git) && ['sample/prs.json', 'sample/webhook-payload.json', 'sample/webhook-signature.txt'].every((f) => r.tracked(git, f)), hint: 'Step 1: run bash ~/git-github-course/practice/m12-gh-lab.sh, then cd ~/git-practice/gh-lab.' },
			{ name: 'gh-version.txt holds the output of gh --version', test: (r, git, ctx) => /^gh version \d+\.\d+/.test(ctx.readFile('gh-version.txt')), hint: 'Step 2: gh --version > gh-version.txt. If gh is not found, finish the install first.' },
			{ name: 'auth-login-help.txt holds the help of gh auth login', test: (r, git, ctx) => /--with-token/.test(ctx.readFile('auth-login-help.txt')) && /--scopes/.test(ctx.readFile('auth-login-help.txt')), hint: 'Step 3: gh auth login --help > auth-login-help.txt (this reads local help only).' },
			{ name: 'notes/setup-notes.md has the sections Sign in, Git credentials and Automation', test: (r, git, ctx) => ctx.text.markdownSections(ctx.readFile('notes/setup-notes.md'), ['Sign in', 'Git credentials', 'Automation']).ok, hint: 'Step 4: a title line and three ## sections with those names, a sentence or two each.' },
			{ name: 'No file in gh-lab contains a token', test: (r, git, ctx) => noTokens(git, ctx), hint: 'Never paste a token into a file. If one is there, remove it and revoke the token on GitHub.' }
		],
		fixtures: {
			good: [
				LAB,
				'cd gh-lab && printf "gh version 2.87.0 (2026-02-18)\\nhttps://github.com/cli/cli/releases/tag/v2.87.0\\n" > gh-version.txt && printf "USAGE\\n  gh auth login [flags]\\nFLAGS\\n  -s, --scopes strings\\n      --with-token\\n" > auth-login-help.txt',
				put('notes/setup-notes.md', SETUP_NOTES)
			],
			bad: [
				LAB,
				'cd gh-lab && printf "command not found\\n" > gh-version.txt',
				'cd gh-lab && mkdir -p notes && printf "token=ghp_%s\\n" "$(printf "a%.0s" $(seq 1 36))" > notes/setup-notes.md'
			]
		}
	},
	'12.2': {
		title: 'Lesson 12.2 · Repositories, issues and pull requests from gh',
		dir: 'gh-lab',
		checks: [
			{ name: 'out/sam-prs.txt lists Sam\'s two pull requests, #41 and #43', test: (r, git, ctx) => JSON.stringify(lines(ctx.readFile('out/sam-prs.txt'))) === JSON.stringify(['#41 Add opening hours page', '#43 WIP: new menu layout']), hint: 'Step 2: keep only pull requests whose author.login is sam-example, and print "#" + number + " " + title.' },
			{ name: 'out/review-summary.json is a list of six objects', test: (r, git, ctx) => { const d = JSON.parse(ctx.readFile('out/review-summary.json')); return Array.isArray(d) && d.length === 6; }, hint: 'Step 3: map over all six pull requests and write JSON.stringify(rows, null, 2).' },
			{ name: 'Each object has number, title, author (a name) and decision', test: (r, git, ctx) => JSON.parse(ctx.readFile('out/review-summary.json')).every((o) => typeof o.number === 'number' && typeof o.title === 'string' && typeof o.author === 'string' && 'decision' in o), hint: 'Step 3: author is p.author.login, not the whole author object.' },
			{ name: 'Pull request 44 has the decision CHANGES_REQUESTED and 46 has none', test: (r, git, ctx) => { const d = JSON.parse(ctx.readFile('out/review-summary.json')); const by = (n) => d.find((o) => o.number === n) || {}; return by(44).decision === 'CHANGES_REQUESTED' && (by(46).decision === 'NONE' || by(46).decision === ''); }, hint: 'Step 3: decision is p.reviewDecision, or "NONE" when it is empty (p.reviewDecision || "NONE").' },
			{ name: 'The sample files were not changed', test: (r, git) => !r.status(git).some((s) => s.path.startsWith('sample/')), hint: 'The steps only read sample/. If you edited it, run git restore sample.' }
		],
		fixtures: {
			good: [LAB, SAM_NODE, SUMMARY_NODE],
			bad: [
				LAB,
				'cd gh-lab && mkdir -p out && printf "#41\\n" > out/sam-prs.txt && printf "[]\\n" > out/review-summary.json'
			]
		}
	},
	'12.3': {
		title: 'Lesson 12.3 · gh in automation',
		dir: 'gh-lab',
		checks: [
			{ name: 'The script is committed with the executable mode (100755)', test: (r, git) => modeOf(git, PRS_SCRIPT) === '100755', hint: 'Step 3: chmod +x scripts/gh/open-prs-waiting-for-review.sh before git add. On Windows: git update-index --chmod=+x on the file.' },
			{ name: 'sh -n finds no syntax error', test: (r, git, ctx) => runLab(ctx, 'sh', ['-n', PRS_SCRIPT]).status === 0, hint: 'Step 3: run sh -n scripts/gh/open-prs-waiting-for-review.sh to see the line with the mistake.' },
			{ name: 'The script starts with set -eu', test: (r, git, ctx) => /^set -eu\s*$/m.test(ctx.readFile(PRS_SCRIPT)), hint: 'Step 3: put set -eu on its own line near the top, so a failed command stops the script.' },
			{ name: 'With --file it prints the three waiting pull requests, oldest first', test: (r, git, ctx) => { hasJq(ctx); const x = runLab(ctx, 'sh', [PRS_SCRIPT, '--file', 'sample/prs.json']); return x.status === 0 && JSON.stringify(lines(x.out)) === JSON.stringify(EXPECTED_WAITING); }, hint: 'Step 4: keep open, non-draft pull requests whose reviewDecision is empty or REVIEW_REQUIRED, sort by createdAt, print #number, title, author, date separated by tabs.' },
			{ name: 'It prints a usage message and exits 0 for --help', test: (r, git, ctx) => { const x = runLab(ctx, 'sh', [PRS_SCRIPT, '--help']); return x.status === 0 && /Usage/i.test(x.out + x.err); }, hint: 'Step 3: a -h|--help case that prints "Usage: ..." and runs exit 0.' },
			{ name: 'It exits with status 2 for an option it does not know', test: (r, git, ctx) => runLab(ctx, 'sh', [PRS_SCRIPT, '--bogus']).status === 2, hint: 'Step 3: the last case branch (*) prints the usage and runs exit 2.' },
			{ name: 'The workflow is committed, valid, and gives gh the job token', test: (r, git, ctx) => { const { text } = loadWorkflow(r, git, ctx); return /GH_TOKEN:\s*\$\{\{\s*(github\.token|secrets\.GITHUB_TOKEN)\s*\}\}/.test(text); }, hint: 'Step 5: under the step\'s env: add GH_TOKEN: ${{ github.token }}.' },
			{ name: 'The workflow asks for read permissions only, including pull-requests', test: (r, git, ctx) => { const p = loadWorkflow(r, git, ctx).d.permissions; return !!p && typeof p === 'object' && p['pull-requests'] === 'read' && Object.values(p).every((v) => v === 'read'); }, hint: 'Step 5: permissions: contents: read and pull-requests: read, and nothing with write.' },
			{ name: 'No file in gh-lab contains a token', test: (r, git, ctx) => noTokens(git, ctx), hint: 'Scripts read GH_TOKEN from the environment; never write a token into a file.' }
		],
		fixtures: {
			good: [
				LAB,
				`cd gh-lab && mkdir -p scripts/gh && cat > ${'scripts/gh/open-prs-waiting-for-review.sh'} <<'END_OF_FILE'\n${SCRIPT.replace(/\n$/, '')}\nEND_OF_FILE\nchmod +x scripts/gh/open-prs-waiting-for-review.sh`,
				put('.github/workflows/waiting-for-review.yml', WORKFLOW),
				commit('Add the waiting-for-review script and workflow')
			],
			bad: [
				LAB,
				'cd gh-lab && mkdir -p scripts/gh .github/workflows && printf "#!/bin/sh\\nTOKEN=ghp_%s\\ngh pr list\\n" "$(printf "a%.0s" $(seq 1 36))" > scripts/gh/open-prs-waiting-for-review.sh && printf "name: x\\non: push\\npermissions: write-all\\njobs:\\n  a:\\n    runs-on: ubuntu-latest\\n    steps:\\n      - run: gh pr list\\n" > .github/workflows/waiting-for-review.yml',
				commit('Add a script without care')
			]
		}
	},
	'12.4': {
		title: 'Lesson 12.4 · The GitHub API: REST and GraphQL',
		dir: 'gh-lab',
		checks: [
			{ name: 'out/issue-titles.txt lists the five issues of both pages, newest first', test: (r, git, ctx) => JSON.stringify(lines(ctx.readFile('out/issue-titles.txt')).map((l) => l.split(' ')[0])) === JSON.stringify(['#12', '#11', '#10', '#9', '#8']), hint: 'Step 3: read both page files, join them into one list (flat), and print "#" + number + " " + title.' },
			{ name: 'Each line has the issue title after the number', test: (r, git, ctx) => lines(ctx.readFile('out/issue-titles.txt')).every((l) => /^#\d+ \S/.test(l)), hint: 'Step 3: one line per issue, like "#8 Photos load slowly".' },
			{ name: 'queries/open-prs.graphql is a query with variables for owner and name', test: (r, git, ctx) => { const q = ctx.readFile('queries/open-prs.graphql'); return /^\s*query\b/.test(q) && /\$owner:\s*String!/.test(q) && /\$name:\s*String!/.test(q) && /repository\(\s*owner:\s*\$owner,\s*name:\s*\$name\s*\)/.test(q); }, hint: 'Step 4: query($owner: String!, $name: String!, ...) { repository(owner: $owner, name: $name) { ... } }.' },
			{ name: 'It asks for open pull requests with a number, a title and the review decision', test: (r, git, ctx) => { const q = ctx.readFile('queries/open-prs.graphql'); return /pullRequests\([^)]*states:\s*OPEN/.test(q) && /\bnumber\b/.test(q) && /\btitle\b/.test(q) && /\breviewDecision\b/.test(q); }, hint: 'Step 4: pullRequests(states: OPEN, first: 20) { nodes { number title reviewDecision } }.' },
			{ name: 'It can be paged: pageInfo and an $endCursor variable', test: (r, git, ctx) => { const q = ctx.readFile('queries/open-prs.graphql'); return /pageInfo\s*\{[^}]*hasNextPage[^}]*endCursor[^}]*\}/.test(q) && /\$endCursor:\s*String\b/.test(q) && /after:\s*\$endCursor/.test(q); }, hint: 'Step 4: gh api graphql --paginate needs $endCursor: String, after: $endCursor and pageInfo { hasNextPage endCursor }.' },
			{ name: 'The braces in the query are balanced', test: (r, git, ctx) => { const q = ctx.readFile('queries/open-prs.graphql'); let n = 0; for (const c of q) { if (c === '{') n++; if (c === '}') n--; if (n < 0) return false; } return n === 0; }, hint: 'Step 4: every { needs its }.' }
		],
		fixtures: {
			good: [LAB, ISSUES_NODE, put('queries/open-prs.graphql', QUERY)],
			bad: [
				LAB,
				'cd gh-lab && mkdir -p out queries && printf "#12 Menu is hard to read on a phone\\n" > out/issue-titles.txt && printf "{ repository { pullRequests { nodes { number } } }\\n" > queries/open-prs.graphql'
			]
		}
	},
	'12.5': {
		title: 'Lesson 12.5 · GitHub Apps and OAuth Apps',
		dir: 'gh-lab',
		checks: [
			{ name: 'out/write-permissions.txt lists the three write permissions', test: (r, git, ctx) => JSON.stringify(lines(ctx.readFile('out/write-permissions.txt')).sort()) === JSON.stringify(['administration', 'issues', 'pull_requests']), hint: 'Step 2: print the name of every permission whose level is "write" in sample/app-installation.json.' },
			{ name: 'out/remove.txt names administration as a permission to remove', test: (r, git, ctx) => lines(ctx.readFile('out/remove.txt')).includes('administration'), hint: 'Step 3: a triage bot that labels issues and comments does not need to administer the repository. Write one permission per line.' },
			{ name: 'out/remove.txt keeps issues and pull_requests', test: (r, git, ctx) => { const l = lines(ctx.readFile('out/remove.txt')); return !l.includes('issues') && !l.includes('pull_requests') && l.length > 0; }, hint: 'Step 3: the bot reads and writes issues and pull requests; removing those would stop it working.' },
			{ name: 'notes/app-review.md has the three review sections', test: (r, git, ctx) => ctx.text.markdownSections(ctx.readFile('notes/app-review.md'), ['Installed GitHub Apps', 'Authorized OAuth Apps', 'Personal access tokens']).ok, hint: 'Step 4: a title line and the sections Installed GitHub Apps, Authorized OAuth Apps and Personal access tokens.' },
			{ name: 'No file in gh-lab contains a token', test: (r, git, ctx) => noTokens(git, ctx), hint: 'Write the names of tokens and apps in your notes, never their values.' }
		],
		fixtures: {
			good: [LAB, PERMS_NODE, 'cd gh-lab && printf "administration\\n" > out/remove.txt', put('notes/app-review.md', APP_REVIEW)],
			bad: [
				LAB,
				'cd gh-lab && mkdir -p out notes && printf "issues\\n" > out/write-permissions.txt && printf "issues\\npull_requests\\n" > out/remove.txt && printf "# Review\\n" > notes/app-review.md'
			]
		}
	},
	'12.6': {
		title: 'Lesson 12.6 · Webhooks',
		dir: 'gh-lab',
		checks: [
			{ name: 'verify-webhook.mjs is committed', test: (r, git) => r.tracked(git, 'verify-webhook.mjs'), hint: 'Step 2: write verify-webhook.mjs in gh-lab, then git add it and commit.' },
			{ name: 'It accepts the real signature of the sample payload', test: (r, git, ctx) => { const x = verify(ctx); return x.status === 0 && /OK/i.test(x.out); }, hint: 'Step 3: the signature is "sha256=" followed by the hex HMAC-SHA256 of the payload file bytes, keyed with the secret.' },
			{ name: 'It rejects a payload that was changed by one character', test: (r, git, ctx) => { const fs = builtin('node:fs'), os = builtin('node:os'), path = builtin('node:path'); const d = fs.mkdtempSync(path.join(os.tmpdir(), 'gg-wh-')); try { const f = path.join(d, 'tampered.json'); fs.writeFileSync(f, ctx.readFile('sample/webhook-payload.json').replace('"number":47', '"number":48')); const x = verify(ctx, { file: f }); return x.status === 1 && !/OK/i.test(x.out.replace(/does NOT/i, '')); } finally { fs.rmSync(d, { recursive: true, force: true }); } }, hint: 'Step 4: compute the HMAC from the file you were given and compare it with the header; a changed payload gives a different value, and the script must exit 1.' },
			{ name: 'It rejects the right payload with the wrong secret', test: (r, git, ctx) => verify(ctx, { secret: 'a-different-secret' }).status === 1, hint: 'Step 4: the secret comes from the WEBHOOK_SECRET environment variable; a different secret must give exit 1.' },
			{ name: 'It rejects a header that is too short without crashing', test: (r, git, ctx) => { const x = verify(ctx, { header: 'sha256=abc' }); return x.status === 1 && !/RangeError|Error \[/.test(x.err); }, hint: 'Step 5: timingSafeEqual throws when the two buffers differ in length, so compare the lengths first.' },
			{ name: 'It uses createHmac and timingSafeEqual', test: (r, git, ctx) => { const t = ctx.readFile('verify-webhook.mjs'); return /createHmac\(\s*['"]sha256['"]/.test(t) && /timingSafeEqual\(/.test(t); }, hint: 'Step 2: import createHmac and timingSafeEqual from node:crypto; do not compare the two strings with ===.' },
			{ name: 'The secret is read from the environment, not written in the file', test: (r, git, ctx) => { const t = ctx.readFile('verify-webhook.mjs'); return /process\.env\.WEBHOOK_SECRET/.test(t) && !t.includes(ctx.readFile('sample/practice-secret.txt').trim()); }, hint: 'Step 2: const secret = process.env.WEBHOOK_SECRET; never type the secret into the script.' },
			{ name: 'No file in gh-lab contains a token', test: (r, git, ctx) => noTokens(git, ctx), hint: 'Use the practice secret only through the environment, and never paste a real token anywhere.' }
		],
		fixtures: {
			good: [LAB, `${put('verify-webhook.mjs', VERIFIER)}`, commit('Add the webhook verifier')],
			bad: [
				LAB,
				`cd gh-lab && cat > verify-webhook.mjs <<'END_OF_FILE'
import { readFileSync } from 'node:fs';
const secret = 'practice-secret-not-a-real-secret';
const [file, header] = process.argv.slice(2);
console.log('signature OK');
process.exit(header === readFileSync('sample/webhook-signature.txt', 'utf8').trim() && secret ? 0 : 0);
END_OF_FILE`
			]
		}
	}
};

// ---------- browser exercises ----------
const WAITING_WORKFLOW = WORKFLOW;

export const browser = {
	[SLUG + '12-1-installing-and-signing-in-to-the-github-cli']: [
		{
			after: 'lists each host and account you are signed in with',
			k: 'input',
			title: 'Check: see who you are signed in as',
			prompt: 'Type the gh command that lists the accounts you are signed in with, and the scopes of each token. It only reads local state and the token; it changes nothing.',
			validator: 'ghCommand',
			args: { sub: 'auth status' },
			placeholder: 'gh ...',
			sample: 'gh auth status',
			wrong: 'gh auth login'
		},
		{
			after: 'To see exactly what it wrote',
			k: 'input',
			title: 'Check: read Git\'s global settings with their source',
			prompt: 'Type the Git command that lists every global setting together with the file each one comes from, so you can find the credential helper that gh auth setup-git added.',
			validator: 'gitCommand',
			args: { sub: 'config', has: ['--global', '--list', '--show-origin'] },
			placeholder: 'git ...',
			sample: 'git config --global --list --show-origin',
			wrong: 'git config --list'
		}
	],
	[SLUG + '12-2-repositories-issues-and-pull-requests-from-gh']: [
		{
			after: 'pushes your branch if needed and opens a pull request',
			k: 'input',
			title: 'Check: open a draft pull request from your commits',
			prompt: 'Type the gh command that opens a pull request for the current branch, takes its title and body from your commits, and marks it as a draft.',
			validator: 'ghCommand',
			args: { sub: 'pr create', has: ['--fill|-f', '--draft|-d'] },
			placeholder: 'gh ...',
			sample: 'gh pr create --fill --draft',
			wrong: 'gh pr create --fill'
		},
		{
			after: 'the same thing takes two Git commands',
			k: 'input',
			title: 'Check: fetch a pull request by hand',
			prompt: 'Pull request 12 lives at the special name pull/12/head on origin. Type the Git command that fetches it into a new local branch called pr-12.',
			validator: 'gitCommand',
			args: { sub: 'fetch', has: ['origin', 'pull/12/head:pr-12'] },
			placeholder: 'git ...',
			sample: 'git fetch origin pull/12/head:pr-12',
			wrong: 'git fetch origin pr-12'
		}
	],
	[SLUG + '12-3-gh-in-automation']: [
		{
			after: '`gh pr list` and `gh issue list` return 30 items',
			k: 'input',
			title: 'Check: list pull requests as data',
			prompt: 'Type a gh command that lists up to 100 open pull requests as JSON with the fields number and title, and uses --jq to print one title per line.',
			validator: 'ghCommand',
			args: { sub: 'pr list', has: ['--json', '--jq|-q', '--limit|-L'] },
			placeholder: 'gh ...',
			sample: "gh pr list --state open --limit 100 --json number,title --jq '.[] | \"#\\(.number) \\(.title)\"'",
			wrong: 'gh pr list --json number,title'
		},
		{
			after: 'Here is a workflow that runs the script every weekday morning',
			k: 'input',
			title: 'Check: a workflow that runs gh with the job token',
			prompt: 'Write the workflow "PRs waiting for review": run every weekday and by hand, token permissions contents: read and pull-requests: read, one job on ubuntu-latest that checks out the code and runs the script with GH_TOKEN set to the job token.',
			validator: 'workflow',
			args: {},
			placeholder: 'name: PRs waiting for review\non:\n  schedule:\n    - cron: "17 6 * * 1-5"\n  ...',
			sample: WAITING_WORKFLOW,
			wrong: WAITING_WORKFLOW.replace('    runs-on: ubuntu-latest\n', '')
		}
	],
	[SLUG + '12-4-the-github-api-rest-and-graphql']: [
		{
			after: 'REST is the better start when',
			k: 'input',
			title: 'Check: when to pick which',
			prompt: 'Write a short decision note for your team: a title line, a section "Use REST when" and a section "Use GraphQL when", each with one or two points.',
			validator: 'markdownSections',
			args: ['Use REST when', 'Use GraphQL when'],
			placeholder: '# Which API we use',
			sample: '# Which API we use\n\n## Use REST when\n- We need one thing, such as an issue or a repository.\n- The answer is simple and we want to cache it.\n\n## Use GraphQL when\n- We need related data in one trip, such as pull requests with their review decision.\n',
			wrong: '# Which API we use\n\n## Use REST when\n- We need one thing.\n'
		}
	],
	[SLUG + '12-5-github-apps-and-oauth-apps']: [
		{
			after: 'A short review is enough.',
			k: 'input',
			title: 'Check: the start of your access review',
			prompt: 'Start the quarterly access review page: a title line and the sections Installed GitHub Apps, Authorized OAuth Apps and Personal access tokens, each with one question to ask.',
			validator: 'markdownSections',
			args: ['Installed GitHub Apps', 'Authorized OAuth Apps', 'Personal access tokens'],
			placeholder: '# Access review',
			sample: '# Access review\n\n## Installed GitHub Apps\n- Does each app still need every permission it has?\n\n## Authorized OAuth Apps\n- Do we still use each one?\n\n## Personal access tokens\n- Is each token fine-grained, with an expiry?\n',
			wrong: '# Access review\n\n## Installed GitHub Apps\n- Does each app still need every permission it has?\n'
		}
	],
	[SLUG + '12-6-webhooks']: [
		{
			after: 'A small runbook keeps this from living in one head.',
			k: 'input',
			title: 'Check: a webhook runbook',
			prompt: 'Write a webhook runbook: a title line and the sections Events, Secret, Verify and Redeliveries, each with one line.',
			validator: 'markdownSections',
			args: ['Events', 'Secret', 'Verify', 'Redeliveries'],
			placeholder: '# Webhook runbook',
			sample: '# Webhook runbook\n\n## Events\nissues and pull_request only.\n\n## Secret\nStored in our secret manager; rotated twice a year.\n\n## Verify\nHMAC SHA-256 of the raw body, compared in constant time.\n\n## Redeliveries\nUse Recent deliveries, then Redeliver; the handler ignores a delivery ID it has seen.\n',
			wrong: '# Webhook runbook\n\n## Events\nissues only.\n\n## Secret\nIn the code.\n'
		}
	]
};
