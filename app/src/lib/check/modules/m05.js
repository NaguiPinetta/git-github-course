// Checks for Module 5. Format: see ../README.md.
// Everything here reads local files and local Git settings only: never the network, never GitHub.

const SANDBOX_URL = /^(https:\/\/github\.com\/[A-Za-z0-9][A-Za-z0-9-]*\/practice-sandbox(\.git)?|git@github\.com:[A-Za-z0-9][A-Za-z0-9-]*\/practice-sandbox(\.git)?)$/;
const README_SECTIONS = ['What this is', 'Why it exists', 'Install and run', 'Contributing', 'Who to ask', 'License'];
const headings = (md) => [...md.matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)].map((x) => x[1].toLowerCase());
const hasHeading = (md, name) => headings(md).some((h) => h.startsWith(name.toLowerCase()));
const read = (ctx, p) => (ctx.exists(p) ? ctx.readFile(p) : '');

const SAMPLE_README = `# Riverside menu site

A small website that shows the weekly menu to customers and staff.

## What this is

The site publishes the menu from a spreadsheet export.

## Why it exists

Staff were printing the menu by hand each week.

## Install and run

\`\`\`bash
git clone https://github.com/example-org/menu-site.git
cd menu-site
npm install
npm start
\`\`\`

## Contributing

Branch from main, open a pull request, and ask Sam to review.

## Who to ask

Sam Example, in the team chat.

## License

Internal use only.
`;

export const local = {
	'5.1': {
		title: 'Lesson 5.1 · Your GitHub account (demo key and commit email)',
		dir: 'ssh-demo',
		checks: [
			{ name: 'ssh-demo is a Git repository', test: (r, git) => r.isRepo(git), hint: 'Step 2: make ~/git-practice/ssh-demo and run git init inside it.' },
			{ name: 'The demo key pair exists', test: (r, git, ctx) => ctx.exists('id_ed25519_demo') && ctx.exists('id_ed25519_demo.pub'), hint: 'Step 2: run ssh-keygen -t ed25519 -C "..." -f id_ed25519_demo -N "" inside ssh-demo.' },
			{ name: 'The public key is an ed25519 key', test: (r, git, ctx) => /^ssh-ed25519 AAAA/.test(read(ctx, 'id_ed25519_demo.pub')), hint: 'The .pub file should start with "ssh-ed25519 AAAA". Make the key again with -t ed25519.' },
			{ name: 'The private key is ignored and not committed', test: (r, git) => r.ignored(git, 'id_ed25519_demo') && !r.tracked(git, 'id_ed25519_demo'), hint: 'Step 4: echo "id_ed25519_demo" > .gitignore, and never git add the private key.' },
			{ name: 'The public key is committed', test: (r, git) => r.tracked(git, 'id_ed25519_demo.pub') && r.hasCommits(git), hint: 'Step 5: git add .gitignore id_ed25519_demo.pub, then git commit.' },
			{ name: 'The repository uses a noreply email', test: (r, git) => /@users\.noreply\.github\.com$/.test(r.config(git, 'user.email')), hint: 'Step 5: git config user.email "12345678+example-user@users.noreply.github.com" (run it inside ssh-demo, before the commit).' }
		],
		fixtures: {
			good: [
				'mkdir ssh-demo && cd ssh-demo && git init -q',
				'cd ssh-demo && ssh-keygen -q -t ed25519 -C "practice key, not for real use" -f id_ed25519_demo -N ""',
				'cd ssh-demo && echo id_ed25519_demo > .gitignore',
				'cd ssh-demo && git config user.email "12345678+example-user@users.noreply.github.com" && git add .gitignore id_ed25519_demo.pub && git commit -qm "Add demo public key"'
			],
			bad: [
				'mkdir ssh-demo && cd ssh-demo && git init -q',
				'cd ssh-demo && ssh-keygen -q -t ed25519 -C "practice key, not for real use" -f id_ed25519_demo -N ""',
				'cd ssh-demo && git add -A && git commit -qm "Add keys"'
			]
		}
	},

	'5.3': {
		title: 'Lesson 5.3 · Markdown on GitHub (the cheat sheet)',
		dir: 'markdown-lab',
		checks: [
			{ name: 'cheatsheet.md is committed', test: (r, git) => r.tracked(git, 'cheatsheet.md') && r.hasCommits(git), hint: 'Step 3: git add cheatsheet.md, then git commit -m "Add Markdown cheat sheet".' },
			{ name: 'It starts with a title', test: (r, git) => /^# \S/m.test(r.fileAt(git, 'HEAD', 'cheatsheet.md')), hint: 'Step 2: the first line is "# Markdown cheat sheet".' },
			{ name: 'It has a task list', test: (r, git) => /^\s*- \[[ x]\] \S/m.test(r.fileAt(git, 'HEAD', 'cheatsheet.md')), hint: 'Add lines like "- [ ] Preview it on GitHub" under a Tasks heading.' },
			{ name: 'It has a code block with a language', test: (r, git) => /^```[A-Za-z]+\s*$/m.test(r.fileAt(git, 'HEAD', 'cheatsheet.md')), hint: 'Open the block with three backticks and a language name, for example ```bash.' },
			{ name: 'It has a table', test: (r, git) => /^\|.+\|\s*\n\|\s*:?-{3,}/m.test(r.fileAt(git, 'HEAD', 'cheatsheet.md')), hint: 'A table needs a header row and a line of dashes under it, for example |---|---|.' },
			{ name: 'It has an alert and a link', test: (r, git) => { const t = r.fileAt(git, 'HEAD', 'cheatsheet.md'); return /^> \[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/m.test(t) && /\[[^\]]+\]\(https?:\/\/[^)]+\)/.test(t); }, hint: 'Add a line "> [!NOTE]" followed by "> text", and a link like [the Git docs](https://git-scm.com/doc).' }
		],
		fixtures: {
			good: [
				'mkdir markdown-lab && cd markdown-lab && git init -q',
				`cd markdown-lab && cat > cheatsheet.md <<'EOF'
# Markdown cheat sheet

A **short** page. See [the Git docs](https://git-scm.com/doc).

- First item
- Second item

### Tasks

- [x] Create the file
- [ ] Preview it on GitHub

\`\`\`bash
git status --short
\`\`\`

| Command | What it does |
|---|---|
| \`git add\` | Stages a change |

> [!NOTE]
> Alerts are a GitHub feature.
EOF`,
				'cd markdown-lab && git add cheatsheet.md && git commit -qm "Add Markdown cheat sheet"'
			],
			bad: [
				'mkdir markdown-lab && cd markdown-lab && git init -q',
				'cd markdown-lab && printf "Markdown cheat sheet\\n\\nJust text.\\n" > cheatsheet.md && git add cheatsheet.md && git commit -qm "Add Markdown cheat sheet"'
			]
		}
	},

	'5.4': {
		title: 'Lesson 5.4 · Your profile and profile README',
		dir: 'profile-readme',
		checks: [
			{ name: 'README.md is committed', test: (r, git) => r.tracked(git, 'README.md') && r.hasCommits(git), hint: 'Step 3: git add README.md, then git commit -m "Add profile README".' },
			{ name: 'It starts with a title', test: (r, git) => /^# \S/.test(r.fileAt(git, 'HEAD', 'README.md')), hint: 'The first line of README.md should be a heading such as "# Hi, I\'m Sam Example".' },
			{ name: 'It has at least one section', test: (r, git) => /^#{2,3} \S/m.test(r.fileAt(git, 'HEAD', 'README.md')), hint: 'Add a section heading such as "### What I work on".' },
			{ name: 'It has at least one list item', test: (r, git) => /^\s*[-*] \S/m.test(r.fileAt(git, 'HEAD', 'README.md')), hint: 'List what you work on with lines that start with "- ".' },
			{ name: 'Nothing is left uncommitted', test: (r, git) => r.clean(git), hint: 'git status should show nothing: add and commit your last edit.' }
		],
		fixtures: {
			good: [
				'mkdir profile-readme && cd profile-readme && git init -q',
				`cd profile-readme && cat > README.md <<'EOF'
# Hi, I'm Sam Example

I work on the web team.

### What I work on

- The team website
- Documentation

### Find me

- [Team handbook](https://example.com/handbook)
EOF`,
				'cd profile-readme && git add README.md && git commit -qm "Add profile README"'
			],
			bad: [
				'mkdir profile-readme && cd profile-readme && git init -q',
				'cd profile-readme && printf "hello\\n" > README.md'
			]
		}
	},

	'5.5': {
		title: 'Lesson 5.5 · Creating repositories (practice-sandbox connected to GitHub)',
		dir: 'practice-sandbox',
		checks: [
			{ name: 'practice-sandbox has commits', test: (r, git) => r.isRepo(git) && r.hasCommits(git), hint: 'Step 1: run git init in ~/git-practice/practice-sandbox and commit README.md.' },
			{ name: 'The branch is called main', test: (r, git) => r.currentBranch(git) === 'main', hint: 'Run git branch -M main to rename your branch (Lesson 2.3).' },
			{ name: 'origin is a GitHub address for practice-sandbox', test: (r, git) => SANDBOX_URL.test(r.remoteUrl(git, 'origin')), hint: 'Step 3: git remote add origin https://github.com/<your-username>/practice-sandbox.git (or git@github.com:<your-username>/practice-sandbox.git). To fix a wrong address: git remote set-url origin <address>.' },
			{ name: 'main follows origin/main', test: (r, git) => r.config(git, 'branch.main.remote') === 'origin' && r.config(git, 'branch.main.merge') === 'refs/heads/main', hint: 'Step 3: push with git push -u origin main; the -u makes main follow origin/main.' },
			{ name: 'The push went through (origin/main exists here)', test: (r, git) => !!r.resolve(git, 'origin/main'), hint: 'The push did not finish. Read its error message (Lesson 5.5 lists the usual ones), fix it and run git push -u origin main again.' }
		],
		fixtures: {
			good: [
				'git init -q --bare fake-github.git',
				'mkdir practice-sandbox && cd practice-sandbox && git init -q && printf "# practice-sandbox\\n" > README.md && git add README.md && git commit -qm "Add README"',
				// push to a local bare repository first (what git push -u does), then show the GitHub address, as the learner's origin would
				'cd practice-sandbox && git remote add origin ../fake-github.git && git push -q -u origin main && git remote set-url origin https://github.com/example-user/practice-sandbox.git'
			],
			bad: [
				'mkdir practice-sandbox && cd practice-sandbox && git init -q && printf "# practice-sandbox\\n" > README.md && git add README.md && git commit -qm "Add README"',
				'cd practice-sandbox && git remote add origin https://github.com/example-user/some-other-repo.git'
			]
		}
	},

	'5.6': {
		title: 'Lesson 5.6 · The project README',
		dir: 'work-readme',
		checks: [
			{ name: 'README.md is committed', test: (r, git) => r.tracked(git, 'README.md') && r.hasCommits(git), hint: 'Step 3: git add README.md, then git commit -m "Write project README".' },
			{ name: 'It starts with a title', test: (r, git) => /^# \S/.test(r.fileAt(git, 'HEAD', 'README.md')), hint: 'The first line should be "# <your project name>".' },
			...README_SECTIONS.map((s) => ({ name: `It has a "${s}" section`, test: (r, git) => hasHeading(r.fileAt(git, 'HEAD', 'README.md'), s), hint: `Keep or add the heading "## ${s}" (it is in the template).` })),
			{ name: 'It has a code block', test: (r, git) => /^```/m.test(r.fileAt(git, 'HEAD', 'README.md')), hint: 'Put the install and run commands in a code block, between lines of three backticks.' },
			{ name: 'No [FILL IN] markers are left', test: (r, git) => !/FILL IN/.test(r.fileAt(git, 'HEAD', 'README.md')), hint: 'Step 2: run grep -n "FILL IN" README.md and replace each marker with real text; commit again.' }
		],
		fixtures: {
			good: [
				'mkdir work-readme && cd work-readme && git init -q',
				`cd work-readme && cat > README.md <<'EOF'
${SAMPLE_README}EOF`,
				'cd work-readme && git add README.md && git commit -qm "Write project README"'
			],
			bad: [
				'mkdir work-readme && cd work-readme && git init -q',
				'cd work-readme && cp "$COURSE/course/kit/files/README-template.md" README.md && git add README.md && git commit -qm "Copy template"'
			]
		}
	}
};

const SLUG = 'modules/m05-github-essentials/';

export const browser = {
	[SLUG + '5-1-your-github-account']: [
		{
			after: '**The email on your commits.**',
			k: 'input',
			title: 'Check: your commit email',
			prompt: 'Type the command that sets your commit email for every repository on this computer, using the noreply address 12345678+example-user@users.noreply.github.com.',
			validator: 'gitCommand',
			args: { sub: 'config', has: ['--global', 'user.email'] },
			placeholder: 'git config ...',
			sample: 'git config --global user.email "12345678+example-user@users.noreply.github.com"',
			wrong: 'git config user.email "12345678+example-user@users.noreply.github.com"'
		}
	],
	[SLUG + '5-3-markdown-on-github']: [
		{
			after: '**Preview before you post.**',
			k: 'input',
			title: 'Check: a small Markdown page',
			prompt: 'Write a short Markdown page: a title line, then two sections called "Goals" and "Tasks", with a task-list item under Tasks.',
			validator: 'markdownSections',
			args: ['Goals', 'Tasks'],
			placeholder: '# Plan\n\n## Goals\n...',
			sample: '# Plan\n\n## Goals\n\n- Ship the menu page\n\n## Tasks\n\n- [ ] Write the README\n',
			wrong: 'Goals\nTasks'
		}
	],
	[SLUG + '5-4-your-profile-and-profile-readme']: [
		{
			after: '**What to put in it.**',
			k: 'input',
			title: 'Check: a profile README',
			prompt: 'Write the skeleton of a profile README: a title, then sections called "What I work on" and "Find me".',
			validator: 'markdownSections',
			args: ['What I work on', 'Find me'],
			placeholder: "# Hi, I'm ...",
			sample: "# Hi, I'm Sam Example\n\n## What I work on\n\n- The team website\n\n## Find me\n\n- [Team handbook](https://example.com/handbook)\n",
			wrong: '## What I work on\n\n- The team website\n'
		}
	],
	[SLUG + '5-5-creating-repositories-private-and-public']: [
		{
			after: '**Connecting your local repository.**',
			k: 'input',
			title: 'Check: connect to GitHub',
			prompt: 'Type the command that gives the GitHub address https://github.com/example-user/practice-sandbox.git the name origin.',
			validator: 'gitCommand',
			args: { sub: 'remote', has: ['add', 'origin'] },
			placeholder: 'git remote ...',
			sample: 'git remote add origin https://github.com/example-user/practice-sandbox.git',
			wrong: 'git remote add upstream https://github.com/example-user/practice-sandbox.git'
		},
		{
			after: 'records that your local `main` follows `origin/main`',
			k: 'input',
			title: 'Check: the first push',
			prompt: 'Type the command that sends your main branch to origin for the first time and remembers the link.',
			validator: 'gitCommand',
			args: { sub: 'push', has: ['-u', 'origin', 'main'] },
			placeholder: 'git push ...',
			sample: 'git push -u origin main',
			wrong: 'git push origin main'
		}
	],
	[SLUG + '5-6-the-project-readme']: [
		{
			after: '**Keep it alive.**',
			k: 'input',
			title: 'Check: a README skeleton',
			prompt: 'Write a README skeleton with a title and the six headings: What this is, Why it exists, Install and run, Contributing, Who to ask, License.',
			validator: 'markdownSections',
			args: ['What this is', 'Why it exists', 'Install and run', 'Contributing', 'Who to ask', 'License'],
			placeholder: '# Project name\n\n## What this is\n...',
			sample: SAMPLE_README,
			wrong: '# Project name\n\n## What this is\n\nA website.\n'
		}
	]
};
