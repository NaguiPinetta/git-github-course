# Key points · 13.3 worktree: two branches at once

## What this lesson covers
at: giving one repository a second (or third) working folder
`git worktree` gives one repository more working folders, each with its own branch: `add`, `list`, `remove`, `prune`. One branch per worktree.

## A second bench
at: Imagine one workshop with one bench.
A hotfix interrupts a half-built feature. Clear the bench and lose your place, or build a **second bench**: a worktree.

## One working folder
at: A repository normally has one working directory
A repository normally has one working directory and one checked-out branch. Switching swaps the files under you.

## git worktree add
at: gives the same repository another working folder
The new folder holds another branch and shares one history, so commits show in both at once. No clone, no extra copy of the history.

## Add with a new branch
at: This reads: "make a folder
`git worktree add ../hotfix -b hotfix/login main` makes a folder, a new branch from `main`, and checks it out there.

## List, remove, prune
at: shows every working folder, the commit it is on
`git worktree list` shows all folders (a missing one is `prunable`). `remove` deletes one; `prune` forgets folders already deleted by hand.

## One branch per worktree
at: A branch can be checked out in only one worktree at a time.
Git refuses a second checkout of the same branch. To merge into a "busy" branch, switch the other folder first or merge from the folder that has it.

## Shared and separate
at: Separate per worktree: the files, the staging area
Files, staging area and `HEAD` are per worktree. Commits, branches, tags, remotes and stashes are shared. Untracked files stay in their folder.

## Parallel work
at: A worktree is also how you give a second tool its own space.
An editor per folder, a long test in one while you code in the other, or an agent on its own branch. They share history, so integrate by branches and pull requests.

## Where to put folders
at: Put worktrees beside the repository
Keep worktrees beside the repository or in one chosen folder, not inside the working directory.

## Why it matters
at: The hotfix gets its own clean folder
Interruptions no longer cost you your place, it is lighter than a clone, side-by-side comparison is easy, and one command removes the folder.

## In your repo
at: Read-only first.
Run `git worktree list` for forgotten folders (`prunable`). Next urgent fix, try a hotfix worktree and remove it after the merge.
