// Checks for Module 14. Format: see ../README.md.
// Local exercises: 14.1 uses security-lab (practice/m14-security-lab.sh, which makes a throwaway SSH key inside .git
// and sets repo-local signing config); 14.3, 14.4 and 14.5 use site-lab (practice/m14-site-lab.sh). They read the
// files committed in those repositories and need the `yaml` package through ctx.text (cd app && npm install).
// Lessons 14.2 and 14.6 have only browser checks: their Try it work is reading and writing a Markdown note.
// In this file `§{` stands for `${`, so that the template strings do not try to fill in GitHub's expressions.

const SLUG = 'modules/m14-more-github-features/';
const Y = (s) => s.replace(/§\{/g, '${');

// ---------- the files the lessons ask for ----------
const SECURITY_MD = `# Security policy

## Supported versions

Only the latest release of security-lab gets security fixes.

## Reporting a vulnerability

Please do not open a public issue for a security problem. Use "Report a vulnerability" under the
Security tab, or email security@example.com.

## What to expect

We reply within 3 working days, and we tell you when a fix is planned.

## Disclosure

We ask you to keep the details private until a fix is released.
`;

const DEPENDABOT = `version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly

  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
    open-pull-requests-limit: 5
    groups:
      minor-and-patch:
        update-types: ["minor", "patch"]
`;

const DEPENDABOT_ACTIONS_ONLY = `version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
`;

const DEVCONTAINER = `{
  // A cloud computer for site-lab: Node 22 and a preview port.
  "name": "site-lab",
  "image": "mcr.microsoft.com/devcontainers/javascript-node:22",
  "forwardPorts": [8000],
  "postCreateCommand": "npm install",
  "customizations": {
    "vscode": {
      "extensions": ["editorconfig.editorconfig"]
    }
  }
}
`;

const DOCKERFILE = `FROM nginx:alpine
COPY site/ /usr/share/nginx/html/
`;

const PUBLISH = Y(`name: Publish image
on:
  push:
    tags: ["v*"]
  workflow_dispatch:

permissions:
  contents: read
  packages: write

jobs:
  publish:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v5
      - name: Log in to ghcr.io
        env:
          TOKEN: §{{ secrets.GITHUB_TOKEN }}
        run: echo "$TOKEN" | docker login ghcr.io -u "$GITHUB_ACTOR" --password-stdin
      - name: Build and push
        run: |
          IMAGE="ghcr.io/§{GITHUB_REPOSITORY,,}"
          docker build -t "$IMAGE:$GITHUB_REF_NAME" .
          docker push "$IMAGE:$GITHUB_REF_NAME"
`);

const PAGES = Y(`name: Pages
on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  deploy:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    environment:
      name: github-pages
      url: §{{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v5
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v4
        with:
          path: site
      - id: deployment
        uses: actions/deploy-pages@v4
`);

const INDEX = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Site lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Site lab</h1>
  <p>A tiny site for the Git and GitHub course.</p>
  <p><a href="about.html">About this site</a></p>
</body>
</html>
`;

const ABOUT = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>About - Site lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>About</h1>
  <p>Built while learning GitHub Pages.</p>
  <p><a href="index.html">Home</a></p>
</body>
</html>
`;

const NOT_FOUND = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Page not found</title>
</head>
<body>
  <h1>Page not found</h1>
  <p>That address does not exist on this site. Try the home page.</p>
</body>
</html>
`;

const AI_POLICY = `# AI assistant policy

## What AI may help with

Drafting tests, explaining unfamiliar code, suggesting names and first drafts of documentation.

## Never paste

Passwords, tokens and keys; customer or personal data; code under a licence that forbids sharing;
anything marked confidential.

## Review

AI-written code goes through the same pull request review as any other code. The author can explain every line.
`;

const TOOL_REVIEW = `# Tool review: actions/setup-node

## What it does

Installs a chosen Node version on the runner and can cache packages.

## Who publishes it

GitHub, in the actions organization; source linked from the listing; changed recently.

## What it can reach

Only the workflow it runs in; it needs no extra permissions.

## Decision

Approved. Decided by the platform lead.
`;

// ---------- fixture helpers ----------
const SEC = 'bash "$COURSE/practice/m14-security-lab.sh"';
const SITE = 'bash "$COURSE/practice/m14-site-lab.sh"';
// shell command that writes `content` to `path` inside `repo` (quoted here-document: nothing is expanded)
const put = (repo, path, content) => `cd ${repo} && mkdir -p "$(dirname ${path})" && cat > ${path} <<'END_OF_FILE'\n${content.replace(/\n$/, '')}\nEND_OF_FILE`;
const commit = (repo, msg) => `cd ${repo} && git add -A && git commit -qm "${msg}"`;

// ---------- reading the committed files ----------
const committed = (r, git, path) => r.fileAt(git, 'HEAD', path);
const errors = (v) => v.messages.filter((m) => m.level === 'error').map((m) => m.text).join(' ');

function load(r, git, ctx, path, kind = 'workflow') {
	const text = committed(r, git, path);
	if (!text) throw new Error(`${path} is not committed yet (git add it and commit).`);
	const v = ctx.text[kind](text);
	if (!v.ok) throw new Error(errors(v));
	const y = ctx.text.yaml(text);
	if (!y.ok) throw new Error(errors(y));
	return { text, d: y.data };
}
const asList = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
const jobsOf = (d) => Object.entries(d.jobs || {}).filter(([, j]) => j && typeof j === 'object');
const stepsOf = (j) => (Array.isArray(j.steps) ? j.steps.filter((s) => s && typeof s === 'object') : []);
const allSteps = (d) => jobsOf(d).flatMap(([, j]) => stepsOf(j));
const usesOf = (d) => allSteps(d).map((s) => String(s.uses || '')).filter(Boolean);
const events = (d) => { const on = d.on ?? d.true; return typeof on === 'string' ? { [on]: null } : Array.isArray(on) ? Object.fromEntries(on.map((e) => [e, null])) : on && typeof on === 'object' ? on : {}; };
// permissions may sit at workflow level or on a job: collect every mapping
const permsOf = (d) => [d.permissions, ...jobsOf(d).map(([, j]) => j.permissions)].filter((p) => p != null);
const hasPerm = (d, name, level) => permsOf(d).some((p) => typeof p === 'object' && p[name] === level);
const noWriteAll = (d) => !permsOf(d).some((p) => p === 'write-all') && !permsOf(d).some((p) => typeof p === 'object' && p.contents === 'write');

// JSON with comments (devcontainer.json): drop // and /* */ comments that are outside strings
export function stripJsonComments(s) {
	let out = '', inStr = false;
	for (let i = 0; i < s.length; i++) {
		const c = s[i], n = s[i + 1];
		if (inStr) { out += c; if (c === '\\') { out += n ?? ''; i++; } else if (c === '"') inStr = false; continue; }
		if (c === '"') { inStr = true; out += c; continue; }
		if (c === '/' && n === '/') { while (i < s.length && s[i] !== '\n') i++; out += '\n'; continue; }
		if (c === '/' && n === '*') { i += 2; while (i < s.length && !(s[i] === '*' && s[i + 1] === '/')) i++; i++; continue; }
		out += c;
	}
	return out;
}
const DEVC_PATHS = ['.devcontainer/devcontainer.json', '.devcontainer.json'];
function devcontainer(r, git) {
	const path = DEVC_PATHS.find((p) => committed(r, git, p));
	if (!path) throw new Error('.devcontainer/devcontainer.json is not committed yet (git add it and commit).');
	const text = committed(r, git, path);
	try { return { text, d: JSON.parse(stripJsonComments(text)) }; } catch (e) { throw new Error(`${path} is not valid JSON once comment lines are removed: ${e.message}`); }
}

const gitOk = (git, args) => { try { git(args); return true; } catch { return false; } };

export const local = {
	'14.1': {
		title: 'Lesson 14.1 · Security features',
		dir: 'security-lab',
		checks: [
			{ name: 'SECURITY.md is committed with Supported versions, Reporting a vulnerability, What to expect and Disclosure', test: (r, git, ctx) => { const f = ['SECURITY.md', '.github/SECURITY.md', 'docs/SECURITY.md'].find((p) => committed(r, git, p)); return !!f && ctx.text.markdownSections(committed(r, git, f), ['Supported versions', 'Reporting a vulnerability', 'What to expect', 'Disclosure']).ok; }, hint: 'Step 2: write SECURITY.md with a "# Security policy" title and the four "##" headings, then git add and commit it.' },
			{ name: 'SECURITY.md says how to reach someone', test: (r, git) => /[\w.+-]+@[\w-]+\.[\w.-]+|report a vulnerability/i.test(committed(r, git, 'SECURITY.md')), hint: 'Step 2: under "Reporting a vulnerability" give an address (security@example.com) or the "Report a vulnerability" button.' },
			{ name: '.github/dependabot.yml is committed and valid', test: (r, git, ctx) => !!load(r, git, ctx, '.github/dependabot.yml', 'dependabot'), hint: 'Step 3: start with "version: 2" and an "updates" list; each entry needs package-ecosystem, directory and schedule: interval.' },
			{ name: 'It lists github-actions and one other ecosystem', test: (r, git, ctx) => { const e = asList(load(r, git, ctx, '.github/dependabot.yml', 'dependabot').d.updates).map((u) => u['package-ecosystem']); return e.includes('github-actions') && e.some((x) => x && x !== 'github-actions'); }, hint: 'Step 3: add a second entry, package-ecosystem: npm, next to github-actions.' },
			{ name: 'An entry groups its updates', test: (r, git, ctx) => asList(load(r, git, ctx, '.github/dependabot.yml', 'dependabot').d.updates).some((u) => u.groups && Object.keys(u.groups).length > 0), hint: 'Step 3: under the npm entry add groups: with a group such as minor-and-patch.' },
			{ name: 'commit.gpgsign is on in this repository', test: (r, git) => r.config(git, 'commit.gpgsign') === 'true', hint: 'Step 4: run git config commit.gpgsign true inside security-lab (without --global).' },
			{ name: 'The latest commit is signed and verifies', test: (r, git) => git(['log', '-1', '--format=%G?']).trim() === 'G' && gitOk(git, ['verify-commit', 'HEAD']), hint: 'Step 4: after turning signing on, make a new commit; git log --format="%h %G? %s" should show G for it.' },
			{ name: 'Tag v0.1.0 is signed and verifies', test: (r, git) => r.tagAnnotated(git, 'v0.1.0') && gitOk(git, ['verify-tag', 'v0.1.0']), hint: 'Step 5: git tag -s v0.1.0 -m "First signed tag".' },
			{ name: 'No key file is tracked', test: (r, git) => !r.trackedFiles(git).some((f) => /lab_key|allowed_signers|id_(ed25519|rsa)|\.pem$/.test(f)), hint: 'The key lives in .git/lab-keys; never git add a private key.' }
		],
		fixtures: {
			good: [
				SEC,
				put('security-lab', 'SECURITY.md', SECURITY_MD), commit('security-lab', 'Add SECURITY.md'),
				put('security-lab', '.github/dependabot.yml', DEPENDABOT), commit('security-lab', 'Add Dependabot for actions and npm'),
				'cd security-lab && git config commit.gpgsign true && echo "Commits here are signed." >> README.md && git add README.md && git commit -qm "Describe signing in the README"',
				'cd security-lab && git tag -s v0.1.0 -m "First signed tag"'
			],
			bad: [
				SEC,
				put('security-lab', 'SECURITY.md', '# Security policy\n\n## Reporting a vulnerability\n\nTell us.'), commit('security-lab', 'Add SECURITY.md'),
				put('security-lab', '.github/dependabot.yml', DEPENDABOT_ACTIONS_ONLY), commit('security-lab', 'Add Dependabot'),
				'cd security-lab && git tag -a v0.1.0 -m "Not signed"'
			]
		}
	},
	'14.3': {
		title: 'Lesson 14.3 · Codespaces',
		dir: 'site-lab',
		checks: [
			{ name: '.devcontainer/devcontainer.json is committed', test: (r, git) => DEVC_PATHS.some((p) => !!committed(r, git, p)), hint: 'Steps 2 and 4: write .devcontainer/devcontainer.json, then git add .devcontainer and commit.' },
			{ name: 'It is valid JSON once // comment lines are removed', test: (r, git) => !!devcontainer(r, git), hint: 'Step 3: look for a missing comma, a trailing comma or a missing quote. Only // comments are allowed.' },
			{ name: 'It has a name', test: (r, git) => typeof devcontainer(r, git).d.name === 'string' && devcontainer(r, git).d.name.trim() !== '', hint: 'Step 2: add "name": "site-lab".' },
			{ name: 'It has an image or a build', test: (r, git) => { const d = devcontainer(r, git).d; return typeof d.image === 'string' && d.image !== '' || !!d.build?.dockerfile || !!d.dockerFile || !!d.dockerComposeFile; }, hint: 'Step 2: add "image": "mcr.microsoft.com/devcontainers/javascript-node:22" (or a "build" section with a Dockerfile).' },
			{ name: 'It forwards a preview port', test: (r, git) => Array.isArray(devcontainer(r, git).d.forwardPorts) && devcontainer(r, git).d.forwardPorts.length > 0, hint: 'Step 2: add "forwardPorts": [8000].' },
			{ name: 'No token or key is written in it', test: (r, git) => !/(ghp_|github_pat_|AKIA)[A-Za-z0-9_]{6,}|PRIVATE KEY/.test(devcontainer(r, git).text), hint: 'Secrets belong in Codespaces secrets, never in the file.' }
		],
		fixtures: {
			good: [SITE, put('site-lab', '.devcontainer/devcontainer.json', DEVCONTAINER), commit('site-lab', 'Add a dev container')],
			bad: [SITE, put('site-lab', '.devcontainer/devcontainer.json', '{\n  // no image\n  "name": "site-lab",\n  "postCreateCommand": "npm install"\n}'), commit('site-lab', 'Add a dev container')]
		}
	},
	'14.4': {
		title: 'Lesson 14.4 · Packages and Gists',
		dir: 'site-lab',
		checks: [
			{ name: 'A Dockerfile that copies site/ is committed', test: (r, git) => /^FROM\s+\S+/m.test(committed(r, git, 'Dockerfile')) && /^COPY\s+site\/?\s/m.test(committed(r, git, 'Dockerfile')), hint: 'Step 2: Dockerfile with FROM nginx:alpine and COPY site/ /usr/share/nginx/html/; git add it and commit.' },
			{ name: 'publish-image.yml is committed and valid', test: (r, git, ctx) => !!load(r, git, ctx, '.github/workflows/publish-image.yml'), hint: 'Step 3: write .github/workflows/publish-image.yml and commit it. Spaces only, no tabs.' },
			{ name: 'It runs when a tag is pushed', test: (r, git, ctx) => asList(events(load(r, git, ctx, '.github/workflows/publish-image.yml').d).push?.tags).length > 0, hint: 'Step 3: under on: push: add tags: ["v*"].' },
			{ name: 'The token may write packages and nothing wider', test: (r, git, ctx) => { const d = load(r, git, ctx, '.github/workflows/publish-image.yml').d; return hasPerm(d, 'packages', 'write') && noWriteAll(d); }, hint: 'Step 3: permissions: contents: read and packages: write (not write-all).' },
			{ name: 'It logs in to ghcr.io with GITHUB_TOKEN passed through env', test: (r, git, ctx) => allSteps(load(r, git, ctx, '.github/workflows/publish-image.yml').d).some((s) => /docker login\s+ghcr\.io/.test(s.run || '') && Object.values(s.env || {}).some((v) => /\$\{\{\s*secrets\.GITHUB_TOKEN\s*\}\}/.test(String(v)))), hint: 'Step 3: the login step has env: TOKEN: ${{ secrets.GITHUB_TOKEN }} and runs docker login ghcr.io with "$TOKEN".' },
			{ name: 'The token is read from stdin and never put in the script text', test: (r, git, ctx) => { const runs = allSteps(load(r, git, ctx, '.github/workflows/publish-image.yml').d).map((s) => s.run || ''); return runs.some((x) => /--password-stdin/.test(x)) && !runs.some((x) => /\$\{\{\s*secrets\./.test(x) || /docker login[^\n]*\s(-p|--password)\s/.test(x)); }, hint: 'Use echo "$TOKEN" | docker login ghcr.io -u "$GITHUB_ACTOR" --password-stdin, never -p.' },
			{ name: 'The practice gist has two commits, both pushed', test: (r, git) => { const c = +git(['-C', '../gist-demo', 'rev-list', '--count', 'HEAD']).trim(); const ahead = git(['-C', '../gist-demo', 'rev-list', '--count', 'origin/main..HEAD']).trim(); return c >= 2 && ahead === '0'; }, hint: 'Step 4: in ~/git-practice/gist-demo commit hello.sh twice and run git push after each (the second needs only git push).' }
		],
		fixtures: {
			good: [
				SITE,
				put('site-lab', 'Dockerfile', DOCKERFILE), put('site-lab', '.github/workflows/publish-image.yml', PUBLISH), commit('site-lab', 'Add a Dockerfile and a publish workflow'),
				'git init -q --bare -b main gist-origin.git 2>/dev/null',
				'git clone -q gist-origin.git gist-demo 2>/dev/null',
				'cd gist-demo && git config user.name "Practice Person" && git config user.email practice@example.com && echo \'echo "hello from a gist"\' > hello.sh && git add hello.sh && git commit -qm "Add hello.sh" && git push -q -u origin main',
				'cd gist-demo && echo \'echo "second line"\' >> hello.sh && git commit -qam "Add a second line" && git push -q'
			],
			bad: [
				SITE,
				put('site-lab', '.github/workflows/publish-image.yml', Y(`name: Publish image
on: push
permissions: write-all
jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - run: docker login ghcr.io -u me -p §{{ secrets.GITHUB_TOKEN }}
`)), commit('site-lab', 'Add a publish workflow'),
				'git init -q --bare -b main gist-origin.git 2>/dev/null',
				'git clone -q gist-origin.git gist-demo 2>/dev/null'
			]
		}
	},
	'14.5': {
		title: 'Lesson 14.5 · GitHub Pages',
		dir: 'site-lab',
		checks: [
			{ name: 'site/index.html links style.css and about.html', test: (r, git) => { const t = committed(r, git, 'site/index.html'); return /href="style\.css"/.test(t) && /href="about\.html"/.test(t); }, hint: 'Step 2: rewrite site/index.html with a stylesheet link and a link to about.html.' },
			{ name: 'site/about.html is committed', test: (r, git) => !!committed(r, git, 'site/about.html'), hint: 'Step 2: create site/about.html, git add it and commit.' },
			{ name: 'site/404.html is committed', test: (r, git) => !!committed(r, git, 'site/404.html'), hint: 'Step 3: create site/404.html, git add it and commit.' },
			{ name: 'site/.nojekyll is committed', test: (r, git) => r.tracked(git, 'site/.nojekyll'), hint: 'Step 3: touch site/.nojekyll, then git add site/.nojekyll (a name starting with a dot is easy to miss with git add *).' },
			{ name: 'The pages use relative links, not links starting with a slash', test: (r, git) => ['site/index.html', 'site/about.html', 'site/404.html'].every((p) => committed(r, git, p) && !/(href|src)="\//.test(committed(r, git, p))), hint: 'A project site lives under /<repository>/, so write href="style.css", not href="/style.css".' },
			{ name: 'pages.yml is committed and valid', test: (r, git, ctx) => !!load(r, git, ctx, '.github/workflows/pages.yml'), hint: 'Step 5: copy course/kit/files/.github/workflows/pages.yml to .github/workflows/pages.yml and commit it.' },
			{ name: 'It has pages: write and id-token: write, and no wider rights', test: (r, git, ctx) => { const d = load(r, git, ctx, '.github/workflows/pages.yml').d; return hasPerm(d, 'pages', 'write') && hasPerm(d, 'id-token', 'write') && noWriteAll(d); }, hint: 'Step 5: permissions: contents: read, pages: write, id-token: write.' },
			{ name: 'It uses configure-pages, upload-pages-artifact and deploy-pages', test: (r, git, ctx) => { const u = usesOf(load(r, git, ctx, '.github/workflows/pages.yml').d); return ['actions/configure-pages@', 'actions/upload-pages-artifact@', 'actions/deploy-pages@'].every((n) => u.some((x) => x.startsWith(n))); }, hint: 'Step 5: the three steps are configure-pages, upload-pages-artifact and deploy-pages.' },
			{ name: 'The folder it uploads contains index.html', test: (r, git, ctx) => { const s = allSteps(load(r, git, ctx, '.github/workflows/pages.yml').d).find((x) => String(x.uses || '').startsWith('actions/upload-pages-artifact@')); const p = String(s?.with?.path || '').replace(/^\.\//, '').replace(/\/+$/, ''); return p !== '' && r.tracked(git, `${p}/index.html`); }, hint: 'Step 5: under upload-pages-artifact set with: path: site, the folder that holds index.html.' }
		],
		fixtures: {
			good: [
				SITE,
				put('site-lab', 'site/index.html', INDEX), put('site-lab', 'site/about.html', ABOUT), put('site-lab', 'site/404.html', NOT_FOUND),
				'cd site-lab && touch site/.nojekyll',
				put('site-lab', '.github/workflows/pages.yml', PAGES),
				commit('site-lab', 'Add an about page, a 404 page and the Pages workflow')
			],
			bad: [
				SITE,
				put('site-lab', 'site/index.html', INDEX.replace('href="style.css"', 'href="/style.css"')),
				put('site-lab', '.github/workflows/pages.yml', PAGES.replace('  pages: write\n  id-token: write\n', '')),
				commit('site-lab', 'Add the Pages workflow')
			]
		}
	}
};

const without = (text, part) => text.replace(part, '');

export const browser = {
	[SLUG + '14-1-security-features']: [
		{
			after: 'so the team reviews one pull request, not twenty.',
			k: 'input',
			title: 'Check: a Dependabot file with grouping',
			prompt: 'Write .github/dependabot.yml that checks GitHub Actions and npm packages in the root folder every week, and puts the minor and patch updates of npm into one group.',
			validator: 'dependabot',
			args: {},
			placeholder: 'version: 2\nupdates:\n  - package-ecosystem: github-actions\n    ...',
			sample: DEPENDABOT,
			wrong: DEPENDABOT.replace('version: 2', 'version: 1')
		},
		{
			after: 'Without it, people either stay silent or post the problem in a public issue.',
			k: 'input',
			title: 'Check: a security policy',
			prompt: 'Write a SECURITY.md with a title and four sections: Supported versions, Reporting a vulnerability, What to expect and Disclosure.',
			validator: 'markdownSections',
			args: ['Supported versions', 'Reporting a vulnerability', 'What to expect', 'Disclosure'],
			placeholder: '# Security policy\n\n## Supported versions\n...',
			sample: SECURITY_MD,
			wrong: without(SECURITY_MD, '## Disclosure\n\nWe ask you to keep the details private until a fix is released.\n')
		},
		{
			after: 'A signature proves who made a commit, not that its code is safe.',
			k: 'input',
			title: 'Check: a signed tag',
			prompt: 'Type the command that creates a signed tag v1.0.0 on the current commit with the message "Release 1.0.0".',
			validator: 'gitCommand',
			args: { sub: 'tag', has: ['-s', 'v1.0.0'] },
			placeholder: 'git tag ...',
			sample: 'git tag -s v1.0.0 -m "Release 1.0.0"',
			wrong: 'git tag v1.0.0 -m "Release 1.0.0"'
		}
	],
	[SLUG + '14-2-copilot-and-github-models']: [
		{
			after: 'The person who commits it owns it.',
			k: 'input',
			title: 'Check: an AI assistant policy',
			prompt: 'Write a short policy in Markdown with a title and three sections: What AI may help with, Never paste, and Review.',
			validator: 'markdownSections',
			args: ['What AI may help with', 'Never paste', 'Review'],
			placeholder: '# AI assistant policy\n\n## What AI may help with\n...',
			sample: AI_POLICY,
			wrong: without(AI_POLICY, '## Review\n\nAI-written code goes through the same pull request review as any other code. The author can explain every line.\n')
		}
	],
	[SLUG + '14-4-packages-and-gists']: [
		{
			after: 'Pass it through `env:`, never inside the script text.',
			k: 'input',
			title: 'Check: a workflow that publishes an image',
			prompt: 'Write a workflow that runs when a tag starting with v is pushed. The token may only read contents and write packages. One job on ubuntu-latest checks out the code, logs in to ghcr.io with the automatic token (passed through env) and pushes an image.',
			validator: 'workflow',
			args: {},
			placeholder: 'name: Publish image\non:\n  push:\n    tags: ["v*"]\npermissions:\n  ...',
			sample: PUBLISH,
			wrong: without(PUBLISH, '    runs-on: ubuntu-latest\n')
		}
	],
	[SLUG + '14-5-github-pages']: [
		{
			after: "The version numbers in the files of this lesson are examples; check each action's page for the current one.",
			k: 'input',
			title: 'Check: a Pages workflow',
			prompt: 'Write a workflow that publishes the folder site/ with GitHub Pages on every push to main. It needs the three Pages actions and the permissions pages: write and id-token: write.',
			validator: 'workflow',
			args: {},
			placeholder: 'name: Pages\non:\n  push:\n    branches: [main]\npermissions:\n  ...',
			sample: PAGES,
			wrong: without(PAGES, '    runs-on: ubuntu-latest\n')
		}
	],
	[SLUG + '14-6-marketplace-sponsors-and-education']: [
		{
			after: 'Anyone can publish, and an app or action you add',
			k: 'input',
			title: 'Check: a tool review note',
			prompt: 'Write a review note in Markdown with a title and four sections: What it does, Who publishes it, What it can reach, and Decision.',
			validator: 'markdownSections',
			args: ['What it does', 'Who publishes it', 'What it can reach', 'Decision'],
			placeholder: '# Tool review: ...\n\n## What it does\n...',
			sample: TOOL_REVIEW,
			wrong: without(TOOL_REVIEW, '## Decision\n\nApproved. Decided by the platform lead.\n')
		}
	]
};
