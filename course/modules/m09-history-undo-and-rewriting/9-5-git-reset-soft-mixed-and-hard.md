# Lesson 9.5 · git reset: soft, mixed and hard

**Covers:** what `git reset` moves (the branch and `HEAD`, the staging area, the working directory) and what each of its three modes does: `--soft` to uncommit, `--mixed` to uncommit and unstage, `--hard` to throw away; the danger of `--hard`; `ORIG_HEAD` as a safety net; `git restore` against `git reset` for single files. **Does not cover:** undoing with a new commit (Lesson [9.4](9-4-undoing-with-git-revert.md)), amending and interactive rebase (Lesson [9.6](9-6-amend-and-interactive-rebase.md)), resetting a branch that others have and pushing it (Lesson [9.7](9-7-rewriting-shared-history-and-pushing-with-force.md)), or finding commits a reset made unreachable (Lesson [13.1](../m13-advanced-git/13-1-reflog-getting-work-back.md)).

## 1 · The idea

Lesson [1.2](../m01-repository-basics/1-2-working-directory-staging-area-and-commits.md) gave you three places: the commits, the staging area and the working directory. `git reset <commit>` moves things **backwards through those three places, one step at a time**. Think of three drawers, one inside the next. You choose how far to empty them.

What always happens: **the current branch is moved to `<commit>`**, and `HEAD` follows. The commits after it are no longer on the branch (they still exist for a while, see below). The three modes decide what else changes:

| Mode | Branch and `HEAD` | Staging area | Working directory | In plain words |
|---|---|---|---|---|
| `--soft` | moved | kept | kept | **Uncommit.** The changes stay staged, ready to commit again. |
| `--mixed` (the default) | moved | reset to the commit | kept | **Uncommit and unstage.** The changes stay in your files. |
| `--hard` | moved | reset to the commit | reset to the commit | **Throw away.** The changes are gone from your files too. |

Use the soft mode to redo a commit: `git reset --soft HEAD~1`, then commit again with a better message or with more files. Use mixed to start over with staging: `git reset HEAD~1`, then pick what to stage. Use hard to say "put everything back to that commit". (Lesson [7.6](../m07-team-practices/7-6-a-clean-git-history.md) used `--soft HEAD~3` to squash.)

**The danger.** Only `--hard` touches your working directory, and Git cannot bring back changes it never saved. If you had edits that were not committed, `git reset --hard` deletes them for good. (Untracked files, new files Git does not know, are left alone.) Before you type it, run `git status` and ask: "is there anything here I want?"

**The safety net for commits.** Commits that a reset leaves behind are not deleted at once. Git writes down where the branch was in a name called **`ORIG_HEAD`**, so `git reset --hard ORIG_HEAD` goes straight back. Older positions are in the reflog (Lesson 13.1), which lists where `HEAD` has been. The net has holes: it only holds for committed work, only for a while, and `ORIG_HEAD` is overwritten by the next reset, merge or rebase.

**Single files: `restore` and `reset`.** `git restore` is the clearer command for files (Lesson 1.2):

- `git restore --staged <file>` takes a file out of the staging area. The old form is `git reset <file>`.
- `git restore <file>` throws away your edits to that file. This is a small, per-file `--hard`, and just as final.

`git reset <file>` never moves the branch: with a file name it only changes the staging area.

**A rule for shared branches.** Reset changes history. On a branch that only you have, it is a fine tidy-up tool. On one that other people already have, use `git revert` (Lesson 9.4); a reset commit would have to be pushed with force (Lesson 9.7).

## 2 · Why it matters

- **You can fix the last commit without fuss.** A wrong message, a forgotten file or a commit that should be two: soft or mixed reset, then commit again.
- **Hard reset is the quickest "put it back" and the quickest way to lose work.** Knowing exactly what it touches keeps you safe.
- **`ORIG_HEAD` turns many mistakes into a one-liner.** You can undo a reset, or a merge, or a rebase, if you act right away.
- **Choosing between reset, restore and revert is a daily decision.** The [Undo card](../../kit/undo-card.md) turns this choice into one table.

## 3 · Try it

Twenty minutes. The practice repository has an untidy branch. Nothing here touches a shared repository.

1. Build it and look at the branch:

```bash
bash ~/git-github-course/practice/m09-tidy.sh reset-lab
cd ~/git-practice/reset-lab
git log --oneline
```

2. **Soft.** Take the last two commits back, and look at what is staged. Then commit them again as one:

```bash
git reset --soft HEAD~2
git status --short
git commit -m "Add opening hours and parking info"
git log --oneline -3
```

3. **Mixed.** Uncommit that commit and unstage everything. Then commit only the opening hours:

```bash
git reset HEAD~1
git status --short
git add hours.md
git commit -m "Add opening hours"
git status --short
```

4. **One file.** Make a change to `menu.md`, stage it, and take it back in two steps:

```bash
echo "oops" >> menu.md
git add menu.md
git status --short
git restore --staged menu.md
git status --short
git restore menu.md
git status --short
```

5. **Hard.** Make the same change again and throw it away. Look at `menu.md` and `parking.md` afterwards:

```bash
echo "oops" >> menu.md
git reset --hard
git status --short
cat menu.md
```

6. **Undo a hard reset of commits.** Move back one commit, see that `hours.md` is gone, then return with `ORIG_HEAD`:

```bash
git reset --hard HEAD~1
ls
git reset --hard ORIG_HEAD
ls
git log --oneline -2
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 9.5`. It looks at `~/git-practice/reset-lab`: the last commit is "Add opening hours", `parking.md` is on your desk and not committed, `menu.md` has no `oops`, and the branch has seven commits.

**What you should see:** (1) Eight commits, newest first: `Add parking info`, `Add opening hours`, `Add debug notes`, `wip`, `stuff`, `Add tea to the menu`, `Add team notes`, `Add menu page`. Your IDs will differ. (2) `A  hours.md` and `A  parking.md` (both staged), a new commit with `2 files changed, 2 insertions(+)`, and a log with `Add opening hours and parking info` on top of `Add debug notes` and `wip`. (3) After `git reset HEAD~1` the short status shows `?? hours.md` and `?? parking.md`: the files are still there, but Git no longer tracks them. After the add and commit only `?? parking.md` is left. (4) `M  menu.md`, then ` M menu.md` (edited but not staged), then nothing for `menu.md`. `?? parking.md` stays in every status. (5) `HEAD is now at ... Add opening hours`, only `?? parking.md` in the status, and `menu.md` ends with `- Juice`, with no `oops`. (6) `HEAD is now at ... Add debug notes`, and `ls` no longer lists `hours.md`; then `HEAD is now at ... Add opening hours`, and `hours.md` is back; the log shows `Add opening hours` above `Add debug notes`.

## 4 · In your repo

Read first; do not reset anything yet.

```bash
git status
git log --oneline -5
git reflog -5
```

- Is `git status` clean? If it is not, a `--hard` reset would delete those edits. This is the moment to commit or stash first (Lesson [2.5](../m02-branches/2-5-stash-basics.md)).
- Look at `git reflog`: the lines are where `HEAD` has been. This is the safety net you read about above.
- Which of your recent commits are already pushed? (`git status` says "ahead of" for the ones that are not.) Only the unpushed ones are safe to reset on your own.

Questions to bring to the team:

- Is `git reset --hard` allowed on a branch someone else has? (Almost never.)
- Do we agree to run `git status` before every `--hard`?

## 5 · Check yourself

1. What does `git reset --soft HEAD~1` do? **It moves the branch back one commit and keeps the changes staged: an uncommit.**
2. What is the default mode of `git reset`, and what does it do? **`--mixed`: it moves the branch and unstages the changes but keeps them in your files.**
3. Why is `--hard` dangerous? **It also resets your working directory, deleting uncommitted edits, which Git cannot bring back.**
4. How do you undo a reset of commits right away? **`git reset --hard ORIG_HEAD`, which goes back to where the branch was before.**
5. Which command takes one file out of the staging area? **`git restore --staged <file>` (the older form is `git reset <file>`).**

## 6 · Playbook note

In section 9 of your team Git playbook, write one line: may anyone run `git reset --hard`, and what must they check first? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-reset` and `git-restore` manual pages; the "Reset demystified" section of *Pro Git* is a deeper look at the same three places.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 7, "Git Tools", "Reset Demystified".
- roadmap.sh, "Git and GitHub": topic name "git reset" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Remember the three places from lesson one point two: the commits, the staging area, and your working directory. Picture three drawers, one inside the next. Git reset moves backwards through them, and you choose how far.

What always happens: the current branch moves to the commit you name. HEAD follows. The commits after it are no longer on the branch.

Then the three modes.

Soft. Only the branch moves. Your changes stay staged. It's an uncommit. Redo the commit with a better message, or with another file.

Mixed. That's the default. The branch moves, and the staging area is emptied too. Your changes stay in your files. Uncommit and unstage. Now choose again what to stage.

[ pause ]

Hard. The branch moves, the staging area is reset, and your working directory is reset as well. Your files go back to that commit. That's the dangerous one. If you had edits you hadn't committed, they are gone. Git cannot bring back what it never saved. Run git status before you type it.

Untracked files are left alone.

[ pause ]

There is a safety net for commits. When you reset, Git writes down where the branch was in a name called ORIG HEAD. So git reset, dash dash hard, ORIG HEAD, takes you straight back. Older positions are in the reflog, in module thirteen. The net has holes: it only holds committed work, only for a while, and the next reset or merge overwrites ORIG HEAD.

For single files, use git restore. Dash dash staged takes a file out of the staging area. Without it, git restore throws away your edits to that file. Like a tiny hard reset, and just as final.

And a rule: reset changes history. On your own branch, it's a fine tidy-up tool. On a shared branch, use revert.

Try it now. Soft, mixed, hard, and then bring a commit back with ORIG HEAD.

In short: soft keeps your changes staged, mixed keeps them unstaged, hard keeps nothing. Run git status before you use hard, and remember that ORIG HEAD is your short-lived safety net.

</details>
