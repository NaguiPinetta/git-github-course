# Checks component

Automatic checks for hands-on exercises, at three levels. Self-contained: nothing here imports the rest of the
app, so this folder can move into a shared engine for all courses.

| File | Level | What it does |
|---|---|---|
| `text.js` | 1 · browser | Pure validators for what a learner types: git command shape, `gh` command shape (`ghCommand`; `args.sub` is e.g. `'pr create'`, `args.multi` allows one command per line), `.gitignore` patterns, commit messages, branch names, YAML, GitHub Actions workflows, Dependabot files, CODEOWNERS, Markdown sections. Each returns `{ ok, messages }`. |
| `repo.js` | 2 · local | Facts about a real repository, over one function `git(args) -> stdout`. Local Git only, no network. |
| `modules/mNN.js` | both | The exercises of one module: `local` (checked by `practice/check.mjs`) and `browser` (cards in the app). |
| `index.js` | | Collects the modules and runs a local exercise. |
| `../../../test/check.test.js` | 3 · tests | Builds each exercise's `good` and `bad` fixture repos and proves the checks pass one and fail the other; unit tests for every validator. |

## A local exercise (`modules/mNN.js`)

```js
export const local = {
	'1.2': {
		title: 'Lesson 1.2 · Working directory, staging area and commits',
		dir: 'first-repo',                 // folder under ~/git-practice/
		checks: [
			{ name: 'Two commits', test: (r, git) => r.commitCount(git) >= 2, hint: 'Commit notes.md twice (steps 3 and 5).' },
			{ name: 'todo.md not committed', test: (r, git) => !r.tracked(git, 'todo.md'), hint: 'Step 6 unstages todo.md.' }
		],
		fixtures: {
			// shell commands run with the temp practice root as the working folder;
			// $COURSE is the course repo, so fixtures can call practice scripts
			good: ['git init -q first-repo', 'cd first-repo && echo a > notes.md && git add notes.md && git commit -qm one', '...'],
			bad:  ['git init -q first-repo']
		}
	}
};
```

`test(r, git, ctx)` gets `r` (the helpers in `repo.js`), `git(args)` (runs in the exercise folder, throws on
failure) and `ctx` with `dir`, `exists(path)`, `readFile(path)`, `isExecutable(path)` and `text` (the
validators). Keep each check to one fact and give a hint that says which step to redo.

## A browser exercise

```js
export const browser = {
	'modules/m01-repository-basics/1-4-ignoring-files-with-gitignore': [
		{ after: '<text from the reading card it follows>', k: 'input', title: 'Check: your patterns',
		  prompt: 'Write patterns that ignore every .log file and the build folder, but keep keep.log.',
		  validator: 'gitignore', args: { ignore: ['app.log', 'build/out.js'], keep: ['keep.log'] },
		  placeholder: '*.log', sample: '*.log\n!keep.log\nbuild/' }
	]
};
```

`sample` is a correct answer; the tests run every browser exercise's sample through its validator and expect a
pass. `validator` is a name in `text.js` `VALIDATORS`; `args` is its second argument.
