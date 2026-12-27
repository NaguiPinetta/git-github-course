# Key points · 4.3 Squash

## What this lesson covers
at: `git merge --squash` followed by a commit
A **squash** folds a branch into one new commit. This lesson covers `git merge --squash`, what is kept and lost, and squash and merge on GitHub.

## A clean copy
at: Think of a messy draft
Copy out a clean version of the final result and keep the drafts in the drawer. A squash folds the branch's many commits into **one new commit**.

## Two commands
at: takes the total change that
`git merge --squash parking` puts the branch's total change into your working directory and staging area. It does not commit and does not record a parent. You write the commit.

## Result
at: The `parking` branch is still drawn on the side
`main` gets one commit with **one parent**. No merge commit. The branch stays on the side with its original commits.

## Gains
at: A short, clean main line: one commit per piece of work.
A short main line, no "oops" commits, and a piece of work undone with one revert.

## Losses
at: The step-by-step story of how the work was done.
You lose the small steps and, with plain squash, separate authors. Git also no longer knows the branch was merged.

## Not merged
at: The link between the branch and
`git branch --merged` does not list the branch and `git branch -d` refuses. You know it is safe, Git cannot tell. Check before using `-D`.

## On GitHub
at: A pull request on GitHub can be merged in three ways
**Squash and merge** on GitHub does the same: one commit for the pull request, with a message you can edit.

## Why it matters
at: It trades detail for a clean main line.
Squash trades detail for a clean main line. The squash message becomes the history, and the branch looks unmerged afterwards.

## In your repo
at: Do commit messages in your history look like
Do messages read like main-line history, or like notes to oneself? Look at the repository's merge methods only; agree changes first.
