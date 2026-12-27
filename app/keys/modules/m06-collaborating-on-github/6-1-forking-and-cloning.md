# Key points · 6.1 Forking and cloning

## What this lesson covers
at: the difference between a fork
Fork versus clone, when to fork, `origin` and `upstream`, and keeping a fork in sync with the original.

## A fork is your own copy
at: On GitHub the photocopy is a fork
A **fork** is a new repository under your account, made from someone else's, with all files and history. You own it, so you can push to it. GitHub remembers where it came from.

## A clone is on your computer
at: A fork lives on GitHub. To work on it you still need a clone
Fork: the copy on GitHub. **Clone**: the copy on your computer. You fork on GitHub, then clone your fork.

## Fork or collaborator?
at: If you are on the team and the repository's owner has given you write access
With write access, skip the fork: clone the team repository and open pull requests from branches. A fork is for people who cannot push to the original.

## origin and upstream
at: After you clone your fork, Git knows one remote
`origin` is your fork. The original is a second remote you add yourself, called `upstream` by convention. Not the same as a branch's upstream.

## A fork is a snapshot
at: A fork is a snapshot. When the original moves on
When the original moves on, your fork does not follow. You catch up on your computer or with GitHub's sync control.

## Sync on your computer
at: Add the original once with git remote add upstream
Add `upstream` once. Then `git fetch upstream`, on `main` `git merge upstream/main` (or rebase), and `git push origin main`. If you never commit on `main`, it is always a fast-forward.

## Sync on GitHub
at: On your fork's page, above the file list, GitHub shows how far
A control above the file list shows how far behind you are and syncs the fork. Then `git pull` locally. If your own commits clash, resolve on your computer.

## Which way to sync
at: The GitHub control is quicker for a fork you only read from
The GitHub control is quicker for a fork you only read. The commands are the same ones you use everywhere and work with an open pull request.

## Why it matters
at: A fork is how strangers contribute safely
Forks let strangers contribute without write access. Two remotes answer two questions: where do I send work, and where does the project live.

## In your repo
at: Read only. Adding a remote changes only your own clone
Check `git remote -v`, whether the repository says forked from, and whether you can push. Agree with the team before forking.
