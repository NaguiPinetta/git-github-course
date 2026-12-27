# Key points · 2.1 What a branch is, and HEAD

## What this lesson covers
at: what a branch really is in Git
A **branch** is a movable label on one commit. **HEAD** shows where you are. You also learn `git branch`, the history graph, and where Git stores branches inside `.git`.

## The sticky note
at: Think of a hiking trail with a sticky note on the signpost.
A trail has a sticky note saying "we are here". Walking on moves the note, not the trail. A second group can put its own note on the same signpost.

## A branch is a label
at: It is a
A branch is only a **movable label** pointing at one commit. It is not a copy of your files, so making one costs almost nothing.

## Commits link backwards
at: Every commit remembers the commit before it
A branch points at the **newest commit** of a line of work. Older commits are found by following links backwards. A new commit moves the label forward.

## HEAD
at: Usually HEAD does not point at a commit directly.
**HEAD** means "where you are". It points at a branch, and the branch points at a commit. Your next commit lands on top and moves that branch.

## Listing branches
at: To see how branches sit in the history, use:
`git branch` lists branches; `*` marks the current one. `git log --oneline --graph --all` draws every branch with one line per commit.

## Labels in the graph
at: In a terminal Git also prints the labels in brackets
Labels in brackets explain branches. `(HEAD -> ideas)` says you stand on `ideas`; `(main)` is a branch one step behind.

## Reading from the top
at: Read it from the top.
The newest commit is first. Branch labels show which commit each branch points at, so you see which branch is ahead.

## Where branches live
at: Inside it, the folder
`.git/refs/heads` holds one small text file per branch, containing a commit ID. `.git/HEAD` names the current branch.

## Just text files
at: That is the whole machinery: a few small text files.
Looking inside removes the mystery, but never edit these files by hand.

## Branches are cheap
at: Trying an idea on its own branch does not risk
Branches are cheap, so use them freely. Deleting a label does not destroy the commits it pointed at.

## Read before you act
at: Before you merge, push or delete anything
One look at the graph shows which branch is ahead. HEAD tells you where your next commit will land.

## In your repo
at: These commands only read; they change nothing.
Check your current branch, how many branches you have, and whether the graph is one line or splits and joins.
