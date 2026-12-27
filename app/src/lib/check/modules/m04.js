// Checks for Module 4. Format: see ../README.md.
// Small helpers that only use git(), so the checks stay local and offline.
const tip = (git, ref) => git(['rev-parse', '--verify', '-q', ref + '^{commit}']).trim();
const has = (git, ref) => { try { return !!tip(git, ref); } catch { return false; } };
// parents of every merge commit reachable from ref: [[p1, p2], ...]
const mergeParents = (git, ref) => git(['log', '--merges', '--format=%P', ref]).split('\n').map((l) => l.trim().split(/\s+/)).filter((p) => p.length >= 2 && p[0]);
const mergeBase = (git, a, b) => { try { return git(['merge-base', a, b]).trim(); } catch { return ''; } };
const midOperation = (git) => /rebase in progress|You are currently (rebasing|cherry-picking|reverting)|You have unmerged paths|All conflicts fixed but you are still merging|currently (rebasing|cherry-picking)/.test(git(['status']));
const subjectsOf = (r, git, ref, n) => (has(git, ref) ? r.subjects(git, ref, n) : []);

export const local = {
	'4.1': {
		title: 'Lesson 4.1 · Fast-forward and non-fast-forward merges',
		dir: 'merge-ff',
		checks: [
			{ name: 'quick-fix came in by fast-forward: its commit is on main and no merge commit holds it', test: (r, git) => has(git, 'quick-fix') && r.isAncestor(git, 'quick-fix', 'main') && !mergeParents(git, 'main').some((p) => p[1] === tip(git, 'quick-fix')), hint: 'Step 2: from main run git merge --ff-only quick-fix.' },
			{ name: 'second-fix came in with a merge commit although a fast-forward was possible', test: (r, git) => has(git, 'second-fix') && mergeParents(git, 'main').some((p) => p[1] === tip(git, 'second-fix') && mergeBase(git, p[0], p[1]) === p[0]), hint: 'Step 3: from main run git merge --no-ff --no-edit second-fix (plain git merge would have fast-forwarded).' },
			{ name: 'parking is merged into main', test: (r, git) => has(git, 'parking') && r.isAncestor(git, 'parking', 'main'), hint: 'Step 4: from main run git merge --no-edit parking.' },
			{ name: 'main has two merge commits', test: (r, git) => r.mergeCommits(git, 'main') === 2, hint: 'One merge commit comes from --no-ff (step 3), one from the diverged parking branch (step 4); quick-fix needs none.' },
			{ name: 'No merge is left half-done', test: (r, git) => !r.inMerge(git) && r.clean(git), hint: 'Run git status; if it says you are merging, finish with git commit or go back with git merge --abort.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m04-diverged.sh" merge-ff',
				'cd merge-ff && git switch -q -c quick-fix && echo "Fix the door sign" > quickfix.md && git add quickfix.md && git commit -qm "Add door sign" && git switch -q main && git merge -q --ff-only quick-fix',
				'cd merge-ff && git switch -q -c second-fix && echo "Fix the wifi note" > wifi.md && git add wifi.md && git commit -qm "Add wifi note" && git switch -q main && git merge -q --no-ff --no-edit second-fix',
				'cd merge-ff && git merge -q --no-edit parking'
			],
			bad: [
				'bash "$COURSE/practice/m04-diverged.sh" merge-ff',
				'cd merge-ff && git switch -q -c quick-fix && echo "Fix the door sign" > quickfix.md && git add quickfix.md && git commit -qm "Add door sign" && git switch -q main && git merge -q quick-fix',
				'cd merge-ff && git switch -q -c second-fix && echo "Fix the wifi note" > wifi.md && git add wifi.md && git commit -qm "Add wifi note" && git switch -q main && git merge -q second-fix'
			]
		}
	},
	'4.2': {
		title: 'Lesson 4.2 · Rebase',
		dir: 'rebase-practice',
		checks: [
			{ name: 'parking sits on top of main (main is an ancestor of parking)', test: (r, git) => has(git, 'parking') && r.isAncestor(git, 'main', 'parking'), hint: 'Step 2: git switch parking, then git rebase main.' },
			{ name: 'The parking commits come right after "Add lunch time"', test: (r, git) => { const s = subjectsOf(r, git, 'parking', 5); return s[0] === 'Add parking tip' && s[1] === 'Add parking info' && s[2] === 'Add lunch time'; }, hint: 'After git rebase main, git log --oneline parking lists the two parking commits above "Add lunch time".' },
			{ name: 'No merge commit anywhere', test: (r, git) => r.linear(git, 'main') && r.linear(git, 'parking'), hint: 'A merge commit means git merge was used. Redo the lesson in a new folder and use git rebase main in step 2.' },
			{ name: 'main has the parking commits (fast-forward)', test: (r, git) => r.isAncestor(git, 'parking', 'main') && r.commitCount(git, 'main') === 5, hint: 'Step 3: git switch main, then git merge parking. It should say Fast-forward.' },
			{ name: 'No rebase is left half-done', test: (r, git) => !midOperation(git) && r.clean(git), hint: 'Run git status. If a rebase is in progress, finish it with git rebase --continue or call it off with git rebase --abort.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m04-diverged.sh" rebase-practice',
				'cd rebase-practice && git switch -q parking && git rebase -q main && git switch -q main && git merge -q parking'
			],
			bad: [
				'bash "$COURSE/practice/m04-diverged.sh" rebase-practice',
				'cd rebase-practice && git merge -q --no-edit parking'
			]
		}
	},
	'4.3': {
		title: 'Lesson 4.3 · Squash',
		dir: 'squash-practice',
		checks: [
			{ name: 'main has the parking file with both lines', test: (r, git) => { const t = r.fileAt(git, 'main', 'parking.md'); return /Parking: lot B/.test(t) && /Bring a coin/.test(t); }, hint: 'Step 2: from main run git merge --squash parking; step 3: git commit.' },
			{ name: 'The change is one new commit on main', test: (r, git) => r.commitCount(git, 'main') === 4, hint: 'main should have its three commits plus one squash commit. Make the commit with git commit -m "Add parking info and tip".' },
			{ name: 'The squash commit has one parent and there is no merge commit', test: (r, git) => r.parents(git, 'main') === 1 && r.linear(git, 'main'), hint: 'A merge commit has two parents: git merge --squash makes none. Redo the lesson in a new folder.' },
			{ name: 'parking is still there with its own two commits, not recorded as merged', test: (r, git) => has(git, 'parking') && !r.isAncestor(git, 'parking', 'main') && r.aheadBehind(git, 'parking', 'main')[0] === 2, hint: 'Do not delete parking in this lesson; git branch -d refuses because Git cannot see the squash.' },
			{ name: 'The squash is committed (nothing staged)', test: (r, git) => r.clean(git), hint: 'git status shows staged changes: run git commit -m "Add parking info and tip".' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m04-diverged.sh" squash-practice',
				'cd squash-practice && git merge -q --squash parking && git commit -qm "Add parking info and tip"'
			],
			bad: [
				'bash "$COURSE/practice/m04-diverged.sh" squash-practice',
				'cd squash-practice && git merge -q --no-edit parking'
			]
		}
	},
	'4.4': {
		title: 'Lesson 4.4 · Handling conflicts',
		dir: 'conflict',
		checks: [
			{ name: 'No conflict markers are left in any file', test: (r, git) => !r.conflictMarkers(git), hint: 'Open the files and delete every <<<<<<<, ======= and >>>>>>> line (git grep -n "<<<<<<<" finds them). Then git add the file again.' },
			{ name: 'No merge or rebase is in progress', test: (r, git) => !r.inMerge(git) && !midOperation(git), hint: 'git status says what is left. Merge: git add the files, then git commit. Rebase: git add, then git rebase --continue.' },
			{ name: 'new-times is merged into main with a merge commit', test: (r, git) => has(git, 'new-times') && r.isAncestor(git, 'new-times', 'main') && r.parents(git, 'main') === 2, hint: 'Steps 1 to 3: on main run git merge new-times, resolve both files, git add them, then git commit --no-edit.' },
			{ name: 'notes.md on main has exactly one stand-up line', test: (r, git) => (r.fileAt(git, 'main', 'notes.md').match(/Stand-up at/g) || []).length === 1 && !/[<=>]{7}/.test(r.fileAt(git, 'main', 'notes.md')), hint: 'Step 2: write one stand-up line (for example 9:45) and no marker lines in notes.md.' },
			{ name: 'menu.md on main is the new-times version', test: (r, git) => /pumpkin/.test(r.fileAt(git, 'main', 'menu.md')), hint: 'Step 3: git restore --theirs menu.md takes the whole file from new-times.' },
			{ name: 'late-lunch is rebased onto main and its commits are kept', test: (r, git) => has(git, 'late-lunch') && r.isAncestor(git, 'main', 'late-lunch') && r.subject(git, 'late-lunch') === 'Add fruit basket' && r.subjects(git, 'late-lunch', 3)[1] === 'Move lunch to 13:00', hint: 'Steps 4 and 5: git switch late-lunch, git rebase main, fix notes.md, git add notes.md, git rebase --continue.' },
			{ name: 'late-lunch has a single lunch line and no markers', test: (r, git) => { const t = r.fileAt(git, 'late-lunch', 'notes.md'); return (t.match(/Lunch at/g) || []).length === 1 && !/[<=>]{7}/.test(t); }, hint: 'During the rebase conflict, write one lunch line (for example 12:45) in notes.md before git add.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m04-conflict.sh"',
				'cd conflict && git switch -q main && (git merge -q new-times || true) && printf "# Team notes\\n\\n- Stand-up at 9:45\\n- Coffee machine is on floor 2\\n\\n- Lunch at 12:30\\n- Retro on Friday\\n" > notes.md && git restore --theirs menu.md && git add notes.md menu.md && git commit -q --no-edit',
				'cd conflict && git switch -q late-lunch && (git rebase main >/dev/null 2>&1 || true) && printf "# Team notes\\n\\n- Stand-up at 9:45\\n- Coffee machine is on floor 2\\n\\n- Lunch at 12:45\\n- Retro on Friday\\n" > notes.md && git add notes.md && git rebase --continue >/dev/null'
			],
			bad: [
				'bash "$COURSE/practice/m04-conflict.sh"',
				'cd conflict && git switch -q main && (git merge -q new-times || true) && git add -A && git commit -q --no-edit'
			]
		}
	},
	'4.5': {
		title: 'Lesson 4.5 · Cherry-picking',
		dir: 'hotfix',
		checks: [
			{ name: 'release-1.0 has the opening-hours fix', test: (r, git) => /Opening hours: 9 to 17/.test(r.fileAt(git, 'release-1.0', 'site.md')), hint: 'Step 2: git switch release-1.0, then git cherry-pick -x <ID of "Fix opening hours">.' },
			{ name: 'The copy says where it came from ("cherry picked from")', test: (r, git) => /\(cherry picked from commit [0-9a-f]{7,40}\)/.test(r.message(git, 'release-1.0')), hint: 'You forgot -x. Redo in a new folder with git cherry-pick -x <ID>.' },
			{ name: 'Only that fix was copied: release-1.0 has one new commit and no newsletter page', test: (r, git) => r.commitCount(git, 'release-1.0') === 3 && r.fileAt(git, 'release-1.0', 'newsletter.md') === '', hint: 'Cherry-pick one commit, not the whole branch: step 2 copies "Fix opening hours" only.' },
			{ name: 'The contact fix was not applied (the aborted cherry-pick left nothing)', test: (r, git) => /info@example\.com/.test(r.fileAt(git, 'release-1.0', 'site.md')) && !/<{7}|>{7}/.test(r.fileAt(git, 'release-1.0', 'site.md')), hint: 'Step 4: after the conflict, run git cherry-pick --abort.' },
			{ name: 'No cherry-pick is in progress and the working directory is clean', test: (r, git) => !midOperation(git) && r.clean(git), hint: 'git status shows what is left. Finish with git cherry-pick --continue or go back with git cherry-pick --abort.' },
			{ name: 'main is unchanged (6 commits)', test: (r, git) => r.commitCount(git, 'main') === 6, hint: 'The cherry-pick must be made while standing on release-1.0, not on main.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m04-hotfix.sh"',
				'cd hotfix && git switch -q release-1.0 && git cherry-pick -x "$(git log main --grep="Fix opening hours" -1 --format=%H)" >/dev/null && (git cherry-pick -x "$(git log main --grep="Fix contact email" -1 --format=%H)" >/dev/null 2>&1 || true) && git cherry-pick --abort'
			],
			bad: [
				'bash "$COURSE/practice/m04-hotfix.sh"',
				'cd hotfix && git switch -q release-1.0 && git cherry-pick "$(git log main --grep="Fix opening hours" -1 --format=%H)" >/dev/null'
			]
		}
	},
	'4.6': {
		title: 'Lesson 4.6 · Choosing the team\'s strategy',
		dir: 'strategy-compare',
		checks: [
			{ name: 'try-merge has a merge commit with parking in it', test: (r, git) => has(git, 'try-merge') && r.mergeCommits(git, 'try-merge') === 1 && r.isAncestor(git, 'parking', 'try-merge'), hint: 'Step 1: git switch -c try-merge main, then git merge --no-edit parking.' },
			{ name: 'try-squash has one new commit with one parent and no merge commit', test: (r, git) => has(git, 'try-squash') && r.commitCount(git, 'try-squash') === 4 && r.parents(git, 'try-squash') === 1 && r.linear(git, 'try-squash') && /Parking: lot B/.test(r.fileAt(git, 'try-squash', 'parking.md')), hint: 'Step 2: git switch -c try-squash main, git merge --squash parking, git commit -m "Add parking info and tip".' },
			{ name: 'try-rebase is a straight line on top of main', test: (r, git) => has(git, 'try-rebase') && r.linear(git, 'try-rebase') && r.isAncestor(git, 'main', 'try-rebase') && r.commitCount(git, 'try-rebase') === 5, hint: 'Step 3: git switch -c try-rebase parking, then git rebase main.' },
			{ name: 'pull.rebase is true in this repository', test: (r, git) => r.config(git, 'pull.rebase') === 'true', hint: 'Step 5: git config pull.rebase true (no --global here, so it stays in this repository).' },
			{ name: 'Nothing is half-done', test: (r, git) => !midOperation(git) && r.clean(git), hint: 'Run git status and finish or abort whatever it says is in progress.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m04-diverged.sh" strategy-compare',
				'cd strategy-compare && git switch -q -c try-merge main && git merge -q --no-edit parking',
				'cd strategy-compare && git switch -q -c try-squash main && git merge -q --squash parking && git commit -qm "Add parking info and tip"',
				'cd strategy-compare && git switch -q -c try-rebase parking && git rebase -q main && git switch -q main && git config pull.rebase true'
			],
			bad: [
				'bash "$COURSE/practice/m04-diverged.sh" strategy-compare',
				'cd strategy-compare && git switch -q -c try-merge main && git merge -q --no-edit parking && git switch -q main'
			]
		}
	}
};

const base = 'modules/m04-merge-strategies-and-conflicts/';
export const browser = {
	[base + '4-1-fast-forward-and-non-fast-forward-merges']: [
		{
			after: 'You steer this with three options:',
			k: 'input',
			title: 'Check: always a merge commit',
			prompt: 'You are on main. Type the command that merges second-fix and always makes a merge commit, even if a fast-forward is possible.',
			validator: 'gitCommand',
			args: { sub: 'merge', has: ['--no-ff', 'second-fix'] },
			placeholder: 'git ...',
			sample: 'git merge --no-ff second-fix',
			wrong: 'git merge second-fix'
		},
		{
			after: '**Making it permanent.**',
			k: 'input',
			title: 'Check: make it the default',
			prompt: 'Type the command that makes git merge always create a merge commit in the current repository.',
			validator: 'gitCommand',
			args: { sub: 'config', has: ['merge.ff', 'false'], not: ['--global'] },
			placeholder: 'git ...',
			sample: 'git config merge.ff false',
			wrong: 'git config merge.ff'
		}
	],
	[base + '4-2-rebase']: [
		{
			after: 'You stand on the feature branch and name the new base:',
			k: 'input',
			title: 'Check: rebase onto main',
			prompt: 'You are on the branch parking. Type the command that replays its commits on top of main.',
			validator: 'gitCommand',
			args: { sub: 'rebase', has: ['main'] },
			placeholder: 'git ...',
			sample: 'git rebase main',
			wrong: 'git merge main'
		}
	],
	[base + '4-3-squash']: [
		{
			after: '`git merge --squash parking` takes the total change',
			k: 'input',
			title: 'Check: squash a branch',
			prompt: 'You are on main. Type the command that puts the total change of parking into your working directory without committing it.',
			validator: 'gitCommand',
			args: { sub: 'merge', has: ['--squash', 'parking'] },
			placeholder: 'git ...',
			sample: 'git merge --squash parking',
			wrong: 'git merge parking'
		}
	],
	[base + '4-4-handling-conflicts']: [
		{
			after: '**The steps, for a rebase.**',
			k: 'input',
			title: 'Check: carry on after a rebase conflict',
			prompt: 'A rebase stopped on a conflict. You fixed the file and ran git add. Type the command that carries on.',
			validator: 'gitCommand',
			args: { sub: 'rebase', has: ['--continue'] },
			placeholder: 'git ...',
			sample: 'git rebase --continue',
			wrong: 'git rebase --abort'
		},
		{
			after: '**Making the markers more helpful.**',
			k: 'input',
			title: 'Check: show the original lines too',
			prompt: 'Type the command that sets the conflict style to zdiff3 in the current repository.',
			validator: 'gitCommand',
			args: { sub: 'config', has: ['merge.conflictStyle', 'zdiff3'] },
			placeholder: 'git ...',
			sample: 'git config merge.conflictStyle zdiff3',
			wrong: 'git config merge.conflictStyle'
		}
	],
	[base + '4-5-cherry-picking']: [
		{
			after: '**`-x` records where the copy came from.**',
			k: 'input',
			title: 'Check: copy a fix and record its origin',
			prompt: 'You are on release-1.0. Copy the commit 368767c here and record where it came from.',
			validator: 'gitCommand',
			args: { sub: 'cherry-pick', has: ['-x'] },
			placeholder: 'git ...',
			sample: 'git cherry-pick -x 368767c',
			wrong: 'git cherry-pick 368767c'
		}
	],
	[base + '4-6-choosing-the-teams-strategy']: [
		{
			after: '**The local side: `pull.rebase`.**',
			k: 'input',
			title: 'Check: pull by rebasing, for everyone',
			prompt: 'Type the command that makes git pull rebase your local commits, for all repositories on your machine.',
			validator: 'gitCommand',
			args: { sub: 'config', has: ['--global', 'pull.rebase', 'true'] },
			placeholder: 'git ...',
			sample: 'git config --global pull.rebase true',
			wrong: 'git config pull.rebase true'
		}
	]
};
