// Checks for Module 7. Format: see ../README.md.

// The team branch pattern used in Lesson 7.2: <type>/<issue-number>-<short-description>, lower case.
const BRANCH_PATTERN = '^(feature|fix|chore|docs)/\\d+-[a-z0-9]+(-[a-z0-9]+)*$';

const FEATURE = 'feature/31-order-discount';
const MESSY = 'feature/12-menu-page';

// All commit IDs of the current branch, oldest first.
const allCommits = (git) => git(['log', '--reverse', '--format=%H']).split('\n').map((l) => l.trim()).filter(Boolean);
// The commit on a range whose subject is exactly `subject`.
const commitBySubject = (git, range, subject) => git(['log', '--format=%H%x09%s', range]).split('\n').map((l) => l.split('\t')).find((p) => p[1] === subject)?.[0];

// Shell fixtures shared by 7.3 and 7.4
const PR_TEXT = 'printf "# Add a percentage discount\\n\\n## What\\nAdds a discount argument.\\n\\n## Why\\nVoucher customers pay less.\\n\\n## How to test\\n1. Call orderTotal with one item of 10 and a discount of 10.\\n2. You should get 9.\\n\\n## Linked issue\\nCloses #31\\n" > pr-description.md';
const REVIEW_TEXT = 'printf "# Review of feature/31-order-discount\\n\\n## Must fix\\n- Remove the console.log line.\\n\\n## Suggestions\\n- What if the discount is above 100?\\n\\n## Nits\\n- nit: name the rate.\\n\\n## Verdict\\nRequest changes.\\n" > review.md';

export const local = {
	'7.1': {
		title: 'Lesson 7.1 · Commit messages',
		dir: 'messages',
		checks: [
			{ name: 'There are five commits (the amend did not add one)', test: (r, git) => r.commitCount(git) === 5, hint: 'Steps 1 to 5 make five commits. In step 5, use git commit --amend instead of a sixth commit.' },
			{
				name: 'Every commit after the first follows Conventional Commits',
				test: (r, git, ctx) => allCommits(git).slice(1).every((h) => ctx.text.commitMessage(r.message(git, h), { conventional: true }).ok),
				hint: 'Each subject needs a type and a colon, for example "fix: correct the lunch time". Check step 5: the amended message must follow the rule too.'
			},
			{ name: 'The feat(notes) commit has a body and a Co-authored-by trailer', test: (r, git) => { const h = commitBySubject(git, 'HEAD', 'feat(notes): add a stand-up section'); const m = h ? r.message(git, h) : ''; return /\n\n.+\n\nCo-authored-by: .+ <.+>$/.test(m); }, hint: 'Step 2: two -m options (subject, then body) and --trailer "Co-authored-by: Sam Example <sam@example.com>".' },
			{ name: 'The fix commit is signed off', test: (r, git) => { const h = commitBySubject(git, 'HEAD', 'fix: correct the lunch time'); return !!h && /^Signed-off-by: .+ <.+>$/m.test(r.message(git, h)); }, hint: 'Step 3: git commit -s -m "fix: correct the lunch time".' },
			{ name: 'A breaking change has "!" and a BREAKING CHANGE footer', test: (r, git) => allCommits(git).some((h) => /^\w+(\([^)]*\))?!: /.test(r.subject(git, h)) && /^BREAKING CHANGE: \S/m.test(r.message(git, h))), hint: 'Step 4: "feat!: ..." as the subject and a second -m "BREAKING CHANGE: ...".' },
			{ name: '"updated stuff" is gone and the newest message was reworded', test: (r, git) => !r.subjects(git).includes('updated stuff') && r.subject(git).includes(':'), hint: 'Step 5: git commit --amend -m "docs: add the Friday retro" replaces the careless message.' }
		],
		fixtures: {
			good: [
				'git init -q messages',
				'cd messages && echo "# Team notes" > notes.md && git add notes.md && git commit -qm "Add team notes"',
				'cd messages && echo "- Stand-up at 9:30" >> notes.md && git add notes.md && git commit -q -m "feat(notes): add a stand-up section" -m "The team asked for one fixed place to write the stand-up time." --trailer "Co-authored-by: Sam Example <sam@example.com>"',
				'cd messages && echo "- Lunch at 12:00" >> notes.md && git add notes.md && git commit -q -s -m "fix: correct the lunch time"',
				'cd messages && echo "# Team notes (shared)" > notes.md && echo "- Stand-up at 9:30" >> notes.md && git add notes.md && git commit -q -m "feat!: rename the notes heading" -m "BREAKING CHANGE: links to the old heading no longer work."',
				'cd messages && echo "- Retro on Fridays" >> notes.md && git add notes.md && git commit -q -m "updated stuff" && git commit -q --amend -m "docs: add the Friday retro"'
			],
			bad: [
				'git init -q messages',
				'cd messages && echo "# Team notes" > notes.md && git add notes.md && git commit -qm "Add team notes"',
				'cd messages && echo "- Stand-up at 9:30" >> notes.md && git add notes.md && git commit -qm "Added the stand-up time."',
				'cd messages && echo "- Retro on Fridays" >> notes.md && git add notes.md && git commit -qm "updated stuff"'
			]
		}
	},
	'7.2': {
		title: 'Lesson 7.2 · Branch naming',
		dir: 'naming',
		checks: [
			{ name: 'At least three branches besides main', test: (r, git) => r.branches(git).filter((b) => b !== 'main').length >= 3, hint: 'Step 4: git branch feature/42-opening-hours, fix/57-price-typo and chore/61-update-readme.' },
			{
				name: 'Every branch besides main follows <type>/<issue-number>-<description>, in lower case',
				test: (r, git, ctx) => { const bs = r.branches(git).filter((b) => b !== 'main'); return bs.length > 0 && bs.every((b) => ctx.text.branchName(b, { pattern: BRANCH_PATTERN }).ok); },
				hint: 'Types allowed: feature, fix, chore, docs. Then a slash, the issue number, a hyphen and lower-case words joined by hyphens. Rename a wrong one with git branch -m <old> <new>.'
			},
			{ name: 'Two or more different types are used', test: (r, git) => new Set(r.branches(git).filter((b) => b !== 'main').map((b) => b.split('/')[0])).size >= 2, hint: 'Step 4: make at least one feature/ and one fix/ branch.' },
			{ name: 'There is no bare branch called feature', test: (r, git) => !r.branchExists(git, 'feature'), hint: 'Step 5 shows Git refusing it. If you made one in another way, delete it with git branch -d feature.' }
		],
		fixtures: {
			good: [
				'git init -q naming',
				'cd naming && echo "# Cafe site" > README.md && git add README.md && git commit -qm "Add README"',
				'cd naming && git branch feature/42-opening-hours && git branch fix/57-price-typo && git branch chore/61-update-readme'
			],
			bad: [
				'git init -q naming',
				'cd naming && echo "# Cafe site" > README.md && git add README.md && git commit -qm "Add README"',
				'cd naming && git branch fix-typo && git branch NewMenu && git branch feature/login'
			]
		}
	},
	'7.3': {
		title: 'Lesson 7.3 · Pull request guidelines',
		dir: 'review-me',
		checks: [
			{ name: 'The branch feature/31-order-discount is one commit ahead of main', test: (r, git) => r.branchExists(git, FEATURE) && r.aheadBehind(git, FEATURE, 'main').join() === '1,0', hint: 'Step 1: run bash ~/git-github-course/practice/m07-review-me.sh. This lesson only reads the branch; do not commit to it.' },
			{ name: 'pr-description.md exists', test: (r, git, ctx) => ctx.exists('pr-description.md'), hint: 'Step 4: create pr-description.md in ~/git-practice/review-me.' },
			{ name: 'It has a title and the sections What, Why and How to test', test: (r, git, ctx) => ctx.exists('pr-description.md') && ctx.text.markdownSections(ctx.readFile('pr-description.md'), ['What', 'Why', 'How to test']).ok, hint: 'Start with "# Title", then headings "## What", "## Why" and "## How to test".' },
			{ name: 'It links the issue (for example "Closes #31")', test: (r, git, ctx) => ctx.exists('pr-description.md') && /\b(close[sd]?|fix(e[sd])?|resolve[sd]?|refs?)\s+#\d+/i.test(ctx.readFile('pr-description.md')), hint: 'Add a line such as "Closes #31" so GitHub links and closes the issue.' },
			{ name: 'order.js is unchanged and the description is not committed', test: (r, git) => !r.tracked(git, 'pr-description.md') && r.status(git).every((s) => ['pr-description.md', 'review.md'].includes(s.path)), hint: 'Step 4: write the description in a separate file; do not edit order.js or commit it.' }
		],
		fixtures: {
			good: ['bash "$COURSE/practice/m07-review-me.sh"', 'cd review-me && ' + PR_TEXT],
			bad: ['bash "$COURSE/practice/m07-review-me.sh"', 'cd review-me && printf "# Discount\\n\\nAdds a discount.\\n" > pr-description.md']
		}
	},
	'7.4': {
		title: 'Lesson 7.4 · Code reviews',
		dir: 'review-me',
		checks: [
			{ name: "The author's branch is untouched (one commit ahead of main)", test: (r, git) => r.branchExists(git, FEATURE) && r.aheadBehind(git, FEATURE, 'main').join() === '1,0' && r.subject(git, FEATURE) === 'Add discount to the order total', hint: 'A review is feedback only: do not commit to the branch. Rebuild it with bash ~/git-github-course/practice/m07-review-me.sh in another folder if needed.' },
			{ name: 'order.js still has the code under review', test: (r, git, ctx) => /console\.log/.test(r.fileAt(git, FEATURE, 'order.js')) && r.status(git).every((s) => ['pr-description.md', 'review.md'].includes(s.path)), hint: 'Step 3: write the review in review.md; the author, not the reviewer, changes order.js.' },
			{ name: 'review.md has Must fix, Suggestions, Nits and Verdict', test: (r, git, ctx) => ctx.exists('review.md') && ctx.text.markdownSections(ctx.readFile('review.md'), ['Must fix', 'Suggestions', 'Nits', 'Verdict']).ok, hint: 'Step 3: a title line, then the headings "## Must fix", "## Suggestions", "## Nits" and "## Verdict".' },
			{ name: 'The review mentions the console.log line', test: (r, git, ctx) => ctx.exists('review.md') && /console\.log/.test(ctx.readFile('review.md')), hint: 'Step 2: read git diff main...HEAD again; one added line prints on every call.' },
			{ name: 'The verdict says approve, request changes or comment', test: (r, git, ctx) => ctx.exists('review.md') && /##\s*Verdict[\s\S]*\b(approve|request(ed)? changes|comment)/i.test(ctx.readFile('review.md')), hint: 'End the review with one clear verdict under "## Verdict".' }
		],
		fixtures: {
			good: ['bash "$COURSE/practice/m07-review-me.sh"', 'cd review-me && ' + REVIEW_TEXT],
			bad: ['bash "$COURSE/practice/m07-review-me.sh"', 'cd review-me && sed -i.bak "/console.log/d" order.js && rm order.js.bak && git commit -qam "Remove debug line" && printf "# Review\\n\\nLooks fine.\\n" > review.md']
		}
	},
	'7.5': {
		title: 'Lesson 7.5 · Contribution guidelines',
		dir: 'contributing',
		checks: [
			{ name: 'CONTRIBUTING.md is committed', test: (r, git) => r.trackedFiles(git).some((f) => /^(docs\/|\.github\/)?CONTRIBUTING\.md$/.test(f)), hint: 'Steps 2 and 4: write CONTRIBUTING.md, git add it and commit.' },
			{
				name: 'It has Branches, Commit messages, Pull requests, Code review and Getting help',
				test: (r, git, ctx) => { const f = r.trackedFiles(git).find((p) => /^(docs\/|\.github\/)?CONTRIBUTING\.md$/.test(p)); return !!f && ctx.text.markdownSections(ctx.readFile(f), ['Branch', 'Commit message', 'Pull request', 'Code review', 'Getting help']).ok; },
				hint: 'Step 2: the guide needs a title and the sections ## Branches, ## Commit messages, ## Pull requests, ## Code review and ## Getting help.'
			},
			{ name: 'No [FILL IN placeholders are left', test: (r, git, ctx) => { const f = r.trackedFiles(git).find((p) => /^(docs\/|\.github\/)?CONTRIBUTING\.md$/.test(p)); return !!f && !/\[FILL IN/.test(ctx.readFile(f)); }, hint: 'Replace every [FILL IN: ...] with your own text, or delete the line.' },
			{ name: '.github/CODE_OF_CONDUCT.md is committed', test: (r, git) => r.tracked(git, '.github/CODE_OF_CONDUCT.md'), hint: 'Step 3: mkdir .github, write CODE_OF_CONDUCT.md inside it, then git add .github.' },
			{ name: 'Everything is committed', test: (r, git) => r.clean(git), hint: 'Step 4: git add CONTRIBUTING.md .github, then git commit.' }
		],
		fixtures: {
			good: [
				'git init -q contributing',
				'cd contributing && echo "# Cafe site" > README.md && git add README.md && git commit -qm "Add README"',
				'cd contributing && printf "# Contributing to the cafe site\\n\\n## Ways to contribute\\n- Open an issue.\\n\\n## Branches\\nUse type/issue-description.\\n\\n## Commit messages\\nImperative, about 50 characters.\\n\\n## Pull requests\\nSmall, with a description.\\n\\n## Code review\\nFirst answer within one working day.\\n\\n## Getting help\\nAsk in the team chat.\\n" > CONTRIBUTING.md && mkdir .github && printf "# Code of conduct\\n\\nBe kind.\\n" > .github/CODE_OF_CONDUCT.md && git add CONTRIBUTING.md .github && git commit -qm "docs: add the contributing guide"'
			],
			bad: [
				'git init -q contributing',
				'cd contributing && echo "# Cafe site" > README.md && git add README.md && git commit -qm "Add README"',
				'cd contributing && printf "# Contributing to [FILL IN: project name]\\n\\n## Branches\\n[FILL IN]\\n" > CONTRIBUTING.md && git add CONTRIBUTING.md && git commit -qm "Add guide"'
			]
		}
	},
	'7.6': {
		title: 'Lesson 7.6 · A clean Git history',
		dir: 'messy',
		checks: [
			{ name: 'The branch feature/12-menu-page still exists', test: (r, git) => r.branchExists(git, MESSY), hint: 'Run bash ~/git-github-course/practice/m07-messy-history.sh in a fresh folder if you lost the branch.' },
			{ name: 'No fixup!, wip or "fix typo" commits are left on the branch', test: (r, git) => r.branchExists(git, MESSY) && !r.subjects(git, 'main..' + MESSY).some((s) => /^(fixup!|squash!|wip$|fix typo$)/i.test(s)), hint: 'Step 3 folds the fixup in with git rebase -i --autosquash main; step 4 squashes the last three commits with git reset --soft HEAD~3.' },
			{ name: '"Add menu page" and "Add opening hours" are still separate commits', test: (r, git) => ['Add menu page', 'Add opening hours'].every((s) => r.subjects(git, 'main..' + MESSY).includes(s)), hint: 'Do not squash everything: step 4 only squashes the last three commits (HEAD~3).' },
			{ name: 'The typo is fixed inside the "Add opening hours" commit itself', test: (r, git) => { const h = commitBySubject(git, 'main..' + MESSY, 'Add opening hours'); return !!h && /Monday to Friday/.test(r.fileAt(git, h, 'hours.md')); }, hint: 'Steps 2 and 3: git commit --fixup :/"Add opening hours", then the autosquash rebase.' },
			{ name: 'The menu still has coffee, tea, cake and juice', test: (r, git) => { const m = r.fileAt(git, MESSY, 'menu.md'); return /Coffee/.test(m) && /Tea/.test(m) && /Cake 3\.50/.test(m) && /Juice/.test(m); }, hint: 'The tidy-up must keep the work. Build the practice repo again in another folder if something was lost.' },
			{ name: 'Nothing is left uncommitted', test: (r, git) => r.clean(git), hint: 'Step 4: after git reset --soft, the staged menu.md must be committed.' }
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m07-messy-history.sh"',
				'cd messy && echo "Monday to Friday 8:00 to 18:00" > hours.md && git add hours.md && git commit -q --fixup :/"Add opening hours"',
				'cd messy && git -c sequence.editor=true rebase -q -i --autosquash main',
				'cd messy && git reset -q --soft HEAD~3 && git commit -q -m "Add tea, cake and juice to the menu" -m "Prices come from the new supplier list."'
			],
			bad: [
				'bash "$COURSE/practice/m07-messy-history.sh"',
				'cd messy && echo "Monday to Friday 8:00 to 18:00" > hours.md && git add hours.md && git commit -q --fixup :/"Add opening hours"'
			]
		}
	},
	'7.7': {
		title: 'Lesson 7.7 · Wikis and CITATION files',
		dir: 'cite',
		checks: [
			{ name: 'CITATION.cff is committed', test: (r, git) => r.tracked(git, 'CITATION.cff') && r.clean(git), hint: 'Step 3: git add CITATION.cff, then git commit.' },
			{ name: 'It is valid YAML', test: (r, git, ctx) => ctx.exists('CITATION.cff') && ctx.text.yaml(ctx.readFile('CITATION.cff')).ok, hint: 'Indent with spaces, never tabs; keep "key: value" on each line; list items start with "- ".' },
			{ name: 'It has cff-version, message and title', test: (r, git, ctx) => { const d = ctx.text.yaml(ctx.readFile('CITATION.cff')).data; return !!d && !!d['cff-version'] && typeof d.message === 'string' && !!d.message && typeof d.title === 'string' && !!d.title; }, hint: 'Step 2: the first three lines are cff-version, message and title.' },
			{ name: 'It lists at least one author with a name', test: (r, git, ctx) => { const d = ctx.text.yaml(ctx.readFile('CITATION.cff')).data; return !!d && Array.isArray(d.authors) && d.authors.length > 0 && d.authors.every((a) => a && (a['family-names'] || a.name)); }, hint: 'authors is a list; each entry needs family-names and given-names (or name for an organization).' }
		],
		fixtures: {
			good: [
				'git init -q cite',
				'cd cite && echo "# Cafe site" > README.md && git add README.md && git commit -qm "Add README"',
				'cd cite && printf "cff-version: 1.2.0\\nmessage: \\"If you use this site as a template, please cite it using these metadata.\\"\\ntitle: \\"Cafe site\\"\\nauthors:\\n  - family-names: Example\\n    given-names: Sam\\nversion: 1.0.0\\ndate-released: 2026-12-01\\nlicense: MIT\\n" > CITATION.cff && git add CITATION.cff && git commit -qm "docs: add the citation file"'
			],
			bad: [
				'git init -q cite',
				'cd cite && echo "# Cafe site" > README.md && git add README.md && git commit -qm "Add README"',
				'cd cite && printf "cff-version: 1.2.0\\ntitle: Cafe site\\nauthors:\\n\\t- Sam\\n" > CITATION.cff && git add CITATION.cff && git commit -qm "Add citation"'
			]
		}
	}
};

export const browser = {
	'modules/m07-team-practices/7-1-commit-messages': [
		{
			after: '**Breaking changes.**',
			k: 'input',
			title: 'Check: a Conventional Commits message',
			prompt: 'Write a commit message for a bug fix: the lunch time on the notes page said 12:30 but lunch is at 12:00. Use a type and a colon in the subject, a blank line, and a body that says why.',
			validator: 'commitMessage',
			args: { conventional: true },
			placeholder: 'fix: ...\n\n...',
			sample: 'fix: correct the lunch time\n\nThe notes page said 12:30 but the cafe serves lunch at 12:00.',
			wrong: 'Fixed the lunch time.'
		},
		{
			after: '**Fixing the last message.**',
			k: 'input',
			title: 'Check: reword the last commit',
			prompt: 'Your last commit is not pushed and its message is "updated stuff". Type the command that replaces it with the message "docs: add the Friday retro".',
			validator: 'gitCommand',
			args: { sub: 'commit', has: ['--amend'] },
			placeholder: 'git ...',
			sample: 'git commit --amend -m "docs: add the Friday retro"',
			wrong: 'git commit -m "docs: add the Friday retro"'
		}
	],
	'modules/m07-team-practices/7-2-branch-naming': [
		{
			after: '**Rule three: the team pattern.**',
			k: 'input',
			title: 'Check: a branch name for the team pattern',
			prompt: 'Type a branch name for fixing a price typo, issue number 57. Use the pattern type/issue-number-description in lower case.',
			validator: 'branchName',
			args: { pattern: BRANCH_PATTERN },
			placeholder: 'type/number-description',
			sample: 'fix/57-price-typo',
			wrong: 'Fix typo'
		}
	],
	'modules/m07-team-practices/7-3-pull-request-guidelines': [
		{
			after: '**Screenshots for anything visible.**',
			k: 'input',
			title: 'Check: a pull request description',
			prompt: 'Write a short pull request description with a title line (# ...) and the sections What, Why and How to test. Use ## for each section.',
			validator: 'markdownSections',
			args: ['What', 'Why', 'How to test'],
			placeholder: '# Title\n\n## What\n...',
			sample: '# Add a percentage discount\n\n## What\nAdds a discount argument to orderTotal.\n\n## Why\nVoucher customers should pay less. Closes #31.\n\n## How to test\n1. Call orderTotal with one item that costs 10 and a discount of 10.\n2. You should get 9.',
			wrong: 'Added a discount. Please review.'
		}
	],
	'modules/m07-team-practices/7-4-code-reviews': [
		{
			after: '**Approving.**',
			k: 'input',
			title: 'Check: the shape of a review',
			prompt: 'Write a short review with a title line and the sections Must fix, Suggestions, Nits and Verdict. Put one comment under each, and end with a clear verdict.',
			validator: 'markdownSections',
			args: ['Must fix', 'Suggestions', 'Nits', 'Verdict'],
			placeholder: '# Review of ...\n\n## Must fix\n...',
			sample: '# Review of the discount change\n\n## Must fix\n- Please remove the console.log line.\n\n## Suggestions\n- What should happen when the discount is above 100?\n\n## Nits\n- nit: name the rate.\n\n## Verdict\nRequest changes.',
			wrong: 'Looks good to me.'
		}
	],
	'modules/m07-team-practices/7-5-contribution-guidelines': [
		{
			after: '**What goes in it.**',
			k: 'input',
			title: 'Check: the outline of a contributing guide',
			prompt: 'Write the outline of a CONTRIBUTING.md: a title line and the sections Branches, Commit messages, Pull requests, Code review and Getting help.',
			validator: 'markdownSections',
			args: ['Branch', 'Commit message', 'Pull request', 'Code review', 'Getting help'],
			placeholder: '# Contributing to ...\n\n## Branches\n...',
			sample: '# Contributing to the cafe site\n\n## Branches\nUse type/issue-description.\n\n## Commit messages\nImperative, about 50 characters.\n\n## Pull requests\nSmall, with a description.\n\n## Code review\nFirst answer within one working day.\n\n## Getting help\nAsk in the team chat.',
			wrong: '# Contributing\n\nPlease be nice.'
		}
	],
	'modules/m07-team-practices/7-6-a-clean-git-history': [
		{
			after: '**1. Fixup commits and autosquash.**',
			k: 'input',
			title: 'Check: make a fixup commit',
			prompt: 'You fixed a typo that belongs to an earlier commit with the ID a1b2c3d. Type the command that records the fix as a fixup of that commit.',
			validator: 'gitCommand',
			args: { sub: 'commit', has: ['--fixup'] },
			placeholder: 'git ...',
			sample: 'git commit --fixup a1b2c3d',
			wrong: 'git commit -m "fix typo"'
		},
		{
			after: 'Git writes a commit whose subject starts with `fixup!`',
			k: 'input',
			title: 'Check: fold the fixups in',
			prompt: 'Your branch started from main. Type the command that folds every fixup commit into its target.',
			validator: 'gitCommand',
			args: { sub: 'rebase', has: ['--autosquash'] },
			placeholder: 'git ...',
			sample: 'git rebase -i --autosquash main',
			wrong: 'git rebase -i main'
		},
		{
			after: '**2. Squash the last few commits into one.**',
			k: 'input',
			title: 'Check: squash the last three commits',
			prompt: 'Type the command that moves the branch back three commits and keeps their changes staged.',
			validator: 'gitCommand',
			args: { sub: 'reset', has: ['--soft', 'HEAD~3'] },
			placeholder: 'git ...',
			sample: 'git reset --soft HEAD~3',
			wrong: 'git reset --hard HEAD~3'
		}
	],
	'modules/m07-team-practices/7-7-wikis-and-citation-files': [
		{
			after: 'A minimal file needs four keys',
			k: 'input',
			title: 'Check: a CITATION.cff that parses',
			prompt: 'Write a minimal CITATION.cff: cff-version, message, title and one author. It must be valid YAML (spaces, no tabs).',
			validator: 'yaml',
			args: {},
			placeholder: 'cff-version: 1.2.0\nmessage: ...',
			sample: 'cff-version: 1.2.0\nmessage: "If you use this project, please cite it."\ntitle: "Cafe site"\nauthors:\n  - family-names: Example\n    given-names: Sam',
			wrong: 'cff-version: 1.2.0\nauthors:\n\t- Sam'
		}
	]
};
