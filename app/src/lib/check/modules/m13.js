// Checks for Module 13. Format: see ../README.md.
// Small helpers that only use git(), so the checks stay local and offline. Git LFS itself is never needed.
const has = (git, ref) => { try { return !!git(['rev-parse', '--verify', '-q', ref + '^{commit}']).trim(); } catch { return false; } };
const out = (git, args) => { try { return git(args); } catch { return ''; } };
// the value of one attribute for one path: set, unset, unspecified, or the text after "name: attr: "
const attr = (git, name, path) => out(git, ['check-attr', name, '--', path]).trim().split(': ').pop();
// the prices in prices.txt add up to 9 (the test of the bisect lab)
const pricesOk = (git, ref) => {
	const t = out(git, ['show', `${ref}:prices.txt`]);
	if (!t) return false;
	return t.split('\n').reduce((s, l) => s + (Number(l.split('=')[1]) || 0), 0) === 9;
};
const priceFileAt = (git, ref) => !!out(git, ['show', `${ref}:prices.txt`]);
// parse `git worktree list --porcelain` into [{ path, branch, prunable }]
const worktrees = (git) => out(git, ['worktree', 'list', '--porcelain']).split('\n\n').filter((b) => b.trim()).map((b) => {
	const f = (k) => (b.split('\n').find((l) => l.startsWith(k + ' ')) || '').slice(k.length + 1);
	return { path: f('worktree'), branch: f('branch'), prunable: /^prunable/m.test(b) };
});
const firstAdded = (git, path) => out(git, ['log', '--diff-filter=A', '--format=%H', '--', path]).trim().split('\n').filter(Boolean).pop() || '';
const base = 'modules/m13-advanced-git/';

export const local = {
	'13.1': {
		title: 'Lesson 13.1 · reflog: getting work back',
		dir: 'reflog-lab',
		checks: [
			{ name: 'The branch feature/dessert exists again', test: (r, git) => r.branchExists(git, 'feature/dessert'), hint: 'Step 3: find the ID in the "Deleted branch ... (was ID)" message or in git reflog, then git branch feature/dessert <ID>.' },
			{ name: 'It holds the three dessert commits, with "Add dessert prices" on top', test: (r, git) => { const s = r.subjects(git, 'feature/dessert', 10); return s[0] === 'Add dessert prices' && s.includes('Add ice cream') && s.includes('Add cake'); }, hint: 'The ID you used in step 3 must be the tip of the old branch (the line "commit: Add dessert prices" in git reflog).' },
			{ name: 'main still ends with "Add lunch note" (the hard reset was undone)', test: (r, git) => r.subject(git, 'main') === 'Add lunch note', hint: 'Step 2: after git reset --hard HEAD~1, run git reset --hard \'HEAD@{1}\' to come back.' },
			{ name: 'The rebase was undone: feature/dessert does not contain the lunch note', test: (r, git) => has(git, 'main') && has(git, 'feature/dessert') && !r.isAncestor(git, 'main', 'feature/dessert'), hint: 'Step 4: after git rebase main, run git reset --hard ORIG_HEAD while you are on feature/dessert.' },
			{ name: 'HEAD is on a branch and the working directory is clean', test: (r, git) => !r.isDetached(git) && r.clean(git), hint: 'Step 5 ends with git restore dessert.md after applying the stash; git status should print nothing.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m13-reflog.sh"',
				'cd reflog-lab && git switch -q main && echo "Lunch: 12:00 to 14:00" > lunch.md && git add lunch.md && git commit -qm "Add lunch note" && git reset -q --hard HEAD~1 && git reset -q --hard "HEAD@{1}"',
				'cd reflog-lab && id=$(git rev-parse feature/dessert) && git branch -q -D feature/dessert && git branch feature/dessert $id',
				'cd reflog-lab && git switch -q feature/dessert && git rebase -q main && git reset -q --hard ORIG_HEAD',
				'cd reflog-lab && echo "- Sorbet" >> dessert.md && git stash -q && git stash drop -q'
			],
			bad: [
				'bash "$COURSE/practice/m13-reflog.sh"',
				'cd reflog-lab && git switch -q main && git branch -q -D feature/dessert'
			]
		}
	},
	'13.2': {
		title: 'Lesson 13.2 · bisect: finding the commit that broke it',
		dir: 'bisect-lab',
		checks: [
			{ name: 'A tag called first-bad exists', test: (r, git) => r.tagExists(git, 'first-bad'), hint: 'Step 4: git tag first-bad <ID Git printed after "is the first bad commit">.' },
			{ name: 'first-bad is a commit where the test fails (prices do not add up to 9)', test: (r, git) => r.tagExists(git, 'first-bad') && priceFileAt(git, 'first-bad') && !pricesOk(git, 'first-bad'), hint: 'The tag must be on the commit bisect named, not on a commit before it.' },
			{ name: 'The commit before first-bad passes the test', test: (r, git) => r.tagExists(git, 'first-bad') && has(git, 'first-bad~1') && pricesOk(git, 'first-bad~1'), hint: 'The first bad commit is the one right after the last good one: run git bisect run ./test.sh again and tag the commit it names.' },
			{ name: 'No bisect is still running', test: (r, git, ctx) => !ctx.exists('.git/BISECT_LOG'), hint: 'Step 4 ends with git bisect reset.' },
			{ name: 'You are back on the branch main', test: (r, git) => r.currentBranch(git) === 'main', hint: 'git bisect reset (step 4) switches you back to main; git status should say "On branch main".' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m13-bisect.sh"',
				'cd bisect-lab && git bisect start HEAD v1.0 >/dev/null 2>&1 && git bisect run ./test.sh >/dev/null 2>&1 && id=$(git rev-parse refs/bisect/bad) && git bisect reset >/dev/null 2>&1 && git tag first-bad $id'
			],
			bad: [
				'bash "$COURSE/practice/m13-bisect.sh"',
				'cd bisect-lab && git tag first-bad HEAD~3 && git bisect start HEAD v1.0 >/dev/null 2>&1'
			]
		}
	},
	'13.3': {
		title: 'Lesson 13.3 · worktree: two branches at once',
		dir: 'worktree-lab',
		checks: [
			{ name: 'The fix "Fix login redirect" exists on main (or on hotfix/login)', test: (r, git) => r.subjects(git, 'main', 10).includes('Fix login redirect') || (r.branchExists(git, 'hotfix/login') && r.subjects(git, 'hotfix/login', 10).includes('Fix login redirect')), hint: 'Step 3: fix login.md in the new folder and commit it there.' },
			{ name: 'The fix changes the redirect to /dashboard', test: (r, git) => { const ref = r.subjects(git, 'main', 10).includes('Fix login redirect') ? 'main' : 'hotfix/login'; return /\/dashboard/.test(r.fileAt(git, ref, 'login.md')) && !/\/home/.test(r.fileAt(git, ref, 'login.md')); }, hint: 'login.md should say "Redirect after login: /dashboard".' },
			{ name: 'Any second worktree sits at ../hotfix on the branch hotfix/login', test: (r, git) => { const extra = worktrees(git).slice(1); return extra.length === 0 || (extra.length === 1 && /\/hotfix$/.test(extra[0].path) && extra[0].branch === 'refs/heads/hotfix/login'); }, hint: 'Step 2 adds the worktree with git worktree add ../hotfix -b hotfix/login main; step 5 removes it with git worktree remove ../hotfix.' },
			{ name: 'No stale (prunable) worktree is listed', test: (r, git) => worktrees(git).every((w) => !w.prunable), hint: 'If you deleted the hotfix folder by hand, run git worktree prune; better, use git worktree remove.' },
			{ name: 'The first folder is still on feature/search with its unfinished edit', test: (r, git) => r.currentBranch(git) === 'feature/search' && r.unstaged(git, 'search.md'), hint: 'The point of the lesson: work in the second folder only. search.md should still show as modified (git status --short).' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m13-worktree.sh"',
				'cd worktree-lab && git worktree add ../hotfix -b hotfix/login main >/dev/null 2>&1',
				'cd hotfix && sed -i.bak "s|/home|/dashboard|" login.md && rm login.md.bak && git add login.md && git commit -qm "Fix login redirect" && git switch -q main && git merge -q --ff-only hotfix/login && git branch -q -d hotfix/login',
				'cd worktree-lab && git worktree remove ../hotfix'
			],
			bad: [
				'bash "$COURSE/practice/m13-worktree.sh"',
				'cd worktree-lab && git worktree add ../hotfix -b hotfix/login main >/dev/null 2>&1'
			]
		}
	},
	'13.4': {
		title: 'Lesson 13.4 · Git attributes',
		dir: 'attributes-lab',
		checks: [
			{ name: '.gitattributes is committed', test: (r, git) => r.tracked(git, '.gitattributes') && /\S/.test(r.fileAt(git, 'HEAD', '.gitattributes')), hint: 'Step 4: git add .gitattributes, then commit.' },
			{ name: 'Everything is text=auto (notes.txt)', test: (r, git) => attr(git, 'text', 'notes.txt') === 'auto', hint: 'First rule: * text=auto.' },
			{ name: 'Shell scripts use eol=lf (deploy.sh)', test: (r, git) => attr(git, 'eol', 'deploy.sh') === 'lf' && attr(git, 'text', 'deploy.sh') === 'set', hint: 'Add: *.sh text eol=lf' },
			{ name: 'PNG files are binary (logo.png has no text conversion and no diff)', test: (r, git) => attr(git, 'text', 'logo.png') === 'unset' && attr(git, 'diff', 'logo.png') === 'unset', hint: 'Add: *.png binary' },
			{ name: 'package-lock.json has -diff', test: (r, git) => attr(git, 'diff', 'package-lock.json') === 'unset', hint: 'Add: package-lock.json -diff' },
			{ name: 'dist/app.min.js is marked linguist-generated', test: (r, git) => attr(git, 'linguist-generated', 'dist/app.min.js') === 'set', hint: 'Add: dist/** linguist-generated' },
			{ name: 'docs/internal.md is export-ignore', test: (r, git) => attr(git, 'export-ignore', 'docs/internal.md') === 'set', hint: 'Add: docs/internal.md export-ignore' },
			{ name: 'deploy.sh is stored with LF (renormalized)', test: (r, git) => /\bi\/lf\b/.test(out(git, ['ls-files', '--eol', '--', 'deploy.sh'])), hint: 'Step 4: git add --renormalize . and commit; git ls-files --eol deploy.sh should start with i/lf.' },
			{ name: 'The working directory is clean (everything committed)', test: (r, git) => r.clean(git), hint: 'Commit .gitattributes and the renormalized deploy.sh; git status --short should print nothing.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m13-attributes.sh"',
				'cd attributes-lab && printf "* text=auto\\n*.sh text eol=lf\\n*.png binary\\npackage-lock.json -diff\\ndist/** linguist-generated\\ndocs/internal.md export-ignore\\n" > .gitattributes && git add .gitattributes && git add --renormalize . && git commit -qm "Add .gitattributes and normalise line endings"'
			],
			bad: [
				'bash "$COURSE/practice/m13-attributes.sh"',
				'cd attributes-lab && printf "* text=auto\\n*.sh text eol=lf\\n" > .gitattributes'
			]
		}
	},
	'13.5': {
		title: 'Lesson 13.5 · Git LFS (works without Git LFS installed)',
		dir: 'lfs-lab',
		checks: [
			{ name: '.gitattributes is committed', test: (r, git) => r.tracked(git, '.gitattributes'), hint: 'Step 3 (git lfs track "*.psd") writes the file; step 4 commits it.' },
			{ name: 'It has the LFS line for *.psd', test: (r, git) => r.fileAt(git, 'HEAD', '.gitattributes').split('\n').some((l) => /^\*\.psd\s/.test(l) && /\bfilter=lfs\b/.test(l)), hint: 'The line should read: *.psd filter=lfs diff=lfs merge=lfs -text' },
			{ name: 'Git applies the lfs filter to design/hero.psd', test: (r, git) => attr(git, 'filter', 'design/hero.psd') === 'lfs', hint: 'git check-attr filter -- design/hero.psd must say lfs; check the pattern and the path.' },
			{ name: 'The design file is committed', test: (r, git) => r.tracked(git, 'design/hero.psd'), hint: 'Step 4: git add design/hero.psd and commit.' },
			{ name: 'The rule was committed before (or with) the design file', test: (r, git) => { const a = firstAdded(git, '.gitattributes'), p = firstAdded(git, 'design/hero.psd'); return !!a && !!p && r.isAncestor(git, a, p); }, hint: 'Commit .gitattributes first (step 4), then the design file; otherwise the file is stored the ordinary way.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m13-lfs.sh"',
				'cd lfs-lab && printf "*.psd filter=lfs diff=lfs merge=lfs -text\\n" > .gitattributes && git add .gitattributes && git commit -qm "Track PSD files with Git LFS" && git add design/hero.psd && git commit -qm "Add hero design"'
			],
			bad: [
				'bash "$COURSE/practice/m13-lfs.sh"',
				'cd lfs-lab && git add design/hero.psd && git commit -qm "Add hero design"'
			]
		}
	}
};

const entry = (after, title, prompt, args, sample, wrong, placeholder = 'git ...') => ({ after, k: 'input', title, prompt, validator: 'gitCommand', args, placeholder, sample, wrong });

export const browser = {
	[base + '13-1-reflog-getting-work-back']: [
		entry('newest line first', 'Check: the diary of one branch', 'Type the command that shows the reflog of the branch feature/dessert only.', { sub: 'reflog', has: ['show', 'feature/dessert'] }, 'git reflog show feature/dessert', 'git reflog feature/dessert'),
		entry('Getting work back takes two steps.', 'Check: rescue the commit', "Type the command that creates a branch called rescue at the place HEAD pointed one move ago. Write the name HEAD@{1} in single quotes.", { sub: 'branch', has: ['rescue', 'HEAD@{1}'] }, "git branch rescue 'HEAD@{1}'", 'git branch rescue')
	],
	[base + '13-2-bisect-finding-the-commit-that-broke-it']: [
		entry('What you need.', 'Check: start the hunt', 'Type the command that starts a bisect with HEAD as the bad commit and the tag v1.0 as the good one, in one line.', { sub: 'bisect', has: ['start', 'HEAD', 'v1.0'] }, 'git bisect start HEAD v1.0', 'git bisect start'),
		entry('Let a script do it.', 'Check: let a script test', 'Type the command that makes Git run ./test.sh on each commit and decide by its exit code.', { sub: 'bisect', has: ['run', './test.sh'] }, 'git bisect run ./test.sh', 'git bisect start ./test.sh')
	],
	[base + '13-3-worktree-two-branches-at-once']: [
		entry('This reads: "make a folder', 'Check: add the hotfix worktree', 'Type the command that creates the folder ../hotfix with a new branch hotfix/login starting at main.', { sub: 'worktree', has: ['add', '../hotfix', '-b', 'hotfix/login', 'main'] }, 'git worktree add ../hotfix -b hotfix/login main', 'git worktree add ../hotfix hotfix/login'),
		entry('Looking and cleaning up.', 'Check: remove it again', 'Type the command that removes the worktree folder ../hotfix.', { sub: 'worktree', has: ['remove', '../hotfix'] }, 'git worktree remove ../hotfix', 'git worktree prune')
	],
	[base + '13-4-git-attributes']: [
		entry('Asking Git what it will do.', 'Check: ask for an attribute', 'Type the command that prints the text and eol attributes of deploy.sh.', { sub: 'check-attr', has: ['text', 'eol', 'deploy.sh'] }, 'git check-attr text eol -- deploy.sh', 'git check-ignore -v deploy.sh'),
		entry('Old files and new rules.', 'Check: apply a new rule to old files', 'Type the command that re-adds every tracked file under the current attributes.', { sub: 'add', has: ['--renormalize', '.'] }, 'git add --renormalize .', 'git add .')
	],
	[base + '13-5-git-lfs']: [
		entry('sets up Git to hand LFS files to the program', 'Check: turn LFS on here only', 'Type the command that sets up Git LFS for the current repository only.', { sub: 'lfs', has: ['install', '--local'] }, 'git lfs install --local', 'git lfs install'),
		entry('That file must be committed', 'Check: track design files', 'Type the command that sends every .psd file to Git LFS.', { sub: 'lfs', has: ['track', '*.psd'] }, 'git lfs track "*.psd"', 'git lfs track')
	]
};
