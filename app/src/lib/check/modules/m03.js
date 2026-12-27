// Checks for Module 3. Format: see ../README.md.
// Every exercise works in ~/git-practice/remotes/me, a clone of the pretend GitHub (remotes/shared.git).

const TEAMMATE = 'bash "$COURSE/practice/m03-teammate-push.sh"';
const me = (cmd) => `cd remotes/me && ${cmd}`;

// fixture building blocks, each one the state a lesson's Try it leaves behind
const BUILD = ['bash "$COURSE/practice/m03-remotes.sh"', 'cd remotes && git clone -q shared.git me'];
const L33 = [
	me('echo "- Retro on Friday at 16:00" >> notes.md && git commit -qam "Add retro time" && git push -q'),
	me('git switch -q -c add-parking && echo "Parking" > parking.md && git add parking.md && git commit -qm "Add parking info" && git push -q -u origin add-parking'),
	TEAMMATE,
	me('git switch -q main && echo "- Demo on Monday" >> notes.md && git commit -qam "Add demo day"'),
	me('git pull -q --no-rebase --no-edit && git push -q'),
	me('git merge -q --no-edit add-parking && git push -q && git push -q origin --delete add-parking && git branch -q -d add-parking')
];
const L34 = [
	TEAMMATE,
	me('git fetch -q && git merge -q --ff-only origin/main'),
	TEAMMATE + ' --branch spike',
	me('git fetch -q'),
	'cd remotes/teammate && git push -q origin --delete spike',
	me('git fetch -q --prune'),
	TEAMMATE,
	me('git fetch -q')
];
const L35 = [
	me('echo "- Parking is full on Tuesdays" >> notes.md && git commit -qam "Add parking note"'),
	me('git pull -q --no-rebase --no-edit && git push -q'),
	me('git switch -q -c notes-draft && echo "Draft agenda" > agenda.md && git add agenda.md && git commit -qm "Draft agenda" && git push -q origin notes-draft && git branch -q -u origin/notes-draft'),
	me('echo "- Item 1" >> agenda.md && git commit -qam "Add agenda item" && git push -q'),
	TEAMMATE,
	me('git switch -q main && git fetch -q --prune && git pull -q')
];

// what the real remote (shared.git, reached through origin) holds for a ref: a commit ID or ''
const remoteRef = (git, ref) => { try { return git(['ls-remote', 'origin', ref]).trim().split(/\s+/)[0] || ''; } catch { return ''; } };

export const local = {
	'3.1': {
		title: 'Lesson 3.1 · Cloning a repository',
		dir: 'remotes/me',
		checks: [
			{ name: 'me is a Git repository', test: (r, git) => r.isRepo(git), hint: 'Step 2: from ~/git-practice/remotes run git clone shared.git me.' },
			{ name: 'origin points at shared.git', test: (r, git) => /shared\.git$/.test(r.remoteUrl(git, 'origin')), hint: 'Step 2: clone shared.git (not teammate) so origin is set for you.' },
			{ name: 'The clone has the three commits of the history', test: (r, git) => r.commitCount(git) >= 3, hint: 'Step 2: a clone copies the whole history; run git log --oneline to see it.' },
			{ name: 'main tracks origin/main', test: (r, git) => r.upstream(git, 'main') === 'origin/main', hint: 'Step 2: a clone sets this up. If you ran git init instead of git clone, start again with git clone.' },
			{ name: 'The remote-tracking branch origin/main exists', test: (r, git) => !!r.resolve(git, 'origin/main'), hint: 'Step 3: git branch -a lists remotes/origin/main after a real clone.' },
			{ name: 'me-shallow is a shallow clone with one commit', test: (r, git) => git(['-C', '../me-shallow', 'rev-parse', '--is-shallow-repository']).trim() === 'true' && git(['-C', '../me-shallow', 'rev-list', '--count', 'HEAD']).trim() === '1', hint: 'Step 4: git clone --depth 1 file://$PWD/shared.git me-shallow, run from ~/git-practice/remotes.' }
		],
		fixtures: {
			good: [...BUILD, 'cd remotes && git clone -q --depth 1 file://$PWD/shared.git me-shallow'],
			bad: ['bash "$COURSE/practice/m03-remotes.sh"', 'cd remotes && git init -q -b main me && cd me && echo x > a.md && git add a.md && git commit -qm one']
		}
	},
	'3.2': {
		title: 'Lesson 3.2 · Managing remotes',
		dir: 'remotes/me',
		checks: [
			{ name: 'origin still points at shared.git', test: (r, git) => /shared\.git$/.test(r.remoteUrl(git, 'origin')), hint: 'Do not change origin in this lesson; look at git remote -v (step 1).' },
			{ name: 'A remote called colleague exists', test: (r, git) => r.remotes(git).includes('colleague'), hint: 'Steps 2 and 3: git remote add buddy ../teammate, then git remote rename buddy colleague.' },
			{ name: 'colleague points at the teammate folder', test: (r, git) => /teammate\/\.git$/.test(r.remoteUrl(git, 'colleague')), hint: 'Step 4: git remote set-url colleague ../teammate/.git.' },
			{ name: 'The old name buddy is gone', test: (r, git) => !r.remotes(git).includes('buddy'), hint: 'Step 3: rename buddy to colleague instead of adding a second remote.' },
			{ name: 'The throwaway remote temp was removed', test: (r, git) => !r.remotes(git).includes('temp'), hint: 'Step 5: git remote remove temp.' }
		],
		fixtures: {
			good: [...BUILD,
				me('git remote add buddy ../teammate && git remote rename buddy colleague && git remote set-url colleague ../teammate/.git'),
				me('git remote add temp ../shared.git && git remote remove temp')],
			bad: [...BUILD, me('git remote add buddy ../teammate && git remote add temp ../shared.git')]
		}
	},
	'3.3': {
		title: 'Lesson 3.3 · Pushing and pulling',
		dir: 'remotes/me',
		checks: [
			{ name: 'main is level with origin/main', test: (r, git) => r.aheadBehind(git, 'main', 'origin/main').join() === '0,0' && r.hasCommits(git), hint: 'Steps 1 and 5: git push (after git pull) until git status says up to date.' },
			{ name: 'shared.git has the same main as you', test: (r, git) => remoteRef(git, 'refs/heads/main') !== '' && remoteRef(git, 'refs/heads/main') === r.resolve(git, 'main'), hint: 'Push main: git switch main, then git push.' },
			{ name: 'Your retro and demo commits are in main', test: (r, git) => ['Add retro time', 'Add demo day'].every((s) => r.subjects(git, 'main').includes(s)), hint: 'Steps 1 and 4: commit "Add retro time" and "Add demo day" on main.' },
			{ name: "Your colleague's commit was pulled", test: (r, git) => r.subjects(git, 'main').includes('Add tip 1'), hint: 'Steps 3 and 5: run the teammate script, then git pull --no-rebase --no-edit.' },
			{ name: 'parking.md is on main', test: (r, git) => r.fileAt(git, 'main', 'parking.md').trim() !== '', hint: 'Step 6: git merge --no-edit add-parking, from main.' },
			{ name: 'add-parking is deleted on the remote', test: (r, git) => r.hasCommits(git) && remoteRef(git, 'refs/heads/add-parking') === '' && !r.resolve(git, 'origin/add-parking'), hint: 'Step 6: git push origin --delete add-parking.' },
			{ name: 'add-parking is deleted here too', test: (r, git) => r.hasCommits(git) && !r.branchExists(git, 'add-parking'), hint: 'Step 6: git branch -d add-parking (after the merge).' }
		],
		fixtures: {
			good: [...BUILD, ...L33],
			bad: [...BUILD,
				me('echo "- Retro on Friday at 16:00" >> notes.md && git commit -qam "Add retro time"'),
				me('git switch -q -c add-parking && echo "Parking" > parking.md && git add parking.md && git commit -qm "Add parking info" && git push -q -u origin add-parking')]
		}
	},
	'3.4': {
		title: 'Lesson 3.4 · Fetch without merge',
		dir: 'remotes/me',
		checks: [
			{ name: 'origin/main matches the remote (you fetched)', test: (r, git) => remoteRef(git, 'refs/heads/main') !== '' && remoteRef(git, 'refs/heads/main') === r.resolve(git, 'origin/main'), hint: 'Step 6: run git fetch after the teammate script.' },
			{ name: 'main is behind origin/main and not ahead', test: (r, git) => { const [a, b] = r.aheadBehind(git, 'main', 'origin/main'); return a === 0 && b >= 1; }, hint: 'Step 6: fetch but do not merge; git status should say you are behind.' },
			{ name: 'Add tip 2 was merged into main', test: (r, git) => r.subjects(git, 'main').includes('Add tip 2'), hint: 'Step 3: git merge --ff-only origin/main.' },
			{ name: 'The newest teammate commit is only in origin/main', test: (r, git) => r.subjects(git, 'origin/main').includes('Add tip 3') && !r.subjects(git, 'main').includes('Add tip 3'), hint: 'Step 6: run the teammate script, fetch, and leave it unmerged.' },
			{ name: 'The stale label origin/spike is gone', test: (r, git) => r.hasCommits(git) && !r.resolve(git, 'origin/spike'), hint: 'Step 5: git fetch --prune removes labels of branches deleted on the remote.' }
		],
		fixtures: {
			good: [...BUILD, ...L33, ...L34],
			bad: [...BUILD, ...L33,
				TEAMMATE, me('git fetch -q'), me('git merge -q --ff-only origin/main'),
				TEAMMATE + ' --branch spike', me('git fetch -q'),
				'cd remotes/teammate && git push -q origin --delete spike', me('git fetch -q')]
		}
	},
	'3.5': {
		title: 'Lesson 3.5 · Tracking branches and staying in sync',
		dir: 'remotes/me',
		checks: [
			{ name: 'notes-draft is paired with origin/notes-draft', test: (r, git) => r.upstream(git, 'notes-draft') === 'origin/notes-draft', hint: 'Step 3: git branch -u origin/notes-draft (or git push -u origin notes-draft).' },
			{ name: 'shared.git has the notes-draft branch', test: (r, git) => remoteRef(git, 'refs/heads/notes-draft') !== '', hint: 'Step 3: git push origin notes-draft.' },
			{ name: 'notes-draft has both commits and is level with its upstream', test: (r, git) => r.subjects(git, 'notes-draft').includes('Add agenda item') && r.subjects(git, 'notes-draft').includes('Draft agenda') && r.aheadBehind(git, 'notes-draft', 'origin/notes-draft').join() === '0,0', hint: 'Step 4: commit "Add agenda item", then git push.' },
			{ name: 'main is level with origin/main', test: (r, git) => r.aheadBehind(git, 'main', 'origin/main').join() === '0,0' && r.hasCommits(git), hint: 'Steps 2 and 5: git pull, then git push, until git status --short --branch shows no counts.' },
			{ name: 'main has your parking note and the last teammate commit', test: (r, git) => r.subjects(git, 'main').includes('Add parking note') && r.subjects(git, 'main').includes('Add tip 4'), hint: 'Step 2: commit "Add parking note"; step 5: run the teammate script, then git pull on main.' },
			{ name: 'shared.git main is the same as yours', test: (r, git) => remoteRef(git, 'refs/heads/main') !== '' && remoteRef(git, 'refs/heads/main') === r.resolve(git, 'main'), hint: 'Step 2: git push after the merge pull.' }
		],
		fixtures: {
			good: [...BUILD, ...L33, ...L34, ...L35],
			bad: [...BUILD, ...L33, ...L34,
				me('echo "- Parking is full on Tuesdays" >> notes.md && git commit -qam "Add parking note"'),
				me('git switch -q -c notes-draft && echo "Draft agenda" > agenda.md && git add agenda.md && git commit -qm "Draft agenda" && git push -q origin notes-draft')]
		}
	}
};

const slug = (f) => `modules/m03-remotes/${f}`;

export const browser = {
	[slug('3-1-cloning-a-repository')]: [
		{
			after: '**What a clone sets up.**',
			k: 'input',
			title: 'Check: clone into a folder',
			prompt: 'You are in ~/git-practice/remotes. Type the command that clones shared.git into a new folder called me.',
			validator: 'gitCommand',
			args: { sub: 'clone', has: ['shared.git', 'me'] },
			placeholder: 'git ...',
			sample: 'git clone shared.git me',
			wrong: 'git clone shared.git'
		},
		{
			after: '**A shallow clone.**',
			k: 'input',
			title: 'Check: a shallow clone',
			prompt: 'Type a command that clones the example HTTPS address https://git.example.com/example-owner/example-project.git but copies only the latest commit.',
			validator: 'gitCommand',
			args: { sub: 'clone', has: ['--depth', '1'] },
			placeholder: 'git ...',
			sample: 'git clone --depth 1 https://git.example.com/example-owner/example-project.git',
			wrong: 'git clone https://git.example.com/example-owner/example-project.git'
		}
	],
	[slug('3-2-managing-remotes')]: [
		{
			after: '**Your copy and the original.**',
			k: 'input',
			title: 'Check: add an upstream remote',
			prompt: 'You work on a copy of someone else\'s project. Type the command that adds a remote called upstream for the original at https://git.example.com/example-owner/example-project.git.',
			validator: 'gitCommand',
			args: { sub: 'remote', has: ['add', 'upstream'] },
			placeholder: 'git ...',
			sample: 'git remote add upstream https://git.example.com/example-owner/example-project.git',
			wrong: 'git remote -v'
		},
		{
			after: 'The five commands that change the list',
			k: 'input',
			title: 'Check: change an address',
			prompt: 'The repository moved. Type the command that points the remote origin at git@git.example.com:example-owner/example-project.git.',
			validator: 'gitCommand',
			args: { sub: 'remote', has: ['set-url', 'origin'] },
			placeholder: 'git ...',
			sample: 'git remote set-url origin git@git.example.com:example-owner/example-project.git',
			wrong: 'git remote add origin git@git.example.com:example-owner/example-project.git'
		}
	],
	[slug('3-3-pushing-and-pulling')]: [
		{
			after: '**A push can be rejected.**',
			k: 'input',
			title: 'Check: push a new branch',
			prompt: 'You made a new branch called add-parking. Type the command that pushes it to origin and remembers the link for later pushes.',
			validator: 'gitCommand',
			args: { sub: 'push', has: ['-u', 'origin', 'add-parking'] },
			placeholder: 'git ...',
			sample: 'git push -u origin add-parking',
			wrong: 'git push add-parking'
		},
		{
			after: '**Deleting a branch on the remote.**',
			k: 'input',
			title: 'Check: delete a remote branch',
			prompt: 'add-parking is merged. Type the command that deletes it on origin.',
			validator: 'gitCommand',
			args: { sub: 'push', has: ['origin', '--delete', 'add-parking'] },
			placeholder: 'git ...',
			sample: 'git push origin --delete add-parking',
			wrong: 'git branch -d add-parking'
		}
	],
	[slug('3-4-fetch-without-merge')]: [
		{
			after: '**Look before you decide.**',
			k: 'input',
			title: 'Check: read the news',
			prompt: 'You fetched. Type the command that lists the commits origin/main has and your main does not, one per line.',
			validator: 'gitCommand',
			args: { sub: 'log', has: ['--oneline', 'main..origin/main'] },
			placeholder: 'git ...',
			sample: 'git log --oneline main..origin/main',
			wrong: 'git log --oneline main'
		},
		{
			after: '**Branches that disappeared.**',
			k: 'input',
			title: 'Check: drop stale labels',
			prompt: 'Type the command that fetches and also removes origin/... labels of branches deleted on the remote.',
			validator: 'gitCommand',
			args: { sub: 'fetch', has: ['--prune'] },
			placeholder: 'git ...',
			sample: 'git fetch --prune',
			wrong: 'git fetch'
		}
	],
	[slug('3-5-tracking-branches-and-staying-in-sync')]: [
		{
			after: '**Setting an upstream.**',
			k: 'input',
			title: 'Check: pair a branch',
			prompt: 'You are on notes-draft, which already exists on origin. Type the command that pairs it with origin/notes-draft.',
			validator: 'gitCommand',
			args: { sub: 'branch', has: ['-u', 'origin/notes-draft'] },
			placeholder: 'git ...',
			sample: 'git branch -u origin/notes-draft',
			wrong: 'git branch notes-draft'
		}
	]
};
