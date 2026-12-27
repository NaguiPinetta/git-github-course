# REPORT-02 · Wave 1: modules 0, 1 and 2

## Done
- 14 new lessons (M0: 4, M1: 5 beside the exemplar 1.2, M2: 5), three module READMEs with milestones, a keys
  file per lesson (11 to 15 keys each).
- Kit: `setup-checklist.md`, `gitignore-and-never-commit.md` with `files/.gitignore`, `branching-policy.md`
  (with a worked example for a fictional team, labelled as such).
- Practice scripts `m01-history.sh`, `m01-diffs.sh`, `m02-branches.sh` (built on `lib.sh`, refuse an existing
  folder). Rows added to `practice/README.md`; playbook sections 0–2 got their questions from the writers.
- Written by three helper agents on the implementer model, from the style guide and exemplar.

## Evidence
- `npm test`: 52 of 52 pass (every M0–M2 page keeps every word in its cards; every keys file lines up).
- The writers ran every command in scratch folders with Git 2.54 (global config untouched: `HOME` or
  `GIT_CONFIG_GLOBAL` pointed at scratch files); outputs copied from those runs, IDs as placeholders.
- Coordinator read lesson 2.4's Try it, In your repo and its practice script against the reported runs.

## Not verified / open
- Install commands (brew, winget, apt, dnf, pacman, xcode-select) and `git clone` of the course repo were not
  run (no network, no installs). Written from known behaviour.
- Lesson 0.4 tells learners to clone `NaguiPinetta/git-github-course`; that works only once the owner publishes it.
  It gives a ZIP or ask-a-teammate fallback.
- Lesson 2.2's Try it was checked in pieces, not as one continuous run; 2.3/2.4 in a script-built repo.
- Several lessons run 10–30% over the word target (code blocks included). Left as is; a trim can come later.
- Lesson 1.4 step 8 sets `core.excludesFile` in the learner's real global config (it checks first and says
  to skip if one is set).
- Hands-on checks for M0–M2 lessons other than 1.2 are TASK-03.
