# Key points · 2.3 Renaming and deleting branches

## What this lesson covers
at: renaming a branch with
Rename with `git branch -m`, delete with `-d` or `-D`, and learn why `-d` refuses unmerged work and why you cannot delete the branch you are on.

## Whiteboard notes
at: Think of the sticky notes on a whiteboard.
A typo note can be rewritten. A finished job's note can come down. Taking down an unfinished job's note could make people forget it. Check first.

## Only the label changes
at: A Git **branch** is a label on a commit
Renaming and deleting a branch only change the **label**. The commits stay as they are.

## Renaming
at: **Renaming** changes the name, nothing else.
`git branch -m <new-name>` renames the current branch; `git branch -m <old> <new>` renames another one.

## Rename is local
at: The first form renames the branch you are on.
Renaming changes only **your copy**. Teammates still use the old name, so renaming a shared branch is a team decision.

## Deleting has two flags
at: **Deleting** removes the label.
Deleting removes the label. The two flags differ in their **safety check**.

## Lowercase d
at: deletes the branch only if its work is already
`-d` deletes only if every commit is also reachable from your current branch. Nothing is lost.

## Capital D
at: deletes the branch whatever its state.
`-D` forces deletion. Use it only if you are sure you give up commits that exist nowhere else.

## Not fully merged
at: If `-d` finds commits that are not merged
"Not fully merged" is Git asking whether the work is really not needed. Read it as a question.

## Current branch
at: **You cannot delete the branch you are standing on.**
HEAD points at your current branch, so Git refuses. Switch to another branch first.

## Deleted by mistake
at: **What if you deleted it by mistake?**
Git prints the short ID when it deletes. `git branch <name> <id>` puts the label back. The reflog (Lesson 13.1) remembers too.

## Which are safe
at: **Which branches are safe to delete?**
`git branch --merged` and `--no-merged` list branches by whether they are merged into your current branch.

## Why it matters
at: Twenty leftover branches make it hard
Leftover branches hide what is active. `-d` is a safety net; `-D` should be a team decision.

## In your repo
at: Open a terminal in your repository at work.
List merged and unmerged branches. Merged branches are candidates, not orders. Never use `-D` on a guess, and agree before touching shared branches.
