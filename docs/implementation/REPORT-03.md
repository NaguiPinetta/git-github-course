# REPORT-03 · Hands-on checks

## Done
- `app/src/lib/check/` (self-contained, README inside): `text.js` (browser validators: git command shape,
  `.gitignore` matcher, commit messages and Conventional Commits, branch names, YAML, Actions workflows with
  cron and pinning, Dependabot, CODEOWNERS, Markdown sections), `repo.js` (offline repo facts over a
  `git(args)` function), `modules/mNN.js` (per-module exercises), `index.js`.
- `practice/check.mjs`: `node ~/git-github-course/practice/check.mjs <lesson> [--dir]`, `--list`; local git only,
  ✓/✗ with hints, exit 0/1; works without `npm install` except for checks that need YAML.
- App: "Check it" card (`CheckInput.svelte`) placed after the reading card named by `after`.
- `app/test/check.test.js`: builds every exercise's good and bad fixture repo; every browser sample must pass
  and its wrong answer fail; validator unit tests, including agreement with `git check-ignore` and
  `git check-ref-format` on sample inputs. `cards.test.js` checks every browser exercise finds its card.
- Checks for every hands-on lesson of M0–M2 (helper agent): 13 lessons with local checks, browser checks where
  a typed answer fits; "Check your work" line in each Try it; Node 18+ added to Lesson 0.3 and the setup checklist.
- Proposal updated (version 2) with the three levels and a per-module plan; style guide and AGENTS updated so
  every later module writes its checks with its lessons.

## Evidence
- `npm test` 192/192 (with wave 2). Browser: the 1.2 "Check it" card showed `✗ Missing "--staged"` for
  `git restore todo.md` (screenshot in session). CLI on a half-done 1.2 repo: 3 of 6, hints, exit 1; on
  a mid-conflict 4.4 repo: 2 of 7 with the right hints.

## Not done / notes
- 0.1, 0.2 and 5.2 have no check (paper or browser-only exercises with nothing to validate).
- Checks read the state right after their Try it; a learner who already moved on (for example the teammate
  pushed again in Module 3) can fail a check of an earlier lesson. The lessons say to check straight away.
