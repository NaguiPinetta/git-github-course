// Checks for Module 10. Format: see ../README.md.
// The hook checks run the learner's hooks for real, on good and bad input, in a throw-away repository
// under the system temp folder. They need Node's own modules, so they are fetched at run time with
// process.getBuiltinModule (Node 22 and later; the local checker is the only place that runs them).

const builtin = (name) => {
	const get = globalThis.process?.getBuiltinModule;
	if (!get) throw new Error('this check needs Node 22 or later (node --version)');
	return get.call(globalThis.process, name);
};

// Mode of a committed file ("100755" is executable), or "" when it is not committed.
const modeOf = (git, path) => { try { return git(['ls-files', '-s', '--', path]).split(/\s/)[0]; } catch { return ''; } };
// The repository's own core.hooksPath (a global setting does not count).
const hooksPath = (git) => { try { return git(['config', '--local', '--get', 'core.hooksPath']).trim(); } catch { return ''; } };
const lsRemoteTags = (git) => { try { return git(['ls-remote', '--tags', 'origin']); } catch { return ''; } };
const hookIsReady = (r, git, name) => r.tracked(git, `.githooks/${name}`) && modeOf(git, `.githooks/${name}`) === '100755';

/**
 * Run one of the learner's hooks in a new temporary repository and return its exit status.
 * opts.files: { name: text | Buffer } staged in the temp repository first (for pre-commit)
 * opts.message: text written to a file whose name is passed as the first argument (for commit-msg)
 * opts.args / opts.input: arguments and standard input (for pre-push and post-checkout)
 * Returns null when the hook file is missing.
 */
function runHook(ctx, name, opts = {}) {
	const fs = builtin('node:fs'), os = builtin('node:os'), path = builtin('node:path'), cp = builtin('node:child_process');
	const hook = path.join(ctx.dir, '.githooks', name);
	if (!fs.existsSync(hook)) return null;
	const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gg-hook-'));
	const env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' };
	for (const k of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE']) delete env[k];
	const run = (cmd, args, extra = {}) => cp.spawnSync(cmd, args, { cwd: tmp, env, encoding: 'utf8', ...extra });
	try {
		run('git', ['init', '-q']);
		let args = opts.args || [];
		if (opts.files) {
			for (const [f, body] of Object.entries(opts.files)) fs.writeFileSync(path.join(tmp, f), body);
			run('git', ['add', '-A']);
		}
		if (opts.message !== undefined) { fs.writeFileSync(path.join(tmp, 'msg.txt'), opts.message); args = [path.join(tmp, 'msg.txt')]; }
		const res = run('sh', [hook, ...args], { input: opts.input ?? '' });
		return res.status;
	} finally {
		fs.rmSync(tmp, { recursive: true, force: true });
	}
}

const CONVENTIONAL = /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([^)]+\))?!?: \S/;
const ZERO = '0000000000000000000000000000000000000000';
const SHA = '1234567890123456789012345678901234567890';

// Shell fixtures
const RELEASE_TAGS = [
	'bash "$COURSE/practice/m10-release-lab.sh"',
	'cd release-lab/app && git tag v0.9-test && git tag -a v1.0.0 -m "First public version: menu and opening hours" HEAD~3 && git tag -a v1.1.0 -m "Add tea and bank holidays" && git push -q origin v1.0.0 && git push -q --follow-tags',
	'cd release-lab/app && echo "- Free parking behind the cafe" >> hours.md && git commit -qam "feat: add parking info" && git tag -a v1.2.0 -m "Add parking info" && git push -q --follow-tags && git push -q --tags && git tag -d v0.9-test >/dev/null && git push -q origin --delete v0.9-test'
];
const HOOKS_LAB = 'bash "$COURSE/practice/m10-hooks-lab.sh"';
const KIT = '"$COURSE/course/kit/files/hooks';

export const local = {
	'10.1': {
		title: 'Lesson 10.1 · Tags',
		dir: 'release-lab/app',
		checks: [
			{ name: 'v1.0.0 is an annotated tag', test: (r, git) => r.tagAnnotated(git, 'v1.0.0'), hint: 'Step 3: git tag -a v1.0.0 -m "..." HEAD~3. Without -a (and a message) the tag is lightweight.' },
			{ name: 'v1.0.0 points at "fix: correct the Sunday closing time"', test: (r, git) => r.subject(git, 'v1.0.0') === 'fix: correct the Sunday closing time', hint: 'Step 3: name the older commit at the end of the command; HEAD~3 is three commits before the newest.' },
			{ name: 'v1.0.0 has a message', test: (r, git) => git(['for-each-ref', '--format=%(contents:subject)', 'refs/tags/v1.0.0']).trim().length > 0 && r.tagAnnotated(git, 'v1.0.0'), hint: 'Step 3: -m "First public version: menu and opening hours" gives the tag its message.' },
			{ name: 'v1.1.0 is annotated and on "fix: list bank holidays"', test: (r, git) => r.tagAnnotated(git, 'v1.1.0') && r.subject(git, 'v1.1.0') === 'fix: list bank holidays', hint: 'Step 4: run git tag -a v1.1.0 -m "Add tea and bank holidays" before you make the parking commit.' },
			{ name: 'v1.2.0 is annotated and on "feat: add parking info"', test: (r, git) => r.tagAnnotated(git, 'v1.2.0') && r.subject(git, 'v1.2.0') === 'feat: add parking info', hint: 'Step 6: commit "feat: add parking info" first, then git tag -a v1.2.0 -m "Add parking info".' },
			{ name: 'The remote has v1.0.0, v1.1.0 and v1.2.0', test: (r, git) => ['v1.0.0', 'v1.1.0', 'v1.2.0'].every((t) => lsRemoteTags(git).includes('refs/tags/' + t + '\n') || lsRemoteTags(git).includes('refs/tags/' + t + '^')), hint: 'Steps 5 and 6: git push origin v1.0.0, then git push --follow-tags. Check with git ls-remote --tags origin.' },
			{ name: 'v0.9-test is gone, here and on the remote', test: (r, git) => !r.tagExists(git, 'v0.9-test') && !lsRemoteTags(git).includes('v0.9-test'), hint: 'Step 7: git tag -d v0.9-test and git push origin --delete v0.9-test.' }
		],
		fixtures: {
			good: RELEASE_TAGS,
			bad: [
				'bash "$COURSE/practice/m10-release-lab.sh"',
				'cd release-lab/app && git tag v1.0.0 && git tag v0.9-test'
			]
		}
	},
	'10.2': {
		title: 'Lesson 10.2 · GitHub Releases',
		dir: 'release-lab/app',
		checks: [
			{ name: 'The tags v1.0.0 and v1.2.0 exist', test: (r, git) => r.tagExists(git, 'v1.0.0') && r.tagExists(git, 'v1.2.0'), hint: 'Redo Lesson 10.1 first: the notes cover the commits between these two tags.' },
			{ name: 'RELEASE_NOTES.md exists', test: (r, git, ctx) => ctx.exists('RELEASE_NOTES.md'), hint: 'Step 2: write RELEASE_NOTES.md in ~/git-practice/release-lab/app.' },
			{ name: 'It has a title that names 1.2.0 and the sections New and Fixed', test: (r, git, ctx) => { const t = ctx.readFile('RELEASE_NOTES.md'); return /^#\s+.*1\.2\.0/m.test(t) && ctx.text.markdownSections(t, ['New', 'Fixed']).ok; }, hint: 'Step 2: "# Version 1.2.0", then "## New" and "## Fixed" headings.' },
			{ name: 'It names the tea, the parking and the bank holidays', test: (r, git, ctx) => { const t = ctx.readFile('RELEASE_NOTES.md'); return /tea/i.test(t) && /parking|park/i.test(t) && /bank holiday/i.test(t); }, hint: 'Step 1 lists the changes: tea on the menu, parking information, bank holidays. Say each in words a customer understands.' },
			{ name: 'It leaves out commit prefixes and the internal README commit', test: (r, git, ctx) => { const t = ctx.readFile('RELEASE_NOTES.md'); return !/\b(feat|fix|docs|chore)(\([^)]*\))?:/.test(t) && !/README/.test(t); }, hint: 'Release notes are for users: write "Tea is on the menu", not "feat: add tea to the menu", and leave the docs commit out.' }
		],
		fixtures: {
			good: [
				...RELEASE_TAGS,
				'cd release-lab/app && printf "# Version 1.2.0\\n\\n## New\\n- Tea is on the menu.\\n- The opening hours page shows where to park.\\n\\n## Fixed\\n- Bank holidays are now listed.\\n\\n## Upgrade notes\\nNothing to do.\\n" > RELEASE_NOTES.md'
			],
			bad: [
				...RELEASE_TAGS,
				'cd release-lab/app && printf "# Release\\n- feat: add parking info\\n- docs: add a README\\n" > RELEASE_NOTES.md'
			]
		}
	},
	'10.3': {
		title: 'Lesson 10.3 · Git hooks: what, why, client and server',
		dir: 'hooks-lab/work',
		checks: [
			{ name: '.githooks/pre-commit is committed', test: (r, git) => r.tracked(git, '.githooks/pre-commit'), hint: 'Step 5: git add .githooks, then commit it.' },
			{ name: 'It is committed with the executable mode (100755)', test: (r, git) => modeOf(git, '.githooks/pre-commit') === '100755', hint: 'Step 2: chmod +x .githooks/pre-commit before git add. On Windows: git update-index --chmod=+x .githooks/pre-commit.' },
			{ name: 'core.hooksPath is .githooks in this repository', test: (r, git) => hooksPath(git) === '.githooks', hint: 'Step 3: git config core.hooksPath .githooks (without --global).' },
			{ name: 'The hooks folder was pushed to origin/main', test: (r, git) => r.fileAt(git, 'origin/main', '.githooks/pre-commit').length > 0, hint: 'Step 5: git push after committing the folder.' },
			{ name: 'The teammate clone has the hook file', test: (r, git, ctx) => ctx.exists('../teammate/.githooks/pre-commit'), hint: 'Step 5: git clone ../origin.git ../teammate, after the push.' },
			{ name: 'The teammate clone does not have the setting', test: (r, git, ctx) => { if (!ctx.exists('../teammate/.git')) return false; try { git(['-C', '../teammate', 'config', '--local', '--get', 'core.hooksPath']); return false; } catch { return true; } }, hint: 'The setting is never cloned. If you set it in teammate, that is fine for real work, but this step shows that a fresh clone starts without it.' }
		],
		fixtures: {
			good: [
				HOOKS_LAB,
				'cd hooks-lab/work && mkdir .githooks && printf \'#!/bin/sh\\necho "pre-commit: hello from the hook"\\nexit 0\\n\' > .githooks/pre-commit && chmod +x .githooks/pre-commit && git config core.hooksPath .githooks && git add .githooks && git commit -qm "chore: share the hooks folder" && git push -q',
				'cd hooks-lab && git clone -q origin.git teammate'
			],
			bad: [
				HOOKS_LAB,
				'cd hooks-lab/work && mkdir .githooks && printf \'#!/bin/sh\\nexit 0\\n\' > .githooks/pre-commit && git add .githooks && git commit -qm "chore: add a hook"'
			]
		}
	},
	'10.4': {
		title: 'Lesson 10.4 · pre-commit and commit-msg hooks',
		dir: 'hooks-lab/work',
		checks: [
			{ name: 'pre-commit and commit-msg are committed and executable', test: (r, git) => hookIsReady(r, git, 'pre-commit') && hookIsReady(r, git, 'commit-msg'), hint: 'Step 2: chmod +x both files, then step 6: git add .githooks and commit.' },
			{ name: 'core.hooksPath is .githooks', test: (r, git) => hooksPath(git) === '.githooks', hint: 'Lesson 10.3 step 3: git config core.hooksPath .githooks.' },
			{ name: 'commit-msg accepts "feat(menu): add tea prices"', test: (r, git, ctx) => runHook(ctx, 'commit-msg', { message: 'feat(menu): add tea prices\n\nThe menu had no tea.\n' }) === 0, hint: 'Step 2: the pattern must allow type, optional (scope), a colon and a description.' },
			{ name: 'commit-msg refuses "updated stuff"', test: (r, git, ctx) => { const s = runHook(ctx, 'commit-msg', { message: 'updated stuff\n' }); return s !== null && s !== 0; }, hint: 'Step 2: when the subject does not match, the hook must run exit 1.' },
			{ name: 'commit-msg refuses a subject over 72 characters', test: (r, git, ctx) => { const s = runHook(ctx, 'commit-msg', { message: 'feat: ' + 'x'.repeat(70) + '\n' }); return s !== null && s !== 0; }, hint: 'Step 2: the last block of the hook checks ${#subject} against 72.' },
			{ name: 'pre-commit lets a clean file through', test: (r, git, ctx) => runHook(ctx, 'pre-commit', { files: { 'notes.md': '- Stand-up at 9:30\n' } }) === 0, hint: 'Step 1: the hook must end with exit $status, and status stays 0 when nothing is wrong.' },
			{ name: 'pre-commit stops a line with DO NOT COMMIT', test: (r, git, ctx) => { const s = runHook(ctx, 'pre-commit', { files: { 'scratch.md': 'TODO: DO NOT COMMIT this line\n' } }); return s !== null && s !== 0; }, hint: 'Step 1: the marker is the capital letters DO NOT COMMIT; search the added lines (starting with +) for it.' },
			{ name: 'pre-commit stops a merge conflict marker', test: (r, git, ctx) => { const s = runHook(ctx, 'pre-commit', { files: { 'conflict.md': '<<<<<<< HEAD\nours\n=======\ntheirs\n>>>>>>> other\n' } }); return s !== null && s !== 0; }, hint: 'Step 1: look for added lines that start with seven < or seven >.' },
			{ name: 'pre-commit stops a file over 1 MB', test: (r, git, ctx) => { const s = runHook(ctx, 'pre-commit', { files: { 'big.bin': Buffer.alloc(1200000, 1) } }); return s !== null && s !== 0; }, hint: 'Step 1: git cat-file -s ":$f" gives the staged size in bytes; 1 MB is 1048576.' },
			{ name: 'scratch.md, conflict.md and big.bin were never committed', test: (r, git) => ['scratch.md', 'conflict.md', 'big.bin'].every((f) => !r.tracked(git, f)), hint: 'Step 5: after each refused commit run git restore --staged <file>. If one got committed, undo it with git revert.' },
			{ name: 'Every commit subject follows Conventional Commits', test: (r, git) => r.subjects(git, 'HEAD', 100).every((s) => CONVENTIONAL.test(s)), hint: 'Step 4: the bad message "updated stuff" must be refused, and every commit needs "type: description".' }
		],
		fixtures: {
			good: [
				HOOKS_LAB,
				`cd hooks-lab/work && mkdir .githooks && cp ${KIT}/pre-commit" ${KIT}/commit-msg" .githooks/ && git config core.hooksPath .githooks && git add .githooks && git commit -qm "chore: add pre-commit and commit-msg hooks" && echo "TODO: DO NOT COMMIT" > scratch.md`
			],
			bad: [
				HOOKS_LAB,
				'cd hooks-lab/work && mkdir .githooks && printf \'#!/bin/sh\\nexit 0\\n\' > .githooks/pre-commit && cp .githooks/pre-commit .githooks/commit-msg && git add .githooks && git commit -qm "updated stuff"'
			]
		}
	},
	'10.5': {
		title: 'Lesson 10.5 · pre-push, post-checkout and post-update hooks',
		dir: 'hooks-lab/work',
		checks: [
			{ name: 'pre-push and post-checkout are committed and executable', test: (r, git) => hookIsReady(r, git, 'pre-push') && hookIsReady(r, git, 'post-checkout'), hint: 'Steps 1 and 2: write both files, chmod +x them, git add .githooks and commit.' },
			{ name: 'core.hooksPath is .githooks', test: (r, git) => hooksPath(git) === '.githooks', hint: 'Lesson 10.3 step 3: git config core.hooksPath .githooks.' },
			{ name: 'pre-push refuses a push to refs/heads/main', test: (r, git, ctx) => { const s = runHook(ctx, 'pre-push', { args: ['origin', 'git@example.com:team/project.git'], input: `refs/heads/main ${SHA} refs/heads/main ${SHA}\n` }); return s !== null && s !== 0; }, hint: 'Step 1: read the lines on standard input; when remote_ref is refs/heads/main, run exit 1.' },
			{ name: 'pre-push lets a feature branch through', test: (r, git, ctx) => runHook(ctx, 'pre-push', { args: ['origin', 'git@example.com:team/project.git'], input: `refs/heads/feature/12-retro ${SHA} refs/heads/feature/12-retro ${ZERO}\n` }) === 0, hint: 'Step 1: only main (and master) are refused; the hook must end with status 0 for other branches.' },
			{ name: 'post-checkout stays quiet and succeeds on a file checkout', test: (r, git, ctx) => runHook(ctx, 'post-checkout', { args: [SHA, SHA, '0'] }) === 0, hint: 'Step 2: start with [ "$3" = "1" ] || exit 0, so it only reacts to a branch switch.' },
			{ name: 'The server has an executable post-update hook', test: (r, git, ctx) => ctx.exists('../origin.git/hooks/post-update') && ctx.isExecutable('../origin.git/hooks/post-update'), hint: 'Step 5: write ../origin.git/hooks/post-update and chmod +x it.' },
			{ name: 'The server log shows a push', test: (r, git, ctx) => ctx.exists('../origin.git/push-log.txt') && /refs\/heads\/\S+/.test(ctx.readFile('../origin.git/push-log.txt')), hint: 'Step 5: push a branch after the hook is in place: git push origin feature/12-retro:feature/13-demo.' },
			{ name: 'A feature branch is on the remote', test: (r, git) => /refs\/heads\/feature\//.test(git(['ls-remote', '--heads', 'origin'])), hint: 'Step 3: git push -u origin feature/12-retro.' }
		],
		fixtures: {
			good: [
				HOOKS_LAB,
				`cd hooks-lab/work && mkdir .githooks && cp ${KIT}/pre-push" .githooks/ && cat > .githooks/post-checkout <<'EOF'
#!/bin/sh
[ "$3" = "1" ] || exit 0
echo "post-checkout: you are now on $(git branch --show-current)"
EOF
chmod +x .githooks/post-checkout && git config core.hooksPath .githooks && git add .githooks && git commit -qm "chore: add pre-push and post-checkout hooks"`,
				`cd hooks-lab && cat > origin.git/hooks/post-update <<'EOF'
#!/bin/sh
for ref in "$@"; do echo "$ref" >> push-log.txt; done
EOF
chmod +x origin.git/hooks/post-update`,
				'cd hooks-lab/work && git switch -q -c feature/12-retro && echo "- Retro on Fridays" >> notes.md && git commit -qam "docs: add the retro again" && git push -q -u origin feature/12-retro && git push -q origin feature/12-retro:feature/13-demo'
			],
			bad: [
				HOOKS_LAB,
				'cd hooks-lab/work && mkdir .githooks && printf \'#!/bin/sh\\nexit 0\\n\' > .githooks/pre-push && chmod +x .githooks/pre-push && git add .githooks && git commit -qm "chore: add a pre-push hook"'
			]
		}
	},
	'10.6': {
		title: 'Lesson 10.6 · Patches and submodules',
		dir: 'patch-lab/app',
		checks: [
			{
				name: 'A patch file made by git format-patch exists in ../patches',
				test: (r, git, ctx) => { const fs = builtin('node:fs'), path = builtin('node:path'); const d = path.join(ctx.dir, '..', 'patches'); return fs.existsSync(d) && fs.readdirSync(d).some((f) => f.endsWith('.patch') && /^Subject: \[PATCH\] fix: correct the coffee price/m.test(fs.readFileSync(path.join(d, f), 'utf8'))); },
				hint: 'Step 1: git format-patch -1 -o ../patches, run in app after committing "fix: correct the coffee price".'
			},
			{ name: 'app-copy has the fix as a commit, applied with git am', test: (r, git) => git(['-C', '../app-copy', 'log', '--format=%s']).split('\n').includes('fix: correct the coffee price'), hint: 'Step 2: in app-copy run git am ../patches/0001-fix-correct-the-coffee-price.patch.' },
			{ name: 'No git am is left half-done in app-copy', test: (r, git, ctx) => !ctx.exists('../app-copy/.git/rebase-apply'), hint: 'If git am stopped, fix the files and run git am --continue, or git am --abort.' },
			{ name: '../cake.patch exists and app-copy has the cake in a commit', test: (r, git, ctx) => ctx.exists('../cake.patch') && /Cake 3\.50/.test(git(['-C', '../app-copy', 'show', 'HEAD:menu.md'])), hint: 'Steps 3 and 4: git diff > ../cake.patch in app; then git apply ../cake.patch and git commit -am "feat: add cake to the menu" in app-copy.' },
			{ name: 'app-copy has nothing left uncommitted', test: (r, git) => git(['-C', '../app-copy', 'status', '--porcelain']).trim() === '', hint: 'Step 4: commit the applied change with git commit -am.' },
			{ name: '.gitmodules registers libs/library', test: (r, git) => /path = libs\/library/.test(r.fileAt(git, 'HEAD', '.gitmodules')), hint: 'Step 5: git -c protocol.file.allow=always submodule add ../library libs/library, then commit.' },
			{ name: 'libs/library is a gitlink (mode 160000)', test: (r, git) => /^160000 commit /.test(git(['ls-tree', 'HEAD', 'libs/library'])), hint: 'Step 5: commit after git submodule add, so the pinned commit is recorded.' },
			{ name: 'The pin is the newest commit of the library', test: (r, git) => git(['ls-tree', 'HEAD', 'libs/library']).split(/\s+/)[2] === git(['-C', '../library', 'rev-parse', 'HEAD']).trim(), hint: 'Step 7: commit in library, then in app run git submodule update --remote libs/library, git add libs/library and commit.' },
			{
				name: 'app-clone has the library checked out at the pinned commit',
				test: (r, git, ctx) => ctx.exists('../app-clone/libs/library/greet.txt') && git(['-C', '../app-clone/libs/library', 'rev-parse', 'HEAD']).trim() === git(['ls-tree', 'HEAD', 'libs/library']).split(/\s+/)[2],
				hint: 'Steps 6 and 7: clone with --recurse-submodules, and after git pull run git submodule update --init --recursive in app-clone.'
			}
		],
		fixtures: {
			good: [
				'bash "$COURSE/practice/m10-patch-lab.sh"',
				'cd patch-lab/app && printf -- "- Coffee 2.80\\n- Tea 2.00\\n" > menu.md && git commit -qam "fix: correct the coffee price" && git format-patch -1 -o ../patches >/dev/null',
				'cd patch-lab/app-copy && git am -q ../patches/0001-fix-correct-the-coffee-price.patch',
				'cd patch-lab/app && echo "- Cake 3.50" >> menu.md && git diff > ../cake.patch && git restore menu.md',
				'cd patch-lab/app-copy && git apply ../cake.patch && git commit -qam "feat: add cake to the menu"',
				'cd patch-lab/app && git -c protocol.file.allow=always submodule add -q ../library libs/library && git commit -qm "chore: add the library as a submodule"',
				'cd patch-lab && git -c protocol.file.allow=always clone -q --recurse-submodules app app-clone',
				'cd patch-lab/library && echo Goodbye >> greet.txt && git commit -qam "feat: add the goodbye"',
				'cd patch-lab/app && git -c protocol.file.allow=always submodule update -q --remote libs/library && git add libs/library && git commit -qm "chore: update the library"',
				'cd patch-lab/app-clone && git pull -q && git -c protocol.file.allow=always submodule update -q --init --recursive'
			],
			bad: [
				'bash "$COURSE/practice/m10-patch-lab.sh"',
				'cd patch-lab/app && printf -- "- Coffee 2.80\\n- Tea 2.00\\n" > menu.md && git commit -qam "fix: correct the coffee price"'
			]
		}
	}
};

export const browser = {
	'modules/m10-tags-releases-and-hooks/10-1-tags': [
		{
			after: 'Add a commit name at the end to tag an older commit',
			k: 'input',
			title: 'Check: tag an older commit',
			prompt: 'Type the command that gives the commit HEAD~3 an annotated tag called v1.0.0 with the message "First release".',
			validator: 'gitCommand',
			args: { sub: 'tag', has: ['-a', 'v1.0.0', '-m', 'HEAD~3'] },
			placeholder: 'git ...',
			sample: 'git tag -a v1.0.0 -m "First release" HEAD~3',
			wrong: 'git tag v1.0.0 HEAD~3'
		},
		{
			after: 'sends one tag. This is the safest',
			k: 'input',
			title: 'Check: push one tag',
			prompt: 'Type the command that sends only the tag v1.2.0 to origin.',
			validator: 'gitCommand',
			args: { sub: 'push', has: ['origin', 'v1.2.0'], not: ['--tags'] },
			placeholder: 'git ...',
			sample: 'git push origin v1.2.0',
			wrong: 'git push --tags'
		},
		{
			after: 'To remove it on the remote too, run',
			k: 'input',
			title: 'Check: delete a tag on the remote',
			prompt: 'The tag v0.9-test was pushed by mistake. Type the command that deletes it on origin.',
			validator: 'gitCommand',
			args: { sub: 'push', has: ['origin', '--delete', 'v0.9-test'] },
			placeholder: 'git ...',
			sample: 'git push origin --delete v0.9-test',
			wrong: 'git tag -d v0.9-test'
		}
	],
	'modules/m10-tags-releases-and-hooks/10-2-github-releases': [
		{
			after: 'Whichever you choose, write what a user notices',
			k: 'input',
			title: 'Check: release notes for users',
			prompt: 'Write release notes for version 1.2.0: a title line, a New section and a Fixed section, each with one point in plain words.',
			validator: 'markdownSections',
			args: ['New', 'Fixed'],
			placeholder: '# Version 1.2.0',
			sample: '# Version 1.2.0\n\n## New\n- Tea is on the menu.\n\n## Fixed\n- Bank holidays are now listed.\n',
			wrong: '- feat: add tea to the menu\n- fix: list bank holidays\n'
		},
		{
			after: 'The command line does the same.',
			k: 'input',
			title: 'Check: the start of RELEASING.md',
			prompt: 'Start the team release page: a title line and the sections Before you release, Choose the version, Tag, Publish the release and After the release.',
			validator: 'markdownSections',
			args: ['Before you release', 'Choose the version', 'Tag', 'Publish the release', 'After the release'],
			placeholder: '# Releasing our project',
			sample: '# Releasing our project\n\n## Before you release\n- [ ] main is green\n\n## Choose the version\nvMAJOR.MINOR.PATCH\n\n## Tag\ngit tag -a vX.Y.Z -m "..."\n\n## Publish the release\nDraft, review, publish.\n\n## After the release\nTell the team.\n',
			wrong: '# Releasing\n\n## Tag\ngit tag -a vX.Y.Z -m "..."\n'
		}
	],
	'modules/m10-tags-releases-and-hooks/10-3-git-hooks-what-why-client-and-server': [
		{
			after: 'tells Git where to look for hooks',
			k: 'input',
			title: 'Check: point Git at the shared hooks',
			prompt: 'Type the command that makes this repository (not every repository on your computer) read its hooks from the folder .githooks.',
			validator: 'gitCommand',
			args: { sub: 'config', has: ['core.hooksPath', '.githooks'], not: ['--global'] },
			placeholder: 'git ...',
			sample: 'git config core.hooksPath .githooks',
			wrong: 'git config --global core.hooksPath .githooks'
		},
		{
			after: 'It is meant for an emergency',
			k: 'input',
			title: 'Check: skip the hooks once',
			prompt: 'Type the command that commits with the message "chore: quick fix" and skips pre-commit and commit-msg.',
			validator: 'gitCommand',
			args: { sub: 'commit', has: ['--no-verify', '-m'] },
			placeholder: 'git ...',
			sample: 'git commit --no-verify -m "chore: quick fix"',
			wrong: 'git commit -m "chore: quick fix"'
		}
	],
	'modules/m10-tags-releases-and-hooks/10-4-pre-commit-and-commit-msg-hooks': [
		{
			after: 'A pattern for it:',
			k: 'input',
			title: 'Check: a subject the hook accepts',
			prompt: 'Write a commit subject that follows the pattern: a type, a scope in brackets, a colon and a description.',
			validator: 'commitMessage',
			args: { conventional: true },
			placeholder: 'type(scope): description',
			sample: 'feat(menu): add tea prices',
			wrong: 'updated stuff'
		},
		{
			after: 'lists the staged files that are added, copied or modified',
			k: 'input',
			title: 'Check: list the staged files',
			prompt: 'Type the command a pre-commit hook uses to list the names of the staged files that are added, copied or modified (not deleted).',
			validator: 'gitCommand',
			args: { sub: 'diff', has: ['--cached', '--name-only', '--diff-filter=ACM'] },
			placeholder: 'git ...',
			sample: 'git diff --cached --name-only --diff-filter=ACM',
			wrong: 'git diff --name-only'
		}
	],
	'modules/m10-tags-releases-and-hooks/10-5-pre-push-post-checkout-and-post-update-hooks': [
		{
			after: 'So the pair works like this',
			k: 'input',
			title: 'Check: push without the hook',
			prompt: 'In an emergency you must push the branch feature/12-retro to origin and skip the pre-push hook. Type the command.',
			validator: 'gitCommand',
			args: { sub: 'push', has: ['--no-verify', 'origin', 'feature/12-retro'] },
			placeholder: 'git ...',
			sample: 'git push --no-verify origin feature/12-retro',
			wrong: 'git push origin feature/12-retro'
		}
	],
	'modules/m10-tags-releases-and-hooks/10-6-patches-and-submodules': [
		{
			after: 'writes the last commit as a file like',
			k: 'input',
			title: 'Check: save the last commit as a patch',
			prompt: 'Type the command that writes the last commit as a patch file into the folder ../patches.',
			validator: 'gitCommand',
			args: { sub: 'format-patch', has: ['-1', '-o', '../patches'] },
			placeholder: 'git ...',
			sample: 'git format-patch -1 -o ../patches',
			wrong: 'git diff > ../patches/x.patch'
		},
		{
			after: 'clones the project and every submodule in one go',
			k: 'input',
			title: 'Check: clone with submodules',
			prompt: 'Type the command that clones https://example.com/team/app.git together with its submodules.',
			validator: 'gitCommand',
			args: { sub: 'clone', has: ['--recurse-submodules', 'https://example.com/team/app.git'] },
			placeholder: 'git ...',
			sample: 'git clone --recurse-submodules https://example.com/team/app.git',
			wrong: 'git clone https://example.com/team/app.git'
		},
		{
			after: 'If you cloned without it, the submodule folders are empty.',
			k: 'input',
			title: 'Check: fill the submodule folders',
			prompt: 'You cloned without --recurse-submodules and libs/library is empty. Type the command that sets up and checks out every submodule, including nested ones.',
			validator: 'gitCommand',
			args: { sub: 'submodule', has: ['update', '--init', '--recursive'] },
			placeholder: 'git ...',
			sample: 'git submodule update --init --recursive',
			wrong: 'git submodule update'
		}
	]
};
