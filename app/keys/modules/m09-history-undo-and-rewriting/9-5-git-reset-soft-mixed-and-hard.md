# Key points · 9.5 git reset: soft, mixed and hard

## What this lesson covers
at: what git reset moves
`git reset` moves the branch and then, depending on the mode, the staging area and the working directory. Soft, mixed, hard, `ORIG_HEAD`, and `restore` for files.

## Three drawers
at: gave you three places
Commits, staging area and working directory are **three drawers**, one inside the next. Reset moves backwards through them; you choose how far.

## What always happens
at: What always happens:
The current branch moves to the commit you name and `HEAD` follows. The modes decide what else changes.

## The three modes
at: (the default) | moved | reset to the commit
`--soft` moves only the branch (**uncommit**). `--mixed`, the default, also resets the staging area (**uncommit and unstage**). `--hard` resets the working directory too (**throw away**).

## When to use which
at: Use the soft mode to redo a commit
Soft to redo a commit, mixed to restage from scratch, hard to put everything back to one commit.

## The danger
at: The danger.
Only `--hard` touches your files. Uncommitted edits are deleted for good; untracked files are left alone. Run `git status` first.

## ORIG_HEAD
at: The safety net for commits.
Git records where the branch was in `ORIG_HEAD`, so `git reset --hard ORIG_HEAD` goes back. The reflog holds older positions. The net covers committed work only, for a while.

## Restore for files
at: Single files: restore and reset.
`git restore --staged <file>` unstages. `git restore <file>` throws away edits to that file, a small and final `--hard`. `git reset <file>` never moves the branch.

## Shared branches
at: A rule for shared branches.
Reset changes history. Fine on your own branch; on a shared one use `git revert`, or you will need a force push.

## Why it matters
at: A wrong message, a forgotten file
Soft and mixed fix the last commit, hard is quick and risky, `ORIG_HEAD` turns mistakes into a one-liner, and the Undo card gives you the choice in one table.

## In your repo
at: Is git status clean?
Check `git status` before any `--hard`, read your `git reflog`, and know which commits are pushed. Only unpushed ones are yours to reset.
