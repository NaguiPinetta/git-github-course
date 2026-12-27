// Checks for Module 9. Format: see ../README.md.
// Small helpers that only use git(), so the checks stay local and offline.
const has = (git, ref) => { try { return !!git(['rev-parse', '--verify', '-q', ref + '^{commit}']).trim(); } catch { return false; } };
const lines = (s) => s.split('\n').map((l) => l.trim()).filter(Boolean);
const subjectsOf = (git, range) => { try { return lines(git(['log', '--format=%s', range])); } catch { return []; } };
const midOperation = (git) => /rebase in progress|You are currently (rebasing|cherry-picking|reverting)|You have unmerged paths|All conflicts fixed but you are still merging/.test(git(['status']));
const revertInProgress = (git) => { try { git(['rev-parse', '-q', '--verify', 'REVERT_HEAD']); return true; } catch { return false; } };
// the newest commit whose subject line is exactly this text, found from HEAD (not a revert of it)
const byExactSubject = (git, subject) => { try { return git(['log', '-1', '--format=%H', '--grep=^' + subject + '$', 'HEAD']).trim(); } catch { return ''; } };
const messages = (git) => { try { return git(['log', '--format=%B', 'HEAD']); } catch { return ''; } };
const remoteLog = (git, ref) => { try { return lines(git(['-C', '../shared.git', 'log', '--format=%s', ref])); } catch { return []; } };
const remoteIds = (git, ref) => { try { return lines(git(['-C', '../shared.git', 'rev-list', ref])); } catch { return []; } };
const cloneIds = (git, who) => { try { return lines(git(['-C', '../' + who, 'rev-list', 'HEAD'])); } catch { return []; } };
const cloneSubjects = (git, who) => { try { return lines(git(['-C', '../' + who, 'log', '--format=%s', 'HEAD'])); } catch { return []; } };

export const local = {
	'9.2': {
		title: 'Lesson 9.2 · HEAD and detached HEAD',
		dir: 'detached-lab',
		checks: [
			{ name: 'A branch called bank-holidays exists', test: (r, git) => r.branchExists(git, 'bank-holidays'), hint: 'Step 6: git switch -c bank-holidays <ID from the warning>.' },
			{ name: 'bank-holidays holds the commit "Add bank holiday note"', test: (r, git) => has(git, 'bank-holidays') && r.subject(git, 'bank-holidays') === 'Add bank holiday note', hint: 'Step 4 makes the commit while detached; step 6 must use the ID of that commit (it is printed in the warning).' },
			{ name: 'That commit sits right on top of the commit tagged v0.1', test: (r, git) => has(git, 'bank-holidays~1') && r.resolve(git, 'bank-holidays~1') === r.resolve(git, 'v0.1'), hint: 'Step 3 detaches onto v0.1 before the commit: git switch --detach v0.1.' },
			{ name: 'main did not change: it still ends with "Add lunch note"', test: (r, git) => r.subject(git, 'main') === 'Add lunch note' && !r.isAncestor(git, 'bank-holidays', 'main'), hint: 'Do the commit on the detached HEAD, not on main (step 3 before step 4).' },
			{ name: 'HEAD is on a branch again, not detached', test: (r, git) => !r.isDetached(git), hint: 'git switch -c bank-holidays <ID> also puts you back on a branch; check git status.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m09-history.sh" detached-lab',
				'cd detached-lab && git switch -q --detach v0.1 && echo "Closed on bank holidays" >> hours.md && git add hours.md && git commit -qm "Add bank holiday note" && id=$(git rev-parse HEAD) && git switch -q main && git switch -q -c bank-holidays $id'
			],
			bad: [
				'bash "$COURSE/practice/m09-history.sh" detached-lab',
				'cd detached-lab && git switch -q --detach v0.1 && echo "Closed on bank holidays" >> hours.md && git add hours.md && git commit -qm "Add bank holiday note" && git switch -q main'
			]
		}
	},
	'9.4': {
		title: 'Lesson 9.4 · Undoing with git revert',
		dir: 'revert-lab',
		checks: [
			{ name: 'The bad commit is still in the history (nothing was rewritten)', test: (r, git) => !!byExactSubject(git, 'Set coffee price to zero'), hint: 'Use git revert, not reset: the old commit must stay.' },
			{ name: 'A revert commit names the bad commit ("This reverts commit ...")', test: (r, git) => { const bad = byExactSubject(git, 'Set coffee price to zero'); return !!bad && messages(git).includes('This reverts commit ' + bad); }, hint: 'Step 2: git revert --no-edit :/"Set coffee price to zero".' },
			{ name: 'Coffee is no longer 0.00 anywhere', test: (r, git) => { try { git(['grep', '-q', 'Coffee: 0.00']); return false; } catch { return true; } }, hint: 'The bad commit must be undone: step 2 reverts it.' },
			{ name: 'The merge of feature/prices was reverted with -m 1', test: (r, git) => { const m = r.resolve(git, 'prices-merged'); return !!m && r.subjects(git, 'HEAD', 50).includes('Revert "Merge branch \'feature/prices\'"') && messages(git).includes('This reverts commit ' + m); }, hint: 'Step 3: git revert -m 1 --no-edit prices-merged (without -m Git refuses).' },
			{ name: 'prices.md is gone after the merge revert', test: (r, git) => !r.tracked(git, 'prices.md'), hint: 'Reverting the merge removes what feature/prices brought in, including prices.md.' },
			{ name: 'The lunch and parking notes are gone', test: (r, git) => !r.tracked(git, 'lunch.md') && !r.tracked(git, 'parking.md'), hint: 'Step 5: git revert --no-commit :/"Add lunch note" :/"Add parking note", then git commit.' },
			{ name: 'Exactly three new commits were added (15 before, 18 now)', test: (r, git) => r.commitCount(git, 'HEAD') === 18, hint: 'One revert for the bad commit, one for the merge, one combined commit for the two notes (step 5 uses --no-commit).' },
			{ name: 'No revert is left half-done and the working directory is clean', test: (r, git) => !revertInProgress(git) && r.clean(git), hint: 'git status says what is left: finish with git commit, or go back with git revert --abort.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m09-history.sh" revert-lab',
				'cd revert-lab && git revert --no-edit :/"Set coffee price to zero" >/dev/null',
				'cd revert-lab && git revert -m 1 --no-edit prices-merged >/dev/null',
				'cd revert-lab && git revert --no-commit :/"Add lunch note" :/"Add parking note" && git commit -qm "Revert the lunch and parking notes"'
			],
			bad: [
				'bash "$COURSE/practice/m09-history.sh" revert-lab',
				'cd revert-lab && printf "Coffee: 3.50\\nTea: 3.00\\n" > prices.md && git commit -qam "Fix price"'
			]
		}
	},
	'9.5': {
		title: 'Lesson 9.5 · git reset: soft, mixed and hard',
		dir: 'reset-lab',
		checks: [
			{ name: 'The last commit is "Add opening hours" and hours.md is committed', test: (r, git) => r.subject(git) === 'Add opening hours' && r.tracked(git, 'hours.md'), hint: 'Step 3: after the mixed reset, git add hours.md and commit it as "Add opening hours". If you lost it in step 6, git reset --hard ORIG_HEAD brings it back.' },
			{ name: 'The combined commit from step 2 is gone', test: (r, git) => !r.subjects(git, 'HEAD', 50).includes('Add opening hours and parking info') && !r.subjects(git, 'HEAD', 50).includes('Add parking info'), hint: 'Step 3: git reset HEAD~1 uncommits the combined commit.' },
			{ name: 'parking.md is on your desk but not committed', test: (r, git, ctx) => r.untracked(git, 'parking.md') && ctx.exists('parking.md'), hint: 'Step 3 leaves parking.md untracked on purpose; git reset --hard keeps untracked files.' },
			{ name: 'menu.md has no "oops" line', test: (r, git, ctx) => !/oops/.test(ctx.readFile('menu.md')), hint: 'Step 4 or 5: git restore menu.md, or git reset --hard, throws the edit away.' },
			{ name: 'The branch has seven commits', test: (r, git) => r.commitCount(git, 'HEAD') === 7, hint: 'Two commits on main, then tea, stuff, wip, debug notes and opening hours. A hard reset that went too far loses commits: use ORIG_HEAD (step 6).' },
			{ name: 'Nothing else is changed or staged', test: (r, git) => { const s = r.status(git); return s.length === 1 && s[0].path === 'parking.md' && s[0].x === '?'; }, hint: 'git status --short should show only ?? parking.md.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m09-tidy.sh" reset-lab',
				'cd reset-lab && git reset -q --soft HEAD~2 && git commit -qm "Add opening hours and parking info"',
				'cd reset-lab && git reset -q HEAD~1 && git add hours.md && git commit -qm "Add opening hours"',
				'cd reset-lab && echo oops >> menu.md && git add menu.md && git restore --staged menu.md && git restore menu.md && echo oops >> menu.md && git reset -q --hard',
				'cd reset-lab && git reset -q --hard HEAD~1 && git reset -q --hard ORIG_HEAD'
			],
			bad: [
				'bash "$COURSE/practice/m09-tidy.sh" reset-lab',
				'cd reset-lab && git reset -q --hard HEAD~2'
			]
		}
	},
	'9.6': {
		title: 'Lesson 9.6 · Amend and interactive rebase',
		dir: 'rebase-lab',
		checks: [
			{ name: 'The four commits after main read: Add opening hours, Add parking info, Add cake and juice to the menu, Add tea to the menu (newest first)', test: (r, git) => subjectsOf(git, 'main..HEAD').join('|') === 'Add opening hours|Add parking info|Add cake and juice to the menu|Add tea to the menu', hint: 'Steps 4 and 5: fixup line 3, drop line 4, swap lines 5 and 6, then reword line 2.' },
			{ name: 'No "wip" or "stuff" commit is left', test: (r, git) => !subjectsOf(git, 'main..HEAD').some((s) => s === 'wip' || s === 'stuff'), hint: 'Step 4 folds "wip" into "stuff"; step 5 rewords "stuff".' },
			{ name: 'The debug commit is dropped', test: (r, git) => !r.tracked(git, 'debug.txt'), hint: 'Step 4: change pick to drop on line 4 (the "Add debug notes" line).' },
			{ name: 'menu.md still holds tea, cake and juice', test: (r, git) => { const t = r.fileAt(git, 'HEAD', 'menu.md'); return /Tea/.test(t) && /Cake/.test(t) && /Juice/.test(t); }, hint: 'fixup keeps the changes of "wip" (juice). If juice is missing, the commit was dropped instead of folded.' },
			{ name: 'parking.md has the amended line (8:00 to 18:00)', test: (r, git) => /8:00 to 18:00/.test(r.fileAt(git, 'HEAD', 'parking.md')), hint: 'Step 3: write the line, git add parking.md, git commit --amend --no-edit.' },
			{ name: 'The author of "Add parking info" is Sam Example', test: (r, git) => { try { return git(['log', '-1', '--format=%an', '--fixed-strings', '--grep=Add parking info', 'HEAD']).trim() === 'Sam Example'; } catch { return false; } }, hint: 'Step 3: git commit --amend --no-edit --author="Sam Example <sam@example.com>". Do it before the rebases.' },
			{ name: 'No rebase is left half-done and the working directory is clean', test: (r, git) => !midOperation(git) && r.clean(git), hint: 'Run git status. Finish with git rebase --continue or call it off with git rebase --abort.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m09-tidy.sh" rebase-lab',
				'cd rebase-lab && echo "Parking: lot B, 8:00 to 18:00" > parking.md && git add parking.md && git commit -q --amend --no-edit && git commit -q --amend --no-edit --author="Sam Example <sam@example.com>"',
				`cd rebase-lab && GIT_SEQUENCE_EDITOR="sed -i.bak -e '3s/^pick/fixup/' -e '4s/^pick/drop/' -e '5{h;d;}' -e '6{G;}'" git rebase -q -i main`,
				`cd rebase-lab && GIT_SEQUENCE_EDITOR="sed -i.bak '2s/^pick/reword/'" GIT_EDITOR="sed -i.bak '1s/.*/Add cake and juice to the menu/'" git rebase -q -i main`
			],
			bad: [
				'bash "$COURSE/practice/m09-tidy.sh" rebase-lab',
				'cd rebase-lab && echo "Parking: lot B, 8:00 to 18:00" > parking.md && git add parking.md && git commit -q --amend --no-edit'
			]
		}
	},
	'9.7': {
		title: 'Lesson 9.7 · Rewriting shared history and pushing with force',
		dir: 'force-lab/me',
		checks: [
			{ name: 'The remote feature/menu branch has no "wip" commit any more', test: (r, git) => { const s = remoteLog(git, 'feature/menu'); return s.length > 0 && !s.includes('wip'); }, hint: 'Steps 2 and 4: fold "wip" into the commit below it, then git push --force-with-lease.' },
			{ name: 'The remote branch reads: Add juice, Add cake, Add tea, Add menu page', test: (r, git) => remoteLog(git, 'feature/menu').join('|') === 'Add juice to the menu|Add cake to the menu|Add tea to the menu|Add menu page', hint: 'After your force push, the teammate replays "Add juice to the menu" on top (step 6) and pushes it.' },
			{ name: 'Your rewritten commits are the base of the remote branch', test: (r, git) => remoteIds(git, 'feature/menu').includes(git(['rev-parse', 'HEAD']).trim()), hint: 'Your local branch must be the one you force-pushed (step 4). Do not pull the old commits back.' },
			{ name: 'main on the remote is untouched (one commit)', test: (r, git) => remoteLog(git, 'main').length === 1, hint: 'Only feature/menu is rewritten; never push main in this lesson.' },
			{ name: 'The reviewer matches the new branch (no "wip")', test: (r, git) => { const ids = remoteIds(git, 'feature/menu'); const c = cloneIds(git, 'reviewer'); return c.length > 0 && c.every((id) => ids.includes(id)) && !cloneSubjects(git, 'reviewer').includes('wip'); }, hint: 'Step 5: in reviewer/, git fetch and git reset --hard origin/feature/menu.' },
			{ name: 'The teammate\'s commit was replayed and pushed: their branch equals the remote', test: (r, git) => { const t = git(['-C', '../teammate', 'rev-parse', 'HEAD']).trim(); return t === git(['-C', '../shared.git', 'rev-parse', 'feature/menu']).trim() && !cloneSubjects(git, 'teammate').includes('wip'); }, hint: 'Step 6: in teammate/, git fetch, git rebase --onto origin/feature/menu origin/feature/menu@{1}, then git push.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m09-shared.sh"',
				`cd force-lab/me && GIT_SEQUENCE_EDITOR="sed -i.bak '2s/^pick/fixup/'" git rebase -q -i main && git push -q --force-with-lease`,
				'cd force-lab/reviewer && git fetch -q && git reset -q --hard origin/feature/menu',
				'cd force-lab/teammate && git fetch -q && git rebase -q --onto origin/feature/menu origin/feature/menu@{1} && git push -q'
			],
			bad: [
				'bash "$COURSE/practice/m09-shared.sh"',
				`cd force-lab/me && GIT_SEQUENCE_EDITOR="sed -i.bak '2s/^pick/fixup/'" git rebase -q -i main && git push -q --force-with-lease`
			]
		}
	}
};

const base = 'modules/m09-history-undo-and-rewriting/';
export const browser = {
	[base + '9-1-linear-and-non-linear-history']: [
		{
			after: 'If you follow only first parents, the side branches disappear',
			k: 'input',
			title: 'Check: the story of main',
			prompt: 'Type the command that lists the commits of the current branch one per line, following only first parents.',
			validator: 'gitCommand',
			args: { sub: 'log', has: ['--oneline', '--first-parent'] },
			placeholder: 'git ...',
			sample: 'git log --oneline --first-parent',
			wrong: 'git log --oneline --graph'
		},
		{
			after: 'Two other filters help:',
			k: 'input',
			title: 'Check: only the merge commits',
			prompt: 'Type the command that lists, one per line, only the merge commits.',
			validator: 'gitCommand',
			args: { sub: 'log', has: ['--oneline', '--merges'] },
			placeholder: 'git ...',
			sample: 'git log --oneline --merges',
			wrong: 'git log --oneline --no-merges'
		}
	],
	[base + '9-2-head-and-detached-head']: [
		{
			after: 'You can check out any commit, not only a branch.',
			k: 'input',
			title: 'Check: look at a tag',
			prompt: 'Type the command that checks out the tag v0.1 with a detached HEAD.',
			validator: 'gitCommand',
			args: { sub: 'switch', has: ['--detach', 'v0.1'] },
			placeholder: 'git ...',
			sample: 'git switch --detach v0.1',
			wrong: 'git switch v0.1'
		},
		{
			after: 'The work is not gone yet',
			k: 'input',
			title: 'Check: keep the commit',
			prompt: 'You committed on a detached HEAD and the warning printed 3535eda. Type the command that creates the branch bank-holidays at that commit and switches to it.',
			validator: 'gitCommand',
			args: { sub: 'switch', has: ['-c', 'bank-holidays', '3535eda'] },
			placeholder: 'git ...',
			sample: 'git switch -c bank-holidays 3535eda',
			wrong: 'git switch bank-holidays 3535eda'
		}
	],
	[base + '9-3-git-log-options']: [
		{
			after: 'Searching what the code said.',
			k: 'input',
			title: 'Check: when did a word arrive or leave',
			prompt: 'Type the command that lists, one per line, the commits where the number of times "Espresso" appears changed.',
			validator: 'gitCommand',
			args: { sub: 'log', has: ['--oneline', '-S', 'Espresso'] },
			placeholder: 'git ...',
			sample: 'git log --oneline -S Espresso',
			wrong: 'git log --oneline --grep Espresso'
		},
		{
			after: 'Two dots and three dots ask different questions',
			k: 'input',
			title: 'Check: what a branch would bring',
			prompt: 'Type the command that lists, one per line, the commits on feature/prices that main does not have.',
			validator: 'gitCommand',
			args: { sub: 'log', has: ['--oneline', 'main..feature/prices'] },
			placeholder: 'git ...',
			sample: 'git log --oneline main..feature/prices',
			wrong: 'git log --oneline feature/prices..main'
		}
	],
	[base + '9-4-undoing-with-git-revert']: [
		{
			after: 'so you can add a reason',
			k: 'input',
			title: 'Check: revert without the editor',
			prompt: 'Type the command that reverts the newest commit and keeps the message Git proposes, without opening an editor.',
			validator: 'gitCommand',
			args: { sub: 'revert', has: ['--no-edit', 'HEAD'] },
			placeholder: 'git ...',
			sample: 'git revert --no-edit HEAD',
			wrong: 'git revert HEAD'
		},
		{
			after: 'so "change it back" is ambiguous',
			k: 'input',
			title: 'Check: revert a merge',
			prompt: 'The merge commit is 3e498f8. Type the command that reverts it and keeps the first parent\'s side.',
			validator: 'gitCommand',
			args: { sub: 'revert', has: ['-m', '1', '3e498f8'] },
			placeholder: 'git ...',
			sample: 'git revert -m 1 3e498f8',
			wrong: 'git revert 3e498f8'
		},
		{
			after: 'By default each one gets its own revert commit.',
			k: 'input',
			title: 'Check: collect the undoing in one commit',
			prompt: 'Type the command that reverts HEAD but stops before making the commit.',
			validator: 'gitCommand',
			args: { sub: 'revert', has: ['--no-commit', 'HEAD'] },
			placeholder: 'git ...',
			sample: 'git revert --no-commit HEAD',
			wrong: 'git revert HEAD'
		}
	],
	[base + '9-5-git-reset-soft-mixed-and-hard']: [
		{
			after: 'Use the soft mode to redo a commit',
			k: 'input',
			title: 'Check: uncommit, keep it staged',
			prompt: 'Type the command that takes the last commit back but keeps its changes staged.',
			validator: 'gitCommand',
			args: { sub: 'reset', has: ['--soft', 'HEAD~1'], not: ['--hard'] },
			placeholder: 'git ...',
			sample: 'git reset --soft HEAD~1',
			wrong: 'git reset --hard HEAD~1'
		},
		{
			after: 'is the clearer command for files',
			k: 'input',
			title: 'Check: unstage one file',
			prompt: 'Type the command that takes menu.md out of the staging area and keeps your edits.',
			validator: 'gitCommand',
			args: { sub: 'restore', has: ['--staged', 'menu.md'] },
			placeholder: 'git ...',
			sample: 'git restore --staged menu.md',
			wrong: 'git restore menu.md'
		},
		{
			after: 'Commits that a reset leaves behind are not deleted at once.',
			k: 'input',
			title: 'Check: undo a reset',
			prompt: 'You reset too far. Type the command that moves the branch and your files back to where the branch was before the reset.',
			validator: 'gitCommand',
			args: { sub: 'reset', has: ['--hard', 'ORIG_HEAD'] },
			placeholder: 'git ...',
			sample: 'git reset --hard ORIG_HEAD',
			wrong: 'git reset ORIG_HEAD'
		}
	],
	[base + '9-6-amend-and-interactive-rebase']: [
		{
			after: 'Leave it off and Git opens the editor',
			k: 'input',
			title: 'Check: amend, keep the message',
			prompt: 'You staged a forgotten file. Type the command that adds it to the last commit and keeps the message.',
			validator: 'gitCommand',
			args: { sub: 'commit', has: ['--amend', '--no-edit'] },
			placeholder: 'git ...',
			sample: 'git commit --amend --no-edit',
			wrong: 'git commit --amend'
		},
		{
			after: 'takes every commit after',
			k: 'input',
			title: 'Check: open the to-do list',
			prompt: 'Type the command that opens the interactive list of the commits on your branch that main does not have.',
			validator: 'gitCommand',
			args: { sub: 'rebase', has: ['-i', 'main'] },
			placeholder: 'git ...',
			sample: 'git rebase -i main',
			wrong: 'git rebase main'
		},
		{
			after: 'At any stop,',
			k: 'input',
			title: 'Check: call it off',
			prompt: 'A rebase stopped in the middle and you want everything back as it was. Type the command.',
			validator: 'gitCommand',
			args: { sub: 'rebase', has: ['--abort'] },
			placeholder: 'git ...',
			sample: 'git rebase --abort',
			wrong: 'git rebase --continue'
		}
	],
	[base + '9-7-rewriting-shared-history-and-pushing-with-force']: [
		{
			after: 'This is the form the course teaches.',
			k: 'input',
			title: 'Check: the careful force push',
			prompt: 'You rewrote your feature branch. Type the command that pushes it and refuses if the remote branch holds a commit you have not seen.',
			validator: 'gitCommand',
			args: { sub: 'push', has: ['--force-with-lease'], not: ['--force'] },
			placeholder: 'git ...',
			sample: 'git push --force-with-lease',
			wrong: 'git push --force'
		},
		{
			after: 'Throw away the old copy and take the new one',
			k: 'input',
			title: 'Check: take the new branch',
			prompt: 'You have no commits of your own on feature/menu, and you fetched. Type the command that makes your branch equal to origin/feature/menu.',
			validator: 'gitCommand',
			args: { sub: 'reset', has: ['--hard', 'origin/feature/menu'] },
			placeholder: 'git ...',
			sample: 'git reset --hard origin/feature/menu',
			wrong: 'git pull'
		},
		{
			after: 'Replay only those on top of the new branch',
			k: 'input',
			title: 'Check: replay your own commits',
			prompt: 'You have local commits on feature/menu. Type the command that replays only them on top of origin/feature/menu, where the old tip is origin/feature/menu@{1}.',
			validator: 'gitCommand',
			args: { sub: 'rebase', has: ['--onto', 'origin/feature/menu'] },
			placeholder: 'git ...',
			sample: 'git rebase --onto origin/feature/menu origin/feature/menu@{1}',
			wrong: 'git pull'
		}
	]
};
