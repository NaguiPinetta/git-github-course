# Practice scripts

Every "Try it" happens in `~/git-practice/`, a folder only for practice. Breaking things there costs nothing.

Some lessons need a repository that is already in a particular state: a merge conflict waiting, a long history,
a commit that broke something. A script here builds it for you in a new folder:

```bash
bash ~/git-github-course/practice/m04-conflict.sh
```

- Each script makes `~/git-practice/<name>` and tells you its path.
- It refuses to run if that folder already exists, so earlier work is never overwritten. Rename the old folder,
  or set another root: `PRACTICE_ROOT=~/git-practice/round2 bash ~/git-github-course/practice/<script>.sh`.
- Scripts never delete anything.
- The repositories use a practice identity ("Practice Person") set inside that repository only.

## Check your work

After a Try it, run the checker for that lesson. It only reads your practice repo, offline, and says which
steps are done and what to redo:

```bash
node ~/git-github-course/practice/check.mjs 1.2
node ~/git-github-course/practice/check.mjs --list
```

It needs Node 22 or later (see the setup checklist). Use `--dir <folder>` to check another folder.

## Scripts

| Script | Builds | Used in |
|---|---|---|
| `m01-history.sh` | `~/git-practice/history`: five commits, one with a message body | Lesson 1.5 |
| `m01-diffs.sh` | `~/git-practice/diffs`: three commits on `main` and a branch `new-menu` two commits ahead; ends on `main` | Lesson 1.6 |
| `m02-branches.sh` | `~/git-practice/branches`: a main line with a merge commit, `add-retro` (merged) and `new-menu` (one commit not in `main`) | Lessons 2.3 and 2.4 |
| `m03-remotes.sh` | `~/git-practice/remotes`: a bare `shared.git` (the pretend GitHub, three commits on `main`) and `teammate/`, a colleague's clone; you clone `me/` in Lesson 3.1 | Lessons 3.1 to 3.5 |
| `m03-teammate-push.sh` | No new folder: the colleague commits and pushes to `shared.git` (`--branch <name>` pushes a new branch); never deletes | Lessons 3.3 to 3.5 |
| `m04-diverged.sh [name]` | `~/git-practice/<name>` (default `diverged`): `main` with 3 commits and `parking` with 2 of its own, no conflict; run once per lesson with the name the lesson gives | Lessons 4.1, 4.2, 4.3, 4.6 |
| `m04-conflict.sh` | `~/git-practice/conflict`: `main`, `new-times` (merging conflicts in 2 files) and `late-lunch` (rebasing conflicts once) | Lesson 4.4 |
| `m04-hotfix.sh` | `~/git-practice/hotfix`: `release-1.0` cut early and 4 later commits on `main`; one cherry-picks cleanly, one conflicts | Lesson 4.5 |
| `m06-fork.sh` | `~/git-practice/fork-lab`: `upstream.git` (the original project), `fork.git` (your fork), `maintainer/` (the maintainer's clone) and `my-clone/` (your clone of the fork, with only `origin`) | Lessons 6.1 and 6.5 |
| `m06-upstream-moves.sh` | No new folder: the maintainer commits one line and pushes it to `upstream.git`; your fork does not change; never deletes | Lessons 6.1 and 6.5 |
| `m07-messy-history.sh` | `~/git-practice/messy`: `feature/12-menu-page` with two real commits plus "wip" and "fix typo" commits to tidy | Lesson 7.6 |
| `m07-review-me.sh` | `~/git-practice/review-me`: `feature/31-order-discount`, one commit ahead of `main`, with a leftover `console.log` to find | Lessons 7.3 and 7.4 |
| `m08-team-lab.sh` | `~/git-practice/team-lab`: a small project with `src/`, `docs/api/`, `scripts/` and a workflow; you add `access-map.md`, `.github/CODEOWNERS` and `project-plan.md` | Lessons 8.1 to 8.7 |
| `m09-history.sh [name]` | `~/git-practice/<name>` (default `history-lab`): 15 commits with fixed dates, two authors, two merges, a rename, a removed line, a bad commit to revert, tags `v0.1` and `prices-merged`; run once per lesson with the name the lesson gives | Lessons 9.1 to 9.4 |
| `m09-tidy.sh [name]` | `~/git-practice/<name>` (default `tidy-lab`): `main` and `feature/menu-update` with six untidy commits | Lessons 9.5 and 9.6 |
| `m09-shared.sh` | `~/git-practice/force-lab`: bare `shared.git`, `me/`, `teammate/` (one unpushed commit) and `reviewer/`, all on `feature/menu` | Lesson 9.7 |
| `m10-release-lab.sh` | `~/git-practice/release-lab`: bare `origin.git` and `app/` with six Conventional Commits, no tags yet | Lessons 10.1 and 10.2 |
| `m10-hooks-lab.sh` | `~/git-practice/hooks-lab`: bare `origin.git` (with its own server hooks folder) and `work/` | Lessons 10.3 to 10.5 |
| `m10-patch-lab.sh` | `~/git-practice/patch-lab`: `library/`, `app/` and `app-copy/` (a clone of `app/`) | Lesson 10.6 |
| `m11-ci-lab.sh` | `~/git-practice/ci-lab`: a dependency-free Node project with one test and a lock file; you write the workflows in `.github/workflows/` | Lessons 11.1 to 11.7 |
| `m12-gh-lab.sh` | `~/git-practice/gh-lab`: saved `gh pr list` JSON, REST pages and headers, a pretend App installation, and a webhook payload with a signature made from a practice secret | Lessons 12.1 to 12.6 |
| `m13-reflog.sh [name]` | `~/git-practice/reflog-lab`: `main` and `feature/dessert` with three commits each; ends on `feature/dessert` | Lesson 13.1 |
| `m13-bisect.sh [name]` | `~/git-practice/bisect-lab`: 30 commits, tag `v1.0`, a `test.sh`, and one commit that breaks the prices | Lesson 13.2 |
| `m13-worktree.sh [name]` | `~/git-practice/worktree-lab`: a bug on `main` and `feature/search` with an uncommitted edit | Lesson 13.3 |
| `m13-attributes.sh [name]` | `~/git-practice/attributes-lab`: a CRLF script, a lock file, built output, a fake binary and an internal page | Lesson 13.4 |
| `m13-lfs.sh [name]` | `~/git-practice/lfs-lab`: a readme commit and an untracked `design/hero.psd` | Lesson 13.5 |
| `m14-security-lab.sh` | `~/git-practice/security-lab`: a tiny Node project, a CI workflow, and a throwaway SSH signing key with repo-local signing settings | Lesson 14.1 |
| `m14-site-lab.sh` | `~/git-practice/site-lab`: a tiny static site in `site/` | Lessons 14.3 to 14.5 |
