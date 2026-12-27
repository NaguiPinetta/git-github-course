# Key points · 9.1 Linear and non-linear history

## What this lesson covers
at: what a linear history and a non-linear history look like
Reading **linear** and **non-linear** history in `git log --graph --oneline`, merge commits and their two parents, the `--first-parent` view, and why teams choose one shape.

## To-do list or family tree
at: Think of a family tree and a to-do list.
A history can look like a **to-do list** (one line) or a **family tree** (lines that split and join). Each commit points back to its **parent**.

## Linear and non-linear
at: Most commits have one parent. That gives you the two shapes
A **linear** history is a straight line: one parent each. A **non-linear** one splits and rejoins at a **merge commit**, which has **two parents**: the branch you were on, then the branch you merged in.

## Reading the graph
at: The graph of the practice repository you will build in this lesson
In `git log --graph`, each `*` is a commit and the lines show what sits on what. Where the line splits, a branch started. The merge commit joins the two lines again.

## Keeping it straight
at: Three things keep a history straight
A fast-forward merge, rebasing before merging, and squash merging all avoid a merge commit, so the history stays linear.

## First-parent view
at: A merge commit's first parent is the branch you stood on
`git log --first-parent` follows only first parents: side branches vanish and each merge is one line. `--merges` lists only merges, `--no-merges` leaves them out.

## Linear: the trade
at: A linear history is easy to read, easy to bisect
Easy to read and bisect, one commit per change. The **cost**: rebase and squash make new commits, so the real order of work is lost.

## Non-linear: the trade
at: A non-linear history keeps what really happened
Keeps what really happened and lets you revert a whole feature at once. The **cost**: a busier graph and noisy "Merge branch" lines.

## Mixing on purpose
at: Many teams mix: squash small changes, keep a merge commit
Many teams squash small changes and keep a merge commit for big ones. Lesson 4.6 helps you choose.

## Why it matters
at: Knowing what a split and a join mean turns
You can read a graph instead of guessing, get the story of `main` from the first-parent view, and see how the shape affects undo and rewriting.

## In your repo
at: Compare the lengths of the first-parent list and the full list.
Look at your own graph, first-parent view and merges. A big gap between the two lists means much work happens on side branches. Ask the team which shape it wants.
