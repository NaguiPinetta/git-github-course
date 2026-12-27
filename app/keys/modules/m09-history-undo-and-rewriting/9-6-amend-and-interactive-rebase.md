# Key points · 9.6 Amend and interactive rebase

## What this lesson covers
at: changing the last commit with git commit --amend
`git commit --amend` fixes the last commit. `git rebase -i` rewrites many: pick, reword, edit, squash, fixup, drop and reorder. Plus `--exec`, `--abort` and doing it without an editor.

## A manuscript
at: Think of editing a manuscript before it goes to the printer.
Fix the last page (**amend**), or lay all pages on a table, cross some out, merge two and reorder (**interactive rebase**).

## Amend
at: replaces the last commit with a new one
Stage what you forgot, then `git commit --amend`. `--no-edit` keeps the message, `-m` sets a new one, `--author="Name <email>"` changes the credit.

## A new ID
at: Amend does not edit the old commit.
Amend makes a **new commit with a new ID** and moves the branch. That matters once the old commit is pushed.

## The to-do list
at: takes every commit after
`git rebase -i <base>` lists the commits after `<base>`, **oldest first** (the opposite of `git log`). Each line starts with an action.

## Editing the list
at: You change the word at the start of a line
Change the first word, delete or move lines, save and close. Git replays the commits as you wrote them.

## pick, reword, edit
at: keep the commit as it is.
`pick` keeps a commit. `reword` keeps the changes and lets you write a new message. `edit` stops so you can change files or amend.

## squash, fixup, drop
at: melt this commit into the one above it, and let you write one combined message.
`squash` melts a commit into the one above and lets you write a combined message. `fixup` keeps the upper message. `drop` (or deleting the line) removes it.

## Reordering
at: move a line up or down.
Move a line to reorder. Commits that touch the same lines will conflict: fix and `git rebase --continue`.

## Without an editor
at: Without an editor.
`GIT_SEQUENCE_EDITOR` edits the to-do list and `GIT_EDITOR` edits messages. Naming a command, such as `sed`, makes the edit exact and repeatable. On a team you edit by hand.

## Exec and abort
at: runs a command after each replayed commit
`git rebase -x "<command>" main` runs a command, for example the tests, after every commit. `git rebase --abort` restores the branch exactly as it was.

## The rule
at: The rule. Rebase rewrites commits
Rebase gives commits new IDs. Use it only on commits that are yours alone; for shared ones see Lesson 9.7.

## Why it matters
at: The "wip" and "stuff" commits never reach
Reviewers see a clean story, small fixes are one amend, and a bad rebase can be aborted or recovered with the reflog.

## In your repo
at: Which of your local commits are not pushed yet?
Only unpushed commits are yours to amend or rebase. Ask before rewriting authors on a shared branch, and agree on an editor for `git rebase -i`.
