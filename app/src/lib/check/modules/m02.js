// Checks for Module 2. Format: see ../README.md.
export const local = {
	'2.1': {
		title: 'Lesson 2.1 · What a branch is, and HEAD',
		dir: 'first-branches',
		checks: [
			{ name: 'main has two commits', test: (r, git) => r.branchExists(git, 'main') && r.commitCount(git, 'main') === 2, hint: 'Step 1: commit notes.md, then commit the stand-up line (git commit -am).' },
			{ name: 'The branch ideas exists', test: (r, git) => r.branchExists(git, 'ideas'), hint: 'Step 4: git branch ideas.' },
			{ name: 'ideas is one commit ahead of main', test: (r, git) => { const [a, b] = r.aheadBehind(git, 'ideas', 'main'); return a === 1 && b === 0; }, hint: 'Step 5: git switch ideas, then commit the retro line there.' },
			{ name: 'You are back on main', test: (r, git) => r.currentBranch(git) === 'main', hint: 'Step 6: git switch main.' },
			{ name: 'The retro line is only on ideas', test: (r, git, ctx) => !/Retro/.test(ctx.readFile('notes.md')) && /Retro/.test(r.fileAt(git, 'ideas', 'notes.md')), hint: 'Step 6: on main, notes.md has two lines; the retro line lives on ideas.' }
		],
		fixtures: {
			good: [
				'git init -q first-branches',
				'cd first-branches && echo "# Team notes" > notes.md && git add notes.md && git commit -qm "Add team notes" && echo "- Stand-up at 9:30" >> notes.md && git commit -qam "Add stand-up time"',
				'cd first-branches && git branch ideas && git switch -q ideas && echo "- Retro on Friday" >> notes.md && git commit -qam "Add retro" && git switch -q main'
			],
			bad: [
				'git init -q first-branches',
				'cd first-branches && echo "# Team notes" > notes.md && git add notes.md && git commit -qm "Add team notes" && echo "- Stand-up at 9:30" >> notes.md && git commit -qam "Add stand-up time" && echo "- Retro on Friday" >> notes.md && git commit -qam "Add retro"'
			]
		}
	},
	'2.2': {
		title: 'Lesson 2.2 · Creating and switching branches',
		dir: 'switching',
		checks: [
			{ name: 'The four branches exist', test: (r, git) => ['main', 'add-retro', 'fix-typo', 'old-style'].every((b) => r.branchExists(git, b)), hint: 'Steps 1, 2 and 5: add-retro (git switch -c), fix-typo (git branch) and old-style (git checkout -b).' },
			{ name: 'add-retro is one commit ahead of main', test: (r, git) => r.aheadBehind(git, 'add-retro', 'main')[0] === 1 && /Retro/.test(r.fileAt(git, 'add-retro', 'notes.md')), hint: 'Step 1: commit the retro line on add-retro.' },
			{ name: 'The milk commit is on fix-typo', test: (r, git) => r.subject(git, 'fix-typo') === 'Add milk to todo' && /milk/.test(r.fileAt(git, 'fix-typo', 'todo.md')), hint: 'Step 3: switch with the todo.md edit uncommitted, then git commit -am "Add milk to todo".' },
			{ name: 'The milk line is not on main', test: (r, git) => !/milk/.test(r.fileAt(git, 'main', 'todo.md')), hint: 'Step 3: the edit followed you to fix-typo and was committed there.' },
			{ name: 'The Planning edit was thrown away', test: (r, git) => !/Planning/.test(r.fileAt(git, 'main', 'notes.md')) && r.clean(git), hint: 'Step 5: git restore notes.md drops the edit; nothing should be left uncommitted.' },
			{ name: 'You finish on main', test: (r, git) => r.currentBranch(git) === 'main', hint: 'Step 6: git switch main.' }
		],
		fixtures: {
			good: [
				'git init -q switching',
				'cd switching && echo "# Team notes" > notes.md && echo "- order coffee" > todo.md && git add . && git commit -qm "Add team notes and todo" && echo "- Stand-up at 9:30" >> notes.md && git commit -qam "Add stand-up time"',
				'cd switching && git switch -q -c add-retro && echo "- Retro on Friday" >> notes.md && git commit -qam "Add retro"',
				'cd switching && git switch -q main && git branch fix-typo && echo "- order milk" >> todo.md && git switch -q fix-typo && git commit -qam "Add milk to todo"',
				'cd switching && git switch -q main && git checkout -q add-retro && git checkout -q -b old-style && git switch -q main'
			],
			bad: [
				'git init -q switching',
				'cd switching && echo "# Team notes" > notes.md && echo "- order coffee" > todo.md && git add . && git commit -qm "Add team notes and todo" && git switch -q -c add-retro && echo "- Retro on Friday" >> notes.md && git commit -qam "Add retro"'
			]
		}
	},
	'2.3': {
		title: 'Lesson 2.3 · Renaming and deleting branches',
		dir: 'branches',
		checks: [
			{ name: 'add-retro was deleted with -d', test: (r, git) => !r.branchExists(git, 'add-retro'), hint: 'Step 4: from main, git branch -d add-retro (it is merged, so -d accepts it).' },
			{ name: 'new-menu is kept, with its unmerged commit', test: (r, git) => r.branchExists(git, 'new-menu') && r.aheadBehind(git, 'new-menu', 'main')[0] === 1, hint: 'Step 5: git branch -d refuses new-menu on purpose. Keep it: Lesson 2.4 merges it.' },
			{ name: 'No fix-typo branch is left', test: (r, git) => !r.branches(git).some((b) => b.startsWith('fix-t')), hint: 'Steps 3 and 6: rename fix-tpyo to fix-typo and fix-typo-notes, then git branch -d fix-typo-notes.' },
			{ name: 'scratch was force-deleted', test: (r, git) => !r.branchExists(git, 'scratch'), hint: 'Step 6: git branch -D scratch (capital D) after -d refuses it.' },
			{ name: 'Only main and new-menu remain, and you are on main', test: (r, git) => r.branches(git).sort().join(',') === 'main,new-menu' && r.currentBranch(git) === 'main', hint: 'Finish on main with git switch main; git branch should list main and new-menu only.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m02-branches.sh"',
				'cd branches && git branch fix-tpyo && git branch -m fix-tpyo fix-typo && git switch -q fix-typo && git branch -m fix-typo-notes && git switch -q main && git branch -d add-retro',
				'cd branches && git branch -d fix-typo-notes && git switch -q -c scratch && echo "an idea" > idea.md && git add idea.md && git commit -qm "Try an idea" && git switch -q main && git branch -D scratch'
			],
			bad: [
				'bash "$COURSE/practice/m02-branches.sh"',
				'cd branches && git branch fix-tpyo'
			]
		}
	},
	'2.4': {
		title: 'Lesson 2.4 · Merging basics',
		dir: 'branches',
		checks: [
			{ name: 'new-menu is merged into main', test: (r, git) => r.isAncestor(git, 'new-menu', 'main'), hint: 'Step 2: on main, git merge new-menu.' },
			{ name: 'add-parking is merged with a merge commit', test: (r, git) => r.isAncestor(git, 'add-parking', 'main') && r.mergeCommits(git) >= 2, hint: 'Steps 3 and 4: commit on both branches, then git merge --no-edit add-parking on main.' },
			{ name: 'The conflicting merge was backed out', test: (r, git) => !r.inMerge(git) && !r.conflictMarkers(git), hint: 'Step 6: git merge --abort ends the conflicted merge.' },
			{ name: 'park-a is still not merged', test: (r, git) => r.branchExists(git, 'park-a') && !r.isAncestor(git, 'park-a', 'main'), hint: 'Step 5 makes park-a; the abort in step 6 must leave it unmerged.' },
			{ name: 'notes.md has only the lot B line', test: (r, git, ctx) => /lot B/.test(ctx.readFile('notes.md')) && !/lot A/.test(ctx.readFile('notes.md')), hint: 'Step 5: commit "Park in lot B" on main before the merge; step 6 restores that version.' },
			{ name: 'The working tree is clean and you are on main', test: (r, git) => r.clean(git) && r.currentBranch(git) === 'main', hint: 'After git merge --abort, git status says nothing to commit.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m02-branches.sh"',
				'cd branches && git switch -q main && git merge -q new-menu',
				'cd branches && git switch -q -c add-parking && echo "Parking: lot B" > parking.md && git add parking.md && git commit -qm "Add parking info" && git switch -q main && echo "- Retro moved to 15:00" >> retro.md && git commit -qam "Move retro time" && git merge -q --no-edit add-parking',
				'cd branches && git switch -q -c park-a && echo "- Parking in lot A" >> notes.md && git commit -qam "Park in lot A" && git switch -q main && echo "- Parking in lot B" >> notes.md && git commit -qam "Park in lot B" && { git merge --no-edit park-a >/dev/null || true; } && git merge --abort'
			],
			bad: [
				'bash "$COURSE/practice/m02-branches.sh"',
				'cd branches && git switch -q -c park-a && echo "- Parking in lot A" >> notes.md && git commit -qam "Park in lot A" && git switch -q main && echo "- Parking in lot B" >> notes.md && git commit -qam "Park in lot B" && { git merge --no-edit park-a >/dev/null || true; }'
			]
		}
	},
	'2.5': {
		title: 'Lesson 2.5 · Stash basics',
		dir: 'stash-lab',
		checks: [
			{ name: 'The work is committed on add-retro', test: (r, git) => r.currentBranch(git) === 'add-retro' && r.subject(git) === 'Add retro idea and agenda draft', hint: 'Step 6: git switch -c add-retro, git stash pop, git add, git commit -m "Add retro idea and agenda draft".' },
			{ name: 'Both files are in that commit', test: (r, git) => /Retro idea/.test(r.fileAt(git, 'HEAD', 'notes.md')) && r.fileAt(git, 'HEAD', 'draft.md') !== '', hint: 'Step 6: use git add notes.md draft.md; the stash was made with -u, so the new file came back too.' },
			{ name: 'main does not have the retro idea', test: (r, git) => r.subject(git, 'main') === 'Add stand-up time' && !/Retro idea/.test(r.fileAt(git, 'main', 'notes.md')), hint: 'The work should go to add-retro only. main stays at "Add stand-up time".' },
			{ name: 'The shelf is empty', test: (r, git) => r.stashCount(git) === 0, hint: 'Steps 3, 5 and 6: pop (or apply, then drop) every stash. Check with git stash list.' },
			{ name: 'Nothing is left uncommitted', test: (r, git) => r.clean(git), hint: 'Commit both files in step 6; git status --short should print nothing.' }
		],
		fixtures: {
			good: [
				'git init -q stash-lab',
				'cd stash-lab && echo "# Team notes" > notes.md && echo "- order coffee" > todo.md && git add . && git commit -qm "Add team notes and todo" && echo "- Stand-up at 9:30" >> notes.md && git commit -qam "Add stand-up time"',
				'cd stash-lab && echo "- Retro idea: start with wins" >> notes.md && echo "Sketch of the new agenda" > draft.md && git stash push -q -u -m "retro idea again" && git switch -q -c add-retro && git stash pop -q && git add notes.md draft.md && git commit -qm "Add retro idea and agenda draft"'
			],
			bad: [
				'git init -q stash-lab',
				'cd stash-lab && echo "# Team notes" > notes.md && echo "- order coffee" > todo.md && git add . && git commit -qm "Add team notes and todo" && echo "- Stand-up at 9:30" >> notes.md && git commit -qam "Add stand-up time"',
				'cd stash-lab && echo "- Retro idea: start with wins" >> notes.md && echo "Sketch of the new agenda" > draft.md && git stash push -q -u -m "retro idea again"'
			]
		}
	}
};

export const browser = {
	'modules/m02-branches/2-1-what-a-branch-is-and-head': [
		{
			after: 'The branch with a `*` in front is the one HEAD points to: the **current branch**.',
			k: 'input',
			title: 'Check: a second label',
			prompt: 'Type the command that makes a branch called ideas on the current commit, without moving onto it.',
			validator: 'gitCommand',
			args: { sub: 'branch', has: ['ideas'] },
			placeholder: 'git ...',
			sample: 'git branch ideas',
			wrong: 'git switch -c ideas'
		},
		{
			after: '`--graph` draws the links as lines',
			k: 'input',
			title: 'Check: draw the history',
			prompt: 'Draw the history of every branch, one line per commit, as a graph.',
			validator: 'gitCommand',
			args: { sub: 'log', has: ['--oneline', '--graph', '--all'] },
			placeholder: 'git ...',
			sample: 'git log --oneline --graph --all',
			wrong: 'git log --oneline'
		}
	],
	'modules/m02-branches/2-2-creating-and-switching-branches': [
		{
			after: '**`git switch -c <name>`** creates the branch and moves you onto it in one step.',
			k: 'input',
			title: 'Check: start new work',
			prompt: 'Type the command that creates a branch called add-retro and moves you onto it.',
			validator: 'gitCommand',
			args: { sub: 'switch', has: ['-c', 'add-retro'] },
			placeholder: 'git ...',
			sample: 'git switch -c add-retro',
			wrong: 'git branch add-retro'
		},
		{
			after: '**Older commands you will still meet.**',
			k: 'input',
			title: 'Check: the older way',
			prompt: 'Do the same with the older command: create old-style and move onto it.',
			validator: 'gitCommand',
			args: { sub: 'checkout', has: ['-b', 'old-style'] },
			placeholder: 'git ...',
			sample: 'git checkout -b old-style',
			wrong: 'git checkout old-style'
		}
	],
	'modules/m02-branches/2-3-renaming-and-deleting-branches': [
		{
			after: 'The first form renames the branch you are on. The second renames another branch.',
			k: 'input',
			title: 'Check: fix a branch name',
			prompt: 'The branch fix-tpyo has a typo. Rename it to fix-typo without switching to it.',
			validator: 'gitCommand',
			args: { sub: 'branch', has: ['-m', 'fix-tpyo', 'fix-typo'] },
			placeholder: 'git ...',
			sample: 'git branch -m fix-tpyo fix-typo',
			wrong: 'git branch fix-tpyo fix-typo'
		},
		{
			after: '**`git branch -D <name>`** deletes the branch whatever its state.',
			k: 'input',
			title: 'Check: force-delete',
			prompt: 'git branch -d refuses the branch scratch because its commit is not merged. Delete it anyway.',
			validator: 'gitCommand',
			args: { sub: 'branch', has: ['-D', 'scratch'] },
			placeholder: 'git ...',
			sample: 'git branch -D scratch',
			wrong: 'git branch -d scratch'
		}
	],
	'modules/m02-branches/2-4-merging-basics': [
		{
			after: 'The branch `new-menu` is not changed. Only `main` moves.',
			k: 'input',
			title: 'Check: merge a branch',
			prompt: 'You are on main. Type the command that brings new-menu into it.',
			validator: 'gitCommand',
			args: { sub: 'merge', has: ['new-menu'] },
			placeholder: 'git ...',
			sample: 'git merge new-menu',
			wrong: 'git merge main'
		},
		{
			after: 'A conflict is normal and not a sign that anything is broken.',
			k: 'input',
			title: 'Check: back out',
			prompt: 'A merge stopped with a conflict. Type the command that cancels it and returns the branch to how it was before.',
			validator: 'gitCommand',
			args: { sub: 'merge', has: ['--abort'] },
			placeholder: 'git ...',
			sample: 'git merge --abort',
			wrong: 'git merge --continue'
		}
	],
	'modules/m02-branches/2-5-stash-basics': [
		{
			after: '`git stash` with no word after it is shorthand for `git stash push`, so both work.',
			k: 'input',
			title: 'Check: a named stash',
			prompt: 'Shelve your edits together with new untracked files, under the message "retro idea and agenda draft".',
			validator: 'gitCommand',
			args: { sub: 'stash', has: ['push', '-u', '-m'] },
			placeholder: 'git ...',
			sample: 'git stash push -u -m "retro idea and agenda draft"',
			wrong: 'git stash push -m "retro idea and agenda draft"'
		},
		{
			after: '**`git stash pop`** puts the changes back in your working directory',
			k: 'input',
			title: 'Check: take it back',
			prompt: 'Put the newest stash back in your working directory and remove it from the shelf.',
			validator: 'gitCommand',
			args: { sub: 'stash', has: ['pop'] },
			placeholder: 'git ...',
			sample: 'git stash pop',
			wrong: 'git stash apply'
		}
	]
};
