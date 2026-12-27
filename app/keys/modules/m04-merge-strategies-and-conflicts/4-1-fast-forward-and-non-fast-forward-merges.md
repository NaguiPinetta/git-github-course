# Key points · 4.1 Fast-forward and non-fast-forward merges

## What this lesson covers
at: the three ways to ask Git for a merge
Three options, **`--ff`**, **`--no-ff`** and **`--ff-only`**, decide what `git merge` leaves in the history. This lesson shows each result, why teams choose one, and the `merge.ff` setting.

## A siding
at: Think of a railway siding.
A branch is a siding. If the main line has not moved, extend it along the siding: **one track, no junction**. If it has moved, you need a junction.

## Fast-forward
at: is the no-junction case.
**Fast-forward** is possible only when your branch has nothing the other lacks. Git moves the label forward and makes **no new commit**.

## Merge commit
at: It is needed when both branches have new work.
A **non-fast-forward merge** makes a merge commit with two parents. Git can also be told to make one when a fast-forward was possible.

## Default merge
at: is the default. Fast-forward if possible, otherwise a merge commit.
Plain `git merge <branch>` (the same as `--ff`) is the default: fast-forward if possible, otherwise a merge commit.

## No-ff
at: always makes a merge commit, even when a fast-forward was possible.
`--no-ff` **always** makes a merge commit, so the branch stays visible as a bump in the graph.

## Ff-only
at: fast-forwards or refuses.
`--ff-only` fast-forwards or stops with `fatal: Not possible to fast-forward, aborting.` Nothing changes.

## Two shapes
at: With a fast-forward, the work of the branch is just more commits
A fast-forward leaves a straight line. `--no-ff` leaves a merge commit with two lines below it.

## The bump
at: A merge commit is a label for
A merge commit marks **"these commits belonged together"**. `--first-parent` then shows one line per branch, and one revert undoes the group. The price is a busier graph.

## Safety net
at: is a safety net. It is common on shared branches
`--ff-only` says: bring this in only if nothing else happened, otherwise stop and let a person decide.

## Making it permanent
at: applies to the current repository only.
`git config merge.ff false` means always merge commit; `merge.ff only` means fast-forward or refuse. Without `--global` it affects this repository only. A command-line option wins.

## Why it matters
at: Nobody can tidy it up afterwards without rewriting it
The shape of history is **chosen at merge time**. Merge commits group work and ease undo; a straight line reads easily; `--ff-only` refuses to guess.

## In your repo
at: Compare the full graph with the
Read `merge.ff` and compare the full graph with `--first-parent`. Does the main line read like finished pieces of work? Agree changes to shared settings first.
