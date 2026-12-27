# Key points · 3.4 Fetch without merge

## What this lesson covers
at: which downloads the remote's news without touching your own branches
`git fetch` downloads news without touching your branches. Remote-tracking branches like `origin/main` hold it. Look with `git log` and `git diff`, decide, and `--prune` stale labels.

## The notice board
at: Imagine checking the notice board in the office before you decide what to do today.
Read the board first, change your plan after. `git fetch` reads the board: it downloads new commits and updates your picture of the remote, nothing else.

## Fetch is safe
at: It does **not** change your working files
Fetch leaves your working files, current branch and commits alone, so it is safe at any time, even mid-work.

## Remote-tracking branches
at: Where does Git keep the downloaded news?
Read-only labels named `<remote>/<branch>`, such as `origin/main`. Each says where that branch was on the remote at your last look. You cannot commit on them.

## Remote ahead
at: Here the remote is one commit ahead of your
After a fetch your `main` and `origin/main` can differ. Nothing is lost and nothing is merged yet.

## Look before you decide
at: Because the news is now local, you can study it
`git log main..origin/main` lists what the remote has and you lack; swap the names for your unpushed commits. `git diff main origin/main` shows the change, `--graph --all` draws everything.

## Then decide
at: Three honest options: do nothing for now
Wait, merge (`git merge origin/main`, or `--ff-only` for a simple forward move), or ask first. `git pull` is "fetch, then merge now". Look first when you have unfinished work.

## Pruning
at: When someone deletes a branch on the remote
A deleted remote branch leaves a stale `origin/<branch>` label. `git fetch --prune` removes such labels, never your own branches.

## New branches
at: a plain `git fetch` brings in every branch a colleague pushed
A plain fetch brings in colleagues' new branches as `origin/...` labels. To work on one, create a local branch from it.

## Why it matters
at: Fetch never surprises you.
Fetch cannot cause a conflict, shows the news in seconds, keeps `git status` honest and, with `--prune`, keeps the branch list tidy.

## In your repo
at: Fetching is safe at work: it changes only the `origin/...` labels.
Run `git fetch`, `git status --short --branch` and `git branch -r`. Look for old branches, but deleting them on the remote is a team decision.
