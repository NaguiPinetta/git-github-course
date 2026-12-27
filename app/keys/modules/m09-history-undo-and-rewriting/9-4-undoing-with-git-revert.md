# Key points · 9.4 Undoing with git revert

## What this lesson covers
at: undoing a commit by adding a new commit that cancels it
**Revert** undoes a commit by adding a new one. Reverting several commits, reverting a merge with `-m 1`, and why it is the safe undo for shared branches.

## A bank statement
at: Think of a bank statement.
A wrong payment is cancelled by a **new line**, not erased. Both lines stay, so anyone can follow what happened.

## What revert does
at: does the same. It looks at what the chosen commit changed
`git revert <commit>` makes a **new commit that changes it back**. The old commit stays in the history untouched, so nothing is rewritten.

## The revert message
at: The new commit's message starts with
The message starts with `Revert` and the old subject, and records the full ID of the undone commit. Leave off `--no-edit` to add the reason why.

## Why it is safe
at: Other tools move a branch backwards and drop commits
Reset and rebase move history backwards and hurt anyone who has the old commits. A revert only **adds**, so it can be pushed like any commit.

## Several commits
at: Name them all, newest first is safest
Name several commits or give a range `A..B`; each gets its own revert commit. Add `--no-commit` (`-n`) to collect the undoing and make **one** commit yourself.

## Reverting a merge
at: A merge commit has two parents
A merge has two parents, so say which side to keep: `-m 1` keeps the first parent (`main`) and undoes what the merged branch brought. Without `-m` Git refuses.

## The re-merge catch
at: Revert undoes the changes, but the branch's commits
Git still remembers the branch's commits as merged, so merging it again says "Already up to date" and brings nothing in.

## Two ways out
at: Revert the revert.
**Revert the revert** to put the changes back, then fix and merge again; or put the fixed work on a **new branch**. Conflicts: `--continue` or `--abort`.

## Why it matters
at: Nobody has to repair their copy.
Safe on shared branches, honest history, easy for small focused commits, and merge reverts stop being a surprise.

## In your repo
at: Has your team reverted anything before?
Look for past reverts and ask whether the message says why. Agree who may push a revert to `main` and whether it needs a pull request.
