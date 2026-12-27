# Key points · 2.4 Merging basics

## What this lesson covers
at: bringing one branch's work into another with
`git merge <branch>` brings a branch's work into the branch you are on. Learn fast-forward vs merge commit, how to spot a conflict, and `git merge --abort`.

## Combining chapters
at: Think of two people writing chapters of the same book
A **merge** takes the work of one branch and adds it to another, like combining chapters into a master copy.

## Merge into where you stand
at: In Git you always merge
Switch to the branch that **receives** the work, then run `git merge <other>`. Only the branch you are on moves.

## Two results
at: There are two basic results, and Git picks the right one for you.
Git chooses between a fast-forward and a merge commit. You do not have to decide.

## Fast-forward
at: **1. Fast-forward.** If
If the receiving branch has no new commits, Git just moves its label forward. No new commit, a straight line, and the word `Fast-forward`.

## Merge commit
at: **2. Merge commit.** If both branches
If both branches have new commits, Git joins them in a **merge commit** with two parents. The graph's lines split and join.

## Merge message
at: If your editor opens asking for a merge message
The proposed message is fine: save and close. `--no-edit` skips the editor.

## After the merge
at: After a merge, the other branch label is still there.
The merged branch's label stays. It now counts as merged, so `git branch -d` accepts it.

## Choosing later
at: When is the choice not automatic?
Lesson 4.1 shows how to ask for a merge commit even when a fast-forward is possible.

## Conflict
at: **A merge conflict.** Usually Git combines changes by itself
Usually Git merges by itself. A **conflict** happens when both branches changed the same lines differently. Git stops and asks.

## Recognising one
at: the output says
`CONFLICT` and `Automatic merge failed`; `git status` shows `both modified` (`UU`); the file holds `<<<<<<<`, `=======` and `>>>>>>>` markers.

## Abort
at: A conflict is normal and not a sign that anything is broken.
A conflict is not damage. Lesson 4.4 resolves it. `git merge --abort` returns to the state before the merge.

## Why it matters
at: Everything you build on branches
Merging turns separate work into shared work. Merge from the right branch, and stay calm at a conflict.

## In your repo
at: Open a terminal in your repository at work.
Read your history for merge commits and straight lines. Do not merge for real to practise.
