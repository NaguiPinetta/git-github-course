# TASK-03 · Hands-on checks: engine, local checker, tests

**Mode:** Claude implements directly.

## Why
Owner addition, relayed on 2026-12-14 by the {ops-notes} session that coordinates the university courses: every
hands-on exercise needs an automatic check ("syntax validation or something that allows running or checking
results on hands-on (basic) testing"), at three levels. Added to the approved proposal (version 2,
{proposal}). The Docker, API Design and Python courses use the same plan.

## Scope
- `app/src/lib/check/`: one self-contained component, no imports from the rest of the app, so it can move to a
  shared engine. Plain ES modules, usable in the browser, in Node and in tests.
  - `text.js` — browser-level validators, pure functions returning `{ ok, messages[] }`:
    git command shape (subcommand known, flags known for that subcommand, quoting), `.gitignore` pattern tester
    (which paths a pattern list ignores, following Git's rules for `*`, `**`, `?`, `[]`, leading and trailing
    `/`, `!`), commit message rules (subject length, blank line, no trailing period, optional Conventional
    Commits), branch-name rules, YAML (through the `yaml` package) and GitHub Actions workflow structure
    (`on`, `jobs`, `runs-on`, `steps`, `uses` pinned to a version or SHA, five-field cron).
  - `repo.js` — local-level checks over a `git(args) → stdout` function: branch exists, current branch,
    detached HEAD, commit count, last message, file tracked, file ignored, staged/unstaged state, stash count,
    tag exists and is annotated, remote URL, upstream set, ahead/behind, merge commit present, linear history,
    no conflict markers, hook executable.
  - `exercises.js` — the registry: exercise id (lesson number, for example `1.2`) → practice folder, list of
    checks with a hint each, and two fixtures (`good`, `bad`) as shell command lists.
- `practice/check.mjs` — the learner's command: `node ~/git-github-course/practice/check.mjs 1.2 [--dir path]`.
  Runs `git` locally only, prints one line per check with ✓ or ✗ and the hint, exits 0 on all pass, 1 otherwise.
  Needs Node 18 or later (Lesson 0.3 adds it to the setup).
- Browser: a `checkbox`-free "Check it" card: the Try it card gets a text area and a Check button when the
  lesson has a browser check registered (`EXERCISES` in `app/src/lib/exercises.js`, kind `input`).
- Tests: `app/test/check.test.js` builds the good and bad fixture repos for every registered exercise in a temp
  folder and asserts pass and fail; unit tests for every text validator with a correct and a wrong input.
- Checks for the lessons that exist when this lands (Module 0–2); later waves add theirs in the same TASK as
  their lessons. Lessons get a "Check your work" line at the end of Try it, before "What you should see".
- Style guide and AGENTS.md updated so module agents write checks with fixtures.

## Dependencies
`yaml` (npm, MIT, no dependencies) for YAML parsing in the browser and in Node. Installed from the npm registry
like the app's other packages.

## Not in scope
Running code in the browser (no Git in the browser), network calls of any kind, checks for GitHub-side state.

## Done when
`npm test` passes with a good and a bad fixture per exercise; `node practice/check.mjs 1.2 --dir <a good repo>`
prints all ✓ and exits 0, and on a bad repo prints ✗ with hints and exits 1; the app builds.
