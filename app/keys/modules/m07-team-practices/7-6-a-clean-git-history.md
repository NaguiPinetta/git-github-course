# Key points · 7.6 A clean Git history

## What this lesson covers
at: why a history is a document that people read
History is a **document people read**. Tidy it with fixup commits and `--autosquash`, squash with `git reset --soft`, or squash on merge. Keep "wip" out of `main`.

## Notebook and scrap paper
at: Think of a lab notebook and a pile of scribbled scrap paper.
Commits like "wip" are **scrap paper**: fine while you work. The history of `main` should read like the **clean notebook**.

## Messy then tidy
at: A Git history can be both.
Commit messily on your own branch and tidy **before** the work goes into `main`. Each commit becomes one meaningful step with a clear message.

## Fixup and autosquash
at: You notice a mistake in an earlier commit of your branch.
`git commit --fixup <commit>` makes a commit starting `fixup!` plus the target's subject. `git rebase -i --autosquash main` folds each fixup into its target.

## Skipping the editor
at: The `-i` makes Git show a to-do list of commits in your editor
`-i` shows a to-do list in your editor. `git -c sequence.editor=true rebase -i --autosquash main` accepts it without opening one.

## Squash the last few
at: If the last three commits are all "wip" for one thing
`git reset --soft HEAD~3` moves the branch back but keeps the changes **staged**. One new `git commit` writes a single, well-named commit.

## Squash on merge
at: On GitHub, the team can merge a pull request with squash
**Squash on merge** turns the whole branch into one commit on `main`. Nobody tidies by hand; the cost is that the small steps are gone.

## A warning
at: Autosquash and `reset` rewrite history
These commands **rewrite history**: new IDs. Fine on a private branch. After a push it needs force (Lesson 9.7) and the team's agreement. Never rewrite `main`.

## Rules for main
at: Whatever you choose, write down
Write down that `main` has no "wip" or "oops" subjects, each commit builds and passes checks, and each message follows the rule.

## Why it matters
at: A clean history can be read.
A readable log, easier bug-hunting and undo, honest reviews, and freedom to commit often because tidy-up comes later.

## In your repo
at: Read your history with a reader's eyes.
Read `git log --oneline -30`. How many say only "wip" or "fix"? Check your squash settings. Agree who may rewrite pushed branches.
