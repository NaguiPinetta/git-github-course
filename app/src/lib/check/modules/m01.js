// Checks for Module 1. Format: see ../README.md.
export const local = {
	'1.2': {
		title: 'Lesson 1.2 · Working directory, staging area and commits',
		dir: 'first-repo',
		checks: [
			{ name: 'first-repo is a Git repository', test: (r, git) => r.isRepo(git), hint: 'Step 1: run git init first-repo inside ~/git-practice.' },
			{ name: 'notes.md is committed', test: (r, git) => r.tracked(git, 'notes.md') && r.hasCommits(git), hint: 'Steps 2 and 3: git add notes.md, then git commit -m "Add team notes".' },
			{ name: 'At least two commits', test: (r, git) => r.commitCount(git) >= 2, hint: 'Step 5: stage notes.md again and commit "Add stand-up time".' },
			{ name: 'The stand-up line is in the last commit', test: (r, git) => /Stand-up/.test(r.fileAt(git, 'HEAD', 'notes.md')), hint: 'Step 4 adds "- Stand-up at 9:30" to notes.md; stage it before the second commit.' },
			{ name: 'todo.md is not committed and not staged', test: (r, git) => !r.tracked(git, 'todo.md') && !r.staged(git, 'todo.md'), hint: 'Step 6: git restore --staged todo.md takes it back out of the staging area.' },
			{ name: 'todo.md is still in the working directory', test: (r, git, ctx) => ctx.exists('todo.md'), hint: 'Step 4 creates todo.md; unstaging must not delete it.' }
		],
		fixtures: {
			good: [
				'git init -q first-repo',
				'cd first-repo && echo "# Team notes" > notes.md && git add notes.md && git commit -qm "Add team notes"',
				'cd first-repo && echo "- Stand-up at 9:30" >> notes.md && echo draft > todo.md && git add notes.md && git commit -qm "Add stand-up time"',
				'cd first-repo && git add todo.md && git restore --staged todo.md'
			],
			bad: [
				'git init -q first-repo',
				'cd first-repo && echo "# Team notes" > notes.md && echo draft > todo.md && git add . && git commit -qm "Add everything"'
			]
		}
	},
	'1.1': {
		title: 'Lesson 1.1 · What a repository is',
		dir: 'tour',
		checks: [
			{ name: 'tour is a Git repository with its .git folder', test: (r, git, ctx) => r.isRepo(git) && ctx.exists('.git'), hint: 'Step 1: run git init tour inside ~/git-practice. If you renamed .git in step 5, rename .git-away back to .git.' },
			{ name: 'README.md is tracked', test: (r, git) => r.tracked(git, 'README.md'), hint: 'Step 4: git add README.md.' },
			{ name: 'The commit "Add README" exists', test: (r, git) => r.subjects(git).includes('Add README'), hint: 'Step 4: git commit -m "Add README".' },
			{ name: 'old-project is a repository with a.txt committed', test: (r, git, ctx) => ctx.exists('../old-project/.git') && /a\.txt/.test(git(['-C', '../old-project', 'ls-files'])), hint: 'Step 6: in a folder that already has a.txt, run git init, git add a.txt and git commit.' }
		],
		fixtures: {
			good: [
				'git init -q tour',
				'cd tour && echo "# Tour" > README.md && git add README.md && git commit -qm "Add README"',
				'mkdir old-project && cd old-project && echo hello > a.txt && git init -q && git add a.txt && git commit -qm "First commit of old project"'
			],
			bad: [
				'git init -q tour',
				'cd tour && echo "# Tour" > README.md'
			]
		}
	},
	'1.3': {
		title: 'Lesson 1.3 · Committing changes well',
		dir: 'shop',
		checks: [
			{ name: 'Five commits', test: (r, git) => r.commitCount(git) === 5, hint: 'Steps 1, 4, 5 and 6 make five commits in all: price list, apple, jam, shopping list, "Update lists".' },
			{ name: 'The apple change is its own commit, with a body', test: (r, git) => r.subjects(git).includes('Raise apple price to 1.30') && git(['log', '-1', '--grep=Raise apple', '--format=%b']).trim() !== '', hint: 'Step 4: git commit (no -m) and type a subject, a blank line and a sentence of body.' },
			{ name: 'The apple commit holds the apple change but not the jam change', test: (r, git) => { const h = git(['log', '-1', '--grep=Raise apple', '--format=%H']).trim(); const f = r.fileAt(git, h, 'prices.txt'); return /apple 1\.30/.test(f) && /jam 3\.50/.test(f); }, hint: 'Step 3: in git add -p answer y for the first hunk and n for the second.' },
			{ name: 'The jam change is a second commit', test: (r, git) => r.subjects(git).includes('Raise jam price to 3.75') && /jam 3\.75/.test(r.fileAt(git, 'HEAD', 'prices.txt')), hint: 'Step 5: git add prices.txt, then git commit -m "Raise jam price to 3.75".' },
			{ name: 'Update lists took both modified files', test: (r, git) => { const f = git(['show', '--name-only', '--format=', 'HEAD']).split('\n').map((l) => l.trim()).filter(Boolean).sort().join(','); return r.subject(git) === 'Update lists' && f === 'prices.txt,shopping.txt'; }, hint: 'Step 6: git commit -a -m "Update lists" after changing both files.' },
			{ name: 'scratch.txt is still untracked', test: (r, git) => r.untracked(git, 'scratch.txt'), hint: 'Step 6: scratch.txt is new, so commit -a leaves it alone. Do not git add it.' }
		],
		fixtures: {
			good: [
				'git init -q shop',
				'cd shop && printf "apple 1.20\\nbanana 0.50\\ncherry 3.00\\ndate 4.00\\nelder 2.50\\nfig 5.00\\ngrape 2.00\\nhoney 6.00\\niris 1.00\\njam 3.50\\n" > prices.txt && git add prices.txt && git commit -qm "Add price list"',
				'cd shop && sed -i.bak "s/apple 1.20/apple 1.30/" prices.txt && rm prices.txt.bak && git add prices.txt && git commit -q -m "Raise apple price to 1.30" -m "The supplier increased the wholesale price in December."',
				'cd shop && sed -i.bak "s/jam 3.50/jam 3.75/" prices.txt && rm prices.txt.bak && git commit -qam "Raise jam price to 3.75"',
				'cd shop && echo "milk 0.90" > shopping.txt && git add shopping.txt && git commit -qm "Add shopping list"',
				'cd shop && echo "bread 1.10" >> shopping.txt && echo "kiwi 2.20" >> prices.txt && echo notes > scratch.txt && git commit -qam "Update lists"'
			],
			bad: [
				'git init -q shop',
				'cd shop && printf "apple 1.20\\njam 3.50\\n" > prices.txt && git add prices.txt && git commit -qm "Add price list"',
				'cd shop && printf "apple 1.30\\njam 3.75\\n" > prices.txt && echo notes > scratch.txt && git add -A && git commit -qm "Update prices"'
			]
		}
	},
	'1.4': {
		title: 'Lesson 1.4 · Ignoring files with .gitignore',
		dir: 'site',
		checks: [
			{ name: '.gitignore is committed', test: (r, git) => r.tracked(git, '.gitignore'), hint: 'Steps 2 and 4: write .gitignore, git add it, and commit.' },
			{ name: 'debug.log, .env and build/ are ignored and not tracked', test: (r, git) => ['debug.log', '.env', 'build/app.js'].every((p) => r.ignored(git, p) && !r.tracked(git, p)), hint: 'Step 2: the patterns *.log, .env and build/ go in .gitignore; never git add these files.' },
			{ name: '*.tmp files are ignored', test: (r, git) => r.ignored(git, 'docs/draft.tmp'), hint: 'Step 4: add the line *.tmp to .gitignore.' },
			{ name: 'README.md and docs/guide.md are tracked', test: (r, git) => r.tracked(git, 'README.md') && r.tracked(git, 'docs/guide.md'), hint: 'Step 4: git add .gitignore README.md docs/guide.md, then commit.' },
			{ name: 'settings.local is no longer tracked, but the file is still there', test: (r, git, ctx) => !r.tracked(git, 'settings.local') && ctx.exists('settings.local'), hint: 'Step 6: git rm --cached settings.local keeps the file on disk; then commit.' },
			{ name: 'settings.local is now ignored', test: (r, git) => r.ignored(git, 'settings.local'), hint: 'Step 5: add the line settings.local to .gitignore and commit .gitignore.' },
			{ name: 'tools/.gitignore ignores *.o', test: (r, git) => r.ignored(git, 'tools/helper.o') && !r.ignored(git, 'tools/run.sh'), hint: 'Step 7: put *.o in tools/.gitignore.' }
		],
		fixtures: {
			good: [
				'git init -q site',
				'cd site && echo "# Site" > README.md && echo "debug line" > debug.log && echo "API_KEY=not-a-real-key" > .env && mkdir build docs && echo "console.log(1)" > build/app.js && echo "A guide" > docs/guide.md && echo temp > docs/draft.tmp',
				'cd site && printf "# Logs\\n*.log\\n\\n# Secrets and local settings\\n.env\\n\\n# Build output\\nbuild/\\n" > .gitignore && git add .gitignore README.md docs/guide.md && git commit -qm "Add readme, guide and .gitignore"',
				'cd site && printf "\\n# Temporary files\\n*.tmp\\n" >> .gitignore && echo "theme=dark" > settings.local && git add settings.local .gitignore && git commit -qm "Add local settings by mistake"',
				'cd site && echo settings.local >> .gitignore && git rm -q --cached settings.local && git add .gitignore && git commit -qm "Stop tracking settings.local"',
				'cd site && mkdir tools && echo "*.o" > tools/.gitignore && touch tools/helper.o tools/run.sh'
			],
			bad: [
				'git init -q site',
				'cd site && echo "# Site" > README.md && echo "API_KEY=not-a-real-key" > .env && echo "debug line" > debug.log && echo "*.log" > .gitignore && git add -A -f && git commit -qm "Add everything"'
			]
		}
	},
	'1.5': {
		title: 'Lesson 1.5 · Viewing history',
		dir: 'history',
		checks: [
			{ name: 'The history repository exists and has five commits', test: (r, git) => r.isRepo(git) && r.commitCount(git) === 5, hint: 'Run bash ~/git-github-course/practice/m01-history.sh and then cd ~/git-practice/history.' },
			{ name: 'The first commit is "Add team notes"', test: (r, git) => r.subjects(git).slice(-1)[0] === 'Add team notes', hint: 'The practice script builds this history; run it in a fresh folder if you changed it.' },
			{ name: 'The newest commit is "Add tagging step to the checklist"', test: (r, git) => r.subject(git) === 'Add tagging step to the checklist', hint: 'The steps only read the history; do not commit anything here.' },
			{ name: 'Nothing is left uncommitted', test: (r, git) => r.clean(git), hint: 'Reading history changes no files. Use git status to see what you edited.' }
		],
		fixtures: {
			good: ['bash "$COURSE/practice/m01-history.sh"'],
			bad: ['git init -q history', 'cd history && echo a > notes.md && git add notes.md && git commit -qm "Add team notes"']
		}
	},
	'1.6': {
		title: 'Lesson 1.6 · Viewing diffs',
		dir: 'diffs',
		checks: [
			{ name: 'The newest commit is "Add cake and pie"', test: (r, git) => r.subject(git) === 'Add cake and pie', hint: 'Step 7: git commit -a -m "Add cake and pie".' },
			{ name: 'menu.md has the cake and the pie lines', test: (r, git) => /Cake 3\.50/.test(r.fileAt(git, 'HEAD', 'menu.md')) && /Pie 4\.00/.test(r.fileAt(git, 'HEAD', 'menu.md')), hint: 'Steps 1 and 3: append "- Cake 3.50" and "- Pie 4.00" to menu.md before the commit.' },
			{ name: 'main has four commits and the branch new-menu is untouched', test: (r, git) => r.commitCount(git, 'main') === 4 && r.aheadBehind(git, 'new-menu', 'main')[0] === 2, hint: 'Do the steps on main; step 6 only compares the branches.' },
			{ name: 'git diff is empty now', test: (r, git) => r.clean(git), hint: 'Step 7: after the commit, nothing is left to diff. Commit with -a, or stage the missing file.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m01-diffs.sh"',
				'cd diffs && echo "- Cake 3.50" >> menu.md && git add menu.md && echo "- Pie 4.00" >> menu.md && git commit -qam "Add cake and pie"'
			],
			bad: [
				'bash "$COURSE/practice/m01-diffs.sh"',
				'cd diffs && echo "- Cake 3.50" >> menu.md && echo "- Pie 4.00" >> menu.md'
			]
		}
	}
};

export const browser = {
	'modules/m01-repository-basics/1-2-working-directory-staging-area-and-commits': [
		{
			after: '**Changing your mind.**',
			k: 'input',
			title: 'Check: unstage a file',
			prompt: 'You staged todo.md by mistake. Type the command that takes it out of the staging area and keeps your edits.',
			validator: 'gitCommand',
			args: { sub: 'restore', has: ['--staged', 'todo.md'] },
			placeholder: 'git ...',
			sample: 'git restore --staged todo.md',
			wrong: 'git restore todo.md'
		}
	],
	'modules/m01-repository-basics/1-1-what-a-repository-is': [
		{
			after: '**`git init`** turns an ordinary folder into a repository.',
			k: 'input',
			title: 'Check: start a repository',
			prompt: 'Type the command that makes a new repository in a new folder called tour.',
			validator: 'gitCommand',
			args: { sub: 'init', has: ['tour'] },
			placeholder: 'git ...',
			sample: 'git init tour',
			wrong: 'git status tour'
		}
	],
	'modules/m01-repository-basics/1-3-committing-changes-well': [
		{
			after: 'Whatever you did not stage stays in your working directory',
			k: 'input',
			title: 'Check: stage part of a file',
			prompt: 'Type the command that lets you choose, hunk by hunk, which changes of prices.txt to stage.',
			validator: 'gitCommand',
			args: { sub: 'add', has: ['-p', 'prices.txt'] },
			placeholder: 'git ...',
			sample: 'git add -p prices.txt',
			wrong: 'git add prices.txt'
		},
		{
			after: 'The diff already shows what changed; the message is where you explain the reason.',
			k: 'input',
			title: 'Check: a commit message',
			prompt: 'Write the full message for the apple price commit: a subject line, a blank line and one sentence of body.',
			validator: 'commitMessage',
			args: {},
			placeholder: 'Raise apple price to 1.30\n\nThe supplier ...',
			sample: 'Raise apple price to 1.30\n\nThe supplier increased the wholesale price in December.',
			wrong: 'Raise apple price to 1.30\nThe supplier increased the price.'
		}
	],
	'modules/m01-repository-basics/1-4-ignoring-files-with-gitignore': [
		{
			after: '`*.log` followed by `!important.log` ignores all logs except that one.',
			k: 'input',
			title: 'Check: your patterns',
			prompt: 'Write a .gitignore that ignores every .log file and the build folder, but keeps keep.log.',
			validator: 'gitignore',
			args: { ignore: ['app.log', 'src/debug.log', 'build/out.js'], keep: ['keep.log'] },
			placeholder: '*.log',
			sample: '*.log\n!keep.log\nbuild/',
			wrong: '*.log\nbuild/'
		},
		{
			after: 'Already tracked is not ignored.',
			k: 'input',
			title: 'Check: stop tracking a file',
			prompt: 'settings.local was committed by mistake. Type the command that stops tracking it but keeps the file on your disk.',
			validator: 'gitCommand',
			args: { sub: 'rm', has: ['--cached', 'settings.local'] },
			placeholder: 'git ...',
			sample: 'git rm --cached settings.local',
			wrong: 'git rm settings.local'
		}
	],
	'modules/m01-repository-basics/1-5-viewing-history': [
		{
			after: '`git log --oneline -- <file>` shows only the commits that changed that file.',
			k: 'input',
			title: 'Check: history of one file',
			prompt: 'Show one line per commit, only for the commits that changed checklist.md.',
			validator: 'gitCommand',
			args: { sub: 'log', has: ['--oneline', '--', 'checklist.md'] },
			placeholder: 'git ...',
			sample: 'git log --oneline -- checklist.md',
			wrong: 'git log --oneline'
		},
		{
			after: '**Looking inside one commit: `git show`.**',
			k: 'input',
			title: 'Check: look inside a commit',
			prompt: 'Show the commit two steps back from HEAD, with the list of files it touched but not the full diff.',
			validator: 'gitCommand',
			args: { sub: 'show', has: ['--stat', 'HEAD~2'] },
			placeholder: 'git ...',
			sample: 'git show --stat HEAD~2',
			wrong: 'git log --stat HEAD~2'
		}
	],
	'modules/m01-repository-basics/1-6-viewing-diffs': [
		{
			after: '**`git diff --staged`** compares the staging area with the last commit.',
			k: 'input',
			title: 'Check: what the next commit holds',
			prompt: 'Type the command that shows what the next commit will contain.',
			validator: 'gitCommand',
			args: { sub: 'diff', has: ['--staged'] },
			placeholder: 'git ...',
			sample: 'git diff --staged',
			wrong: 'git diff'
		},
		{
			after: '`--stat` prints a summary only',
			k: 'input',
			title: 'Check: compare two branches',
			prompt: 'Show only the summary of how the tip of new-menu differs from main.',
			validator: 'gitCommand',
			args: { sub: 'diff', has: ['main..new-menu', '--stat'] },
			placeholder: 'git ...',
			sample: 'git diff main..new-menu --stat',
			wrong: 'git diff main..new-menu'
		}
	]
};
