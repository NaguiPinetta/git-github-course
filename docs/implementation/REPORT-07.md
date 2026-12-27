# REPORT-07 · Wave 4: modules 9, 10 and 11

## Done
- M9 History, undo and rewriting (7 lessons), M10 Tags, releases and hooks (6), M11 GitHub Actions (7):
  lessons, keys, READMEs with milestones, kit tools (`undo-card`; `release-checklist-and-hooks` with
  `files/RELEASING.md` and `files/hooks/` pre-commit, commit-msg and pre-push; `ci-workflow` with
  `files/.github/workflows/ci.yml` and `files/.github/dependabot.yml`), practice scripts (`m09-history.sh`,
  `m09-tidy.sh`, `m09-shared.sh`, `m10-release-lab.sh`, `m10-hooks-lab.sh`, `m10-patch-lab.sh`,
  `m11-ci-lab.sh`), checks in `modules/m09.js`–`m11.js`. The 10.4 checks run the learner's own hooks against
  good and bad input in a temporary repository.
- Coordinator: practice table and playbook questions for sections 9–11. Node requirement raised from 18 to
  22 (the hook checks use `process.getBuiltinModule`; Node 18 and 20 are past end of life by December 2026);
  `check.mjs` now stops with a clear message on older Node.

## Evidence
- `npm test` 430/430 (repeated runs); `npm run build` ok; publish guard tree ok. Writers ran every local
  command and `check.mjs` by hand for each lesson; kit workflow, Dependabot file and hooks pass their checks.

## Not verified
- Anything on github.com: Actions runs, badges, caches, releases pages, rulesets, environments. Workflows were
  validated, never executed by Actions. Action major versions are given as examples with "check the action's
  page".
- M10 lessons run over the word target (hook code and expected output). Links to M12 lessons and the M14
  README resolve once wave 5 lands.

## Pending owner decision
- Deleting `refs/backup/main-before-email` (old commits with the personal address) and pruning: requested
  through the {ops-notes} session; held for the owner's own yes in this session, since it cannot be undone.
