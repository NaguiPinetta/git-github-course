// Checks for Module 6. Format: see ../README.md.
// Everything here reads local files and local Git settings only: never the network, never GitHub.
// GitHub-side work (opening issues, pull requests, labels) cannot be read from here, so the checks look at
// the files and branches the lesson builds on your computer, and at a local bare repository that stands in
// for the original project and for your fork.

const read = (ctx, p) => (ctx.exists(p) ? ctx.readFile(p) : '');
const headings = (md) => [...md.matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)].map((x) => x[1].toLowerCase());
const hasHeading = (md, name) => headings(md).some((h) => h.startsWith(name.toLowerCase()));
// the rows of the first Markdown table: [{ cells: [..] }], without the header and the dash line
const tableRows = (md) => md.split('\n').filter((l) => /^\s*\|/.test(l)).map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())).filter((c) => !/^:?-{3,}:?$/.test(c[0])).slice(1);
// the body text under each "##" heading
const sections = (md) => md.split(/^#{2,6} /m).slice(1).map((s) => ({ title: s.split('\n')[0].trim(), body: s.split('\n').slice(1).join('\n').trim() }));

const FORM = `name: Bug report
description: Something does not work as it should
labels: ["bug"]
body:
  - type: textarea
    id: what-happened
    attributes:
      label: What happened?
      description: What did you do, what did you expect, and what did you see?
    validations:
      required: true
  - type: dropdown
    id: severity
    attributes:
      label: How much does it get in the way?
      options:
        - Annoying, but there is a workaround
        - Blocks my work
`;
const CONFIG = `blank_issues_enabled: true
contact_links:
  - name: Ask a question
    url: https://github.com/example-user/practice-sandbox/discussions
    about: Questions go to Discussions, not issues.
`;
const PR_TEMPLATE = `# Pull request

## What changed

<!-- One or two sentences. -->

## Why

<!-- Link the issue: Fixes #123 -->

## How to test

1.

## Checklist

- [ ] I read the diff on the Files changed tab myself.
- [ ] Tests pass, or I explained why not.
`;
const LABELS = `# Labels

| Name | Colour | Description | When to use |
|---|---|---|---|
| bug | d73a4a | Something is broken | The product does not do what it should |
| enhancement | a2eeef | A new feature or an improvement | Someone asks for something new |
| documentation | 0075ca | Docs are missing or unclear | The fix is in the docs |
| question | d876e3 | A question, not a change request | Someone needs an answer |
| needs-triage | fbca04 | Not yet looked at | Every new issue starts here |
| blocked | b60205 | Waiting on something else | Say what we wait for |
`;
const REPLIES = `# Saved replies

### Needs more information

Thanks for the report. Could you add the steps that make it happen, and what you expected to see?

### Duplicate

Thanks. This looks like the same problem as the issue linked above, so I am closing this one to keep the talk in one place.

### Thanks for the pull request

Thanks for the pull request. I will review it this week. Please link the issue it fixes.
`;
const README_HELP = `# practice-sandbox

My sandbox for the Git and GitHub course.

## Getting help

- Questions and ideas: [Discussions](https://github.com/example-user/practice-sandbox/discussions)
- Bugs and tasks: [Issues](https://github.com/example-user/practice-sandbox/issues)
`;

// a sandbox with a README, pushed to a local bare repository that stands in for GitHub
const sandbox = [
	'git init -q --bare fake-github.git',
	'mkdir practice-sandbox && cd practice-sandbox && git init -q && printf "# practice-sandbox\\n\\nMy sandbox.\\n" > README.md && git add README.md && git commit -qm "Add README"',
	'cd practice-sandbox && git remote add origin ../fake-github.git && git push -q -u origin main'
];
const write = (path, text, tag) => `cd practice-sandbox && mkdir -p "$(dirname ${path})" && cat > ${path} <<'${tag}'\n${text}${tag}`;
const commitPush = (msg) => `cd practice-sandbox && git add -A && git commit -qm "${msg}" && git push -q origin main`;
const forkLab = ['bash "$COURSE/practice/m06-fork.sh"'];
const inClone = (cmd) => `cd fork-lab/my-clone && ${cmd}`;
const withUpstream = [...forkLab, inClone('git remote add upstream ../upstream.git && git fetch -q upstream')];

export const local = {
	'6.1': {
		title: 'Lesson 6.1 · Forking and cloning (a fork with an upstream remote)',
		dir: 'fork-lab/my-clone',
		checks: [
			{ name: 'origin is your fork (fork.git)', test: (r, git) => /\/fork\.git$/.test(r.remoteUrl(git, 'origin')), hint: 'Run bash ~/git-github-course/practice/m06-fork.sh and work in fork-lab/my-clone: its origin is the fork.' },
			{ name: 'A remote called upstream points at the original (upstream.git)', test: (r, git) => /upstream\.git$/.test(r.remoteUrl(git, 'upstream')), hint: 'Step 2: git remote add upstream ../upstream.git (run it inside my-clone).' },
			{ name: 'upstream/main has been fetched', test: (r, git) => !!r.resolve(git, 'upstream/main'), hint: 'Step 3: git fetch upstream.' },
			{ name: 'main contains everything in upstream/main', test: (r, git) => r.isAncestor(git, 'upstream/main', 'main'), hint: 'Step 5: on main, run git merge upstream/main (or git rebase upstream/main).' },
			{ name: 'main follows origin/main', test: (r, git) => r.upstream(git, 'main') === 'origin/main', hint: 'main should track origin/main, as it does after a clone. Run git branch -vv.' },
			{ name: 'Your fork is level with main', test: (r, git) => { const [a, b] = r.aheadBehind(git, 'main', 'origin/main'); return a === 0 && b === 0; }, hint: 'Step 5: git push origin main sends the synced main to your fork.' }
		],
		fixtures: {
			good: [
				...withUpstream,
				'bash "$COURSE/practice/m06-upstream-moves.sh"',
				inClone('git fetch -q upstream && git switch -q main && git merge -q --ff-only upstream/main && git push -q origin main')
			],
			bad: [
				...forkLab,
				'bash "$COURSE/practice/m06-upstream-moves.sh"'
			]
		}
	},

	'6.2': {
		title: 'Lesson 6.2 · Issues (an issue form and the chooser settings)',
		dir: 'practice-sandbox',
		checks: [
			{ name: 'bug-report.yml is committed in .github/ISSUE_TEMPLATE', test: (r, git) => r.tracked(git, '.github/ISSUE_TEMPLATE/bug-report.yml') && !!r.fileAt(git, 'HEAD', '.github/ISSUE_TEMPLATE/bug-report.yml'), hint: 'Steps 2 and 3: save the form as .github/ISSUE_TEMPLATE/bug-report.yml, then git add and git commit.' },
			{ name: 'The form is a valid issue form', test: (r, git, ctx) => ctx.text.issueForm(r.fileAt(git, 'HEAD', '.github/ISSUE_TEMPLATE/bug-report.yml')).ok, hint: 'It needs top-level name, description and body, and every field needs a type and a label. Paste it into the Check it card of this lesson to see the exact message.' },
			{ name: 'At least one field is required', test: (r, git, ctx) => { const d = ctx.text.yaml(r.fileAt(git, 'HEAD', '.github/ISSUE_TEMPLATE/bug-report.yml')).data; return !!d && Array.isArray(d.body) && d.body.some((f) => f && f.validations && f.validations.required === true); }, hint: 'Add "validations:" with "required: true" under the "What happened?" field.' },
			{ name: 'config.yml is committed and is valid YAML', test: (r, git, ctx) => r.tracked(git, '.github/ISSUE_TEMPLATE/config.yml') && ctx.text.yaml(r.fileAt(git, 'HEAD', '.github/ISSUE_TEMPLATE/config.yml')).ok, hint: 'Step 2: save config.yml next to the form (same folder) and check the indentation: spaces only, no tabs.' },
			{ name: 'config.yml sets blank_issues_enabled', test: (r, git, ctx) => typeof (ctx.text.yaml(r.fileAt(git, 'HEAD', '.github/ISSUE_TEMPLATE/config.yml')).data || {}).blank_issues_enabled === 'boolean', hint: 'Add the line "blank_issues_enabled: true" (or false) at the top of config.yml.' },
			{ name: 'The commit is pushed (origin/main has it)', test: (r, git) => !!r.resolve(git, 'origin/main') && r.isAncestor(git, 'HEAD', 'origin/main'), hint: 'Step 3: git push. GitHub only shows the form after the files are on the default branch.' }
		],
		fixtures: {
			good: [
				...sandbox,
				write('.github/ISSUE_TEMPLATE/bug-report.yml', FORM, 'EOF'),
				write('.github/ISSUE_TEMPLATE/config.yml', CONFIG, 'EOF'),
				commitPush('Add bug report form and issue chooser settings')
			],
			bad: [
				...sandbox,
				write('.github/ISSUE_TEMPLATE/bug-report.yml', 'name: Bug report\nbody:\n  - type: textarea\n    attributes:\n      label: What happened?\n', 'EOF'),
				'cd practice-sandbox && git add -A && git commit -qm "Add bug form"'
			]
		}
	},

	'6.3': {
		title: 'Lesson 6.3 · Labels (your label set, written down)',
		dir: 'practice-sandbox',
		checks: [
			{ name: '.github/labels.md is committed', test: (r, git) => r.tracked(git, '.github/labels.md') && !!r.fileAt(git, 'HEAD', '.github/labels.md'), hint: 'Step 4: cp the kit\'s labels.md to .github/labels.md, then git add and git commit.' },
			{ name: 'It lists at least six labels', test: (r, git) => tableRows(r.fileAt(git, 'HEAD', '.github/labels.md')).length >= 6, hint: 'Keep at least six rows in the table: one row per label, with a header and a dash line above.' },
			{ name: 'Every colour is six hex digits without #', test: (r, git) => { const rows = tableRows(r.fileAt(git, 'HEAD', '.github/labels.md')); return rows.length > 0 && rows.every((c) => /^[0-9a-fA-F]{6}$/.test(c[1] || '')); }, hint: 'Write colours as d73a4a, not #d73a4a and not red.' },
			{ name: 'Every label has a short description', test: (r, git) => { const rows = tableRows(r.fileAt(git, 'HEAD', '.github/labels.md')); return rows.length > 0 && rows.every((c) => (c[2] || '').length > 0 && c[2].length <= 100); }, hint: 'Each description is one line, 1 to 100 characters (GitHub\'s limit).' },
			{ name: 'Label names are unique', test: (r, git) => { const n = tableRows(r.fileAt(git, 'HEAD', '.github/labels.md')).map((c) => (c[0] || '').toLowerCase()); return n.length > 0 && new Set(n).size === n.length && n.every(Boolean); }, hint: 'Two rows with the same name would be one label on GitHub. Remove the duplicate.' },
			{ name: 'It includes bug and needs-triage', test: (r, git) => { const n = tableRows(r.fileAt(git, 'HEAD', '.github/labels.md')).map((c) => (c[0] || '').toLowerCase()); return n.includes('bug') && n.includes('needs-triage'); }, hint: 'The issue forms in this module add "bug" and "needs-triage", so both labels must exist.' }
		],
		fixtures: {
			good: [...sandbox, write('.github/labels.md', LABELS, 'EOF'), 'cd practice-sandbox && git add .github/labels.md && git commit -qm "Document our label set"'],
			bad: [
				...sandbox,
				write('.github/labels.md', '# Labels\n\n| Name | Colour | Description | When to use |\n|---|---|---|---|\n| bug | #ff0000 | | always |\n| bug | red | Broken | x |\n', 'EOF'),
				'cd practice-sandbox && git add .github/labels.md && git commit -qm "Labels"'
			]
		}
	},

	'6.4': {
		title: 'Lesson 6.4 · Pull requests (a pull request template on a pushed branch)',
		dir: 'practice-sandbox',
		checks: [
			{ name: 'The branch add-pr-template exists', test: (r, git) => r.branchExists(git, 'add-pr-template'), hint: 'Step 1: git switch -c add-pr-template. (If you already cleaned up after merging, this check is for the moment before the cleanup.)' },
			{ name: 'The template is on that branch', test: (r, git) => !!r.fileAt(git, 'add-pr-template', '.github/pull_request_template.md'), hint: 'Step 2: copy the template to .github/pull_request_template.md, git add it and commit it on the branch.' },
			{ name: 'The template has the four sections', test: (r, git, ctx) => ctx.text.markdownSections(r.fileAt(git, 'add-pr-template', '.github/pull_request_template.md'), ['What changed', 'Why', 'How to test', 'Checklist']).ok, hint: 'Keep a title line and the headings "What changed", "Why", "How to test" and "Checklist" from the kit template.' },
			{ name: 'The template has a checklist item', test: (r, git) => /^\s*- \[ \] \S/m.test(r.fileAt(git, 'add-pr-template', '.github/pull_request_template.md')), hint: 'Under "Checklist" write items that start with "- [ ] ".' },
			{ name: 'The branch follows origin/add-pr-template', test: (r, git) => r.upstream(git, 'add-pr-template') === 'origin/add-pr-template', hint: 'Step 3: git push -u origin add-pr-template (the -u links the branch to the one on GitHub).' },
			{ name: 'GitHub has the latest commit of the branch', test: (r, git) => { const [a, b] = r.aheadBehind(git, 'add-pr-template', 'origin/add-pr-template'); return !!r.resolve(git, 'origin/add-pr-template') && a === 0 && b === 0; }, hint: 'Run git status -sb. If it says ahead, run git push.' }
		],
		fixtures: {
			good: [
				...sandbox,
				'cd practice-sandbox && git switch -q -c add-pr-template',
				write('.github/pull_request_template.md', PR_TEMPLATE, 'EOF'),
				'cd practice-sandbox && git add .github/pull_request_template.md && git commit -qm "Add pull request template" && git push -q -u origin add-pr-template'
			],
			bad: [
				...sandbox,
				write('.github/pull_request_template.md', 'Please review.\n', 'EOF'),
				'cd practice-sandbox && git add -A && git commit -qm "Add template" && git push -q origin main'
			]
		}
	},

	'6.5': {
		title: 'Lesson 6.5 · Pull requests from a fork (a branch from upstream/main, pushed to your fork)',
		dir: 'fork-lab/my-clone',
		checks: [
			{ name: 'origin (your fork) and upstream (the original) are different remotes', test: (r, git) => /fork\.git$/.test(r.remoteUrl(git, 'origin')) && /upstream\.git$/.test(r.remoteUrl(git, 'upstream')), hint: 'Lesson 6.1: git remote add upstream ../upstream.git inside my-clone. origin must stay your fork.' },
			{ name: 'The branch add-vegetarian-note exists', test: (r, git) => r.branchExists(git, 'add-vegetarian-note'), hint: 'Step 3: git switch -c add-vegetarian-note upstream/main.' },
			{ name: 'It starts from the latest upstream/main', test: (r, git) => r.isAncestor(git, 'upstream/main', 'add-vegetarian-note'), hint: 'Fetch first (git fetch upstream), then make the branch from upstream/main, not from your old main.' },
			{ name: 'It has at least one commit of your own', test: (r, git) => r.aheadBehind(git, 'add-vegetarian-note', 'upstream/main')[0] >= 1, hint: 'Step 4: edit README.md, then git add and git commit.' },
			{ name: 'It follows your fork (origin), not the original', test: (r, git) => r.upstream(git, 'add-vegetarian-note') === 'origin/add-vegetarian-note', hint: 'Step 5: git push -u origin add-vegetarian-note. The -u replaces the link to upstream/main.' },
			{ name: 'Your fork has the latest commit of the branch', test: (r, git) => { const [a, b] = r.aheadBehind(git, 'add-vegetarian-note', 'origin/add-vegetarian-note'); return !!r.resolve(git, 'origin/add-vegetarian-note') && a === 0 && b === 0; }, hint: 'git status -sb should show no "ahead". If it does, run git push.' },
			{ name: 'Nothing was pushed to the original project', test: (r, git) => !/add-vegetarian-note/.test(git(['ls-remote', '--heads', 'upstream'])), hint: 'Outsiders never push to upstream. Only the maintainer\'s own repository changes it, through the merged pull request.' }
		],
		fixtures: {
			good: [
				...withUpstream,
				'bash "$COURSE/practice/m06-upstream-moves.sh"',
				inClone('git fetch -q upstream && git switch -q -c add-vegetarian-note upstream/main && printf "\\nVegetarian dishes are marked (V).\\n" >> README.md && git add README.md && git commit -qm "Explain the (V) mark in the README" && git push -q -u origin add-vegetarian-note')
			],
			bad: [
				...withUpstream,
				'bash "$COURSE/practice/m06-upstream-moves.sh"',
				inClone('git fetch -q upstream && git switch -q -c add-vegetarian-note main&& printf "\\nVegetarian dishes are marked (V).\\n" >> README.md && git add README.md && git commit -qm "Explain the (V) mark in the README"')
			]
		}
	},

	'6.6': {
		title: 'Lesson 6.6 · Comments, mentions, reactions and saved replies (your reply drafts)',
		dir: 'practice-sandbox',
		checks: [
			{ name: 'saved-replies.md is committed', test: (r, git) => r.tracked(git, 'saved-replies.md') && !!r.fileAt(git, 'HEAD', 'saved-replies.md'), hint: 'Step 1: write saved-replies.md in practice-sandbox, then git add and git commit.' },
			{ name: 'It starts with a title', test: (r, git) => /^# \S/m.test(r.fileAt(git, 'HEAD', 'saved-replies.md')), hint: 'The first line is "# Saved replies".' },
			{ name: 'It has "Needs more information", "Duplicate" and "Thanks" replies', test: (r, git) => { const md = r.fileAt(git, 'HEAD', 'saved-replies.md'); return ['Needs more information', 'Duplicate', 'Thanks'].every((n) => hasHeading(md, n)); }, hint: 'Use one heading per reply (## or ###), with these three titles (you may add more).' },
			{ name: 'Every reply has text under its title', test: (r, git) => { const s = sections(r.fileAt(git, 'HEAD', 'saved-replies.md')); return s.length >= 3 && s.every((x) => x.body.length >= 20); }, hint: 'Write at least a sentence under each heading. An empty saved reply helps nobody.' },
			{ name: 'No reply is a wall of text', test: (r, git) => { const s = sections(r.fileAt(git, 'HEAD', 'saved-replies.md')); return s.length > 0 && s.every((x) => x.body.length <= 600); }, hint: 'Keep each reply under about 600 characters; long replies are better as a link to a guide.' }
		],
		fixtures: {
			good: [...sandbox, write('saved-replies.md', REPLIES, 'EOF'), 'cd practice-sandbox && git add saved-replies.md && git commit -qm "Draft saved replies"'],
			bad: [...sandbox, write('saved-replies.md', '# Saved replies\n\n## Duplicate\n\n## Thanks\n\nok\n', 'EOF'), 'cd practice-sandbox && git add saved-replies.md && git commit -qm "Replies"']
		}
	},

	'6.7': {
		title: 'Lesson 6.7 · GitHub Discussions (a "Getting help" section in the README)',
		dir: 'practice-sandbox',
		checks: [
			{ name: 'README.md has a "Getting help" section', test: (r, git) => hasHeading(r.fileAt(git, 'HEAD', 'README.md'), 'Getting help'), hint: 'Step 4: add "## Getting help" to README.md and commit it.' },
			{ name: 'It links to Discussions', test: (r, git) => /\]\(https:\/\/github\.com\/[^/\s)]+\/practice-sandbox\/discussions\)/.test(r.fileAt(git, 'HEAD', 'README.md')), hint: 'Add a link like [Discussions](https://github.com/<your-username>/practice-sandbox/discussions).' },
			{ name: 'It links to Issues', test: (r, git) => /\]\(https:\/\/github\.com\/[^/\s)]+\/practice-sandbox\/issues\)/.test(r.fileAt(git, 'HEAD', 'README.md')), hint: 'Add a link like [Issues](https://github.com/<your-username>/practice-sandbox/issues).' },
			{ name: 'You replaced <your-username> with your user name', test: (r, git) => { const t = r.fileAt(git, 'HEAD', 'README.md'); return /practice-sandbox\/discussions/.test(t) && !/<your-username>/.test(t); }, hint: 'Open README.md and put your GitHub user name in both links, then commit again.' },
			{ name: 'The change is committed', test: (r, git) => r.clean(git), hint: 'git status should show nothing: git add README.md and git commit.' },
			{ name: 'The change is pushed (origin/main has it)', test: (r, git) => !!r.resolve(git, 'origin/main') && r.isAncestor(git, 'HEAD', 'origin/main'), hint: 'Step 5: git push.' }
		],
		fixtures: {
			good: [...sandbox, write('README.md', README_HELP, 'EOF'), commitPush('Add Getting help section')],
			bad: [...sandbox, 'cd practice-sandbox && printf "\\n## Getting help\\n\\nAsk Sam.\\n" >> README.md && git add README.md && git commit -qm "Help"']
		}
	}
};


const M = 'modules/m06-collaborating-on-github/';

export const browser = {
	[M + '6-1-forking-and-cloning']: [
		{ after: 'Add the original once with `git remote add upstream <address>`.', k: 'input', title: 'Check: add the original as upstream',
		  prompt: 'Type the command that adds the original repository at https://github.com/example-org/menu-site.git as a remote called upstream.',
		  validator: 'gitCommand', args: { sub: 'remote', has: ['add', 'upstream'] },
		  placeholder: 'git remote add ...', sample: 'git remote add upstream https://github.com/example-org/menu-site.git', wrong: 'git remote add origin https://github.com/example-org/menu-site.git' },
		{ after: 'Which to use? The GitHub control is quicker for a fork you only read from.', k: 'input', title: 'Check: fetch the original',
		  prompt: 'Type the command that brings the original project\'s new commits to your computer as upstream/main, without changing your branches.',
		  validator: 'gitCommand', args: { sub: 'fetch', has: ['upstream'] },
		  placeholder: 'git fetch ...', sample: 'git fetch upstream', wrong: 'git fetch origin' }
	],
	[M + '6-2-issues']: [
		{ after: 'In YAML, indentation is part of the meaning, and it must be spaces, never tabs.', k: 'input', title: 'Check: your issue form',
		  prompt: 'Write an issue form for feature requests: a name, a description, and a body with one required text area labelled "What would you like?".',
		  validator: 'issueForm', args: {},
		  placeholder: 'name: Feature request\ndescription: ...\nbody:\n  - type: textarea ...', sample: 'name: Feature request\ndescription: Suggest an improvement\nlabels: ["enhancement"]\nbody:\n  - type: textarea\n    id: wish\n    attributes:\n      label: What would you like?\n    validations:\n      required: true\n', wrong: 'name: Feature request\nbody:\n  - type: markdown\n    attributes:\n      value: Hello\n' },
		{ after: '`blank_issues_enabled: false` removes the "open a blank issue" choice', k: 'input', title: 'Check: your chooser settings',
		  prompt: 'Write config.yml: no blank issues, and one contact link named "Ask a question" with a url and an about line.',
		  validator: 'yaml', args: {},
		  placeholder: 'blank_issues_enabled: false\ncontact_links:\n  - name: ...', sample: 'blank_issues_enabled: false\ncontact_links:\n  - name: Ask a question\n    url: https://example.com/help\n    about: Questions go here.\n', wrong: 'blank_issues_enabled: false\ncontact_links:\n\t- name: Ask a question\n' }
	],
	[M + '6-4-pull-requests']: [
		{ after: 'sends the branch to GitHub and links the two', k: 'input', title: 'Check: push your branch',
		  prompt: 'Type the command that pushes your branch add-pr-template to origin and links the two.',
		  validator: 'gitCommand', args: { sub: 'push', has: ['-u', 'origin', 'add-pr-template'] },
		  placeholder: 'git push ...', sample: 'git push -u origin add-pr-template', wrong: 'git push origin add-pr-template' },
		{ after: 'Keep it short: a template with twenty boxes is ticked without reading.', k: 'input', title: 'Check: your pull request template',
		  prompt: 'Write a pull request template: a title, and sections called What changed, Why, How to test and Checklist.',
		  validator: 'markdownSections', args: ['What changed', 'Why', 'How to test', 'Checklist'],
		  placeholder: '# Pull request\n\n## What changed\n...', sample: PR_TEMPLATE, wrong: 'Please review.\n' }
	],
	[M + '6-5-pull-requests-from-a-fork-and-collaborators']: [
		{ after: '`git switch -c <name> upstream/main`', k: 'input', title: 'Check: branch from the original',
		  prompt: 'Type the command that creates the branch add-vegetarian-note starting at the original project\'s latest main.',
		  validator: 'gitCommand', args: { sub: 'switch', has: ['-c', 'upstream/main'] },
		  placeholder: 'git switch ...', sample: 'git switch -c add-vegetarian-note upstream/main', wrong: 'git switch -c add-vegetarian-note' },
		{ after: '**Push to your fork:**', k: 'input', title: 'Check: push to your fork',
		  prompt: 'Type the command that pushes add-vegetarian-note to your fork (origin) and links the branch to it.',
		  validator: 'gitCommand', args: { sub: 'push', has: ['-u', 'origin', 'add-vegetarian-note'], not: ['upstream'] },
		  placeholder: 'git push ...', sample: 'git push -u origin add-vegetarian-note', wrong: 'git push -u upstream add-vegetarian-note' }
	],
	[M + '6-6-comments-mentions-reactions-and-saved-replies']: [
		{ after: 'They are for the polite routine answers, not for replacing thinking', k: 'input', title: 'Check: your saved replies',
		  prompt: 'Write your saved-replies file: a title, then replies called Needs more information, Duplicate and Thanks for the pull request, each with a sentence or two.',
		  validator: 'markdownSections', args: ['Needs more information', 'Duplicate', 'Thanks'],
		  placeholder: '# Saved replies\n\n## Needs more information\n...', sample: REPLIES, wrong: '## Duplicate\n\nSame as before.\n' }
	],
	[M + '6-7-github-discussions']: [
		{ after: 'where to go in three places', k: 'input', title: 'Check: a Getting help section',
		  prompt: 'Write a README with a title and a "Getting help" section that links to Discussions and Issues.',
		  validator: 'markdownSections', args: ['Getting help'],
		  placeholder: '# practice-sandbox\n\n## Getting help\n...', sample: README_HELP, wrong: 'Ask Sam.\n' }
	]
};
