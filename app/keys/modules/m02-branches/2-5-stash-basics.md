# Key points · 2.5 Stash basics

## What this lesson covers
at: putting unfinished work on a shelf with
`git stash` shelves unfinished work. Learn `push -m`, `list`, `pop` vs `apply`, `drop`, `-u`, and when to commit to a branch instead.

## The drawer
at: Imagine you are in the middle of writing a report
Put the half-written report in a drawer, do the urgent job, take it out again. That drawer is **git stash**.

## A clean desk
at: `git stash` takes the uncommitted changes
Stash shelves your uncommitted changes inside the repository and gives you a clean working directory, so you can switch branches or fix something.

## Tracked files only
at: Without options,
Plain `git stash` shelves **tracked** files only. Untracked (new) files stay where they are. Add `-u` to shelve them too.

## Name it
at: **Give it a name.**
An automatic `WIP on main` label tells you nothing later. Use `git stash push -m "message"`.

## The shelf
at: **Looking at the shelf.**
`git stash list` shows one line per stash, newest first. `stash@{0}` is the newest. `git stash show` summarises it.

## pop
at: Getting the work back
Two commands bring work back. They differ in what happens to the shelf copy.

## pop and apply
at: puts the changes back in your working directory and removes the stash
`pop` restores the changes and **removes** the stash: the usual choice. `apply` restores them and **keeps** the stash; remove it later with `drop`.

## Not tied to a branch
at: Both commands take a name such as
A stash is not tied to a branch. Started on `main` by mistake? Stash, make a branch, and pop it there.

## Conflict on pop
at: If popping meets a conflict
If `pop` hits a conflict, Git **keeps the stash**. Your work is still on the shelf.

## Stash or commit
at: **Stash or commit?** A stash is a quick, private
Stash for short interruptions you will pick up soon. Commit to a branch for work to keep for days, share or find again. `drop` deletes the shelf copy.

## Why it matters
at: This answers the refusal you met
Stash answers the refusal when switching branches. Messages make stashes findable, and old stashes are easy to forget.

## In your repo
at: Open a terminal in your repository at work.
Run `git stash list`. Do not pop, apply or drop old stashes before you know what they hold.
