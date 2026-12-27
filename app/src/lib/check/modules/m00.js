// Checks for Module 0. Format: see ../README.md.
// Lessons 0.1 and 0.2 have no terminal work and no typed answer, so they have no check.
// local-only value (never the learner's global config); empty when unset
const localEmail = (git) => { try { return git(['config', '--local', '--get', 'user.email']).trim(); } catch { return ''; } };

export const local = {
	'0.3': {
		title: 'Lesson 0.3 · Installing and configuring Git',
		dir: 'terminal-play/config-demo',
		checks: [
			{ name: 'config-demo is a Git repository', test: (r, git) => r.isRepo(git), hint: 'Step 5: from inside terminal-play, run git init config-demo.' },
			{ name: 'terminal-play/hello.txt exists', test: (r, git, ctx) => ctx.exists('../hello.txt'), hint: 'Step 1: make terminal-play and write hello.txt inside it.' },
			{ name: 'config-demo has its own user.email', test: (r, git) => localEmail(git) !== '', hint: 'Step 6: inside config-demo, run git config --local user.email "ada@example.com".' },
			{ name: 'The email is stored in .git/config', test: (r, git, ctx) => /\[user\][^[]*email\s*=/.test(ctx.readFile('.git/config')), hint: 'Step 7: cat .git/config should show a [user] section with email = ...' },
			{ name: 'Git uses the local email here', test: (r, git) => r.config(git, 'user.email') === localEmail(git), hint: 'A local value beats a global one; run git config user.email inside config-demo.' }
		],
		fixtures: {
			good: [
				'mkdir terminal-play && cd terminal-play && echo hello > hello.txt && git init -q config-demo',
				'cd terminal-play/config-demo && git config --local user.email "ada@example.com"'
			],
			bad: [
				'mkdir terminal-play && cd terminal-play && git init -q config-demo'
			]
		}
	},
	'0.4': {
		title: 'Lesson 0.4 · Meet the case: your repo and the practice repo',
		dir: 'hello',
		checks: [
			{ name: 'hello is a Git repository', test: (r, git) => r.isRepo(git), hint: 'Step 4: inside ~/git-practice, run git init hello.' },
			{ name: 'Git sees hello as a work tree', test: (r, git) => git(['rev-parse', '--is-inside-work-tree']).trim() === 'true', hint: 'Step 5: run git rev-parse --is-inside-work-tree inside hello; it should print true.' },
			{ name: 'The first branch is called main', test: (r, git) => r.currentBranch(git) === 'main', hint: 'Set the default branch in Lesson 0.3 (git config --global init.defaultBranch main), then run git init hello again in a new folder.' }
		],
		fixtures: {
			good: ['git init -q -b main hello'],
			bad: ['git init -q -b master hello']
		}
	}
};

export const browser = {
	'modules/m00-orientation-and-setup/0-3-installing-and-configuring-git': [
		{
			after: '`init.defaultBranch`: the name of the first branch in new repositories.',
			k: 'input',
			title: 'Check: the default branch',
			prompt: 'Type the command that sets the first branch name of every new repository on your computer to main.',
			validator: 'gitCommand',
			args: { sub: 'config', has: ['--global', 'init.defaultBranch', 'main'] },
			placeholder: 'git ...',
			sample: 'git config --global init.defaultBranch main',
			wrong: 'git config init.defaultBranch main'
		},
		{
			after: 'Inside a repository, `git config` with no level writes to the local file.',
			k: 'input',
			title: 'Check: a local email',
			prompt: 'Inside one repository, give only that repository the email ada@example.com.',
			validator: 'gitCommand',
			args: { sub: 'config', has: ['--local', 'user.email', 'ada@example.com'] },
			placeholder: 'git ...',
			sample: 'git config --local user.email "ada@example.com"',
			wrong: 'git config --global user.email "ada@example.com"'
		}
	]
};
