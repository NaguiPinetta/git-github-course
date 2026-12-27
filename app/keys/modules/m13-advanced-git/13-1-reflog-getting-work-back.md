# Key points · 13.1 reflog: getting work back

## What this lesson covers
at: the reflog, Git's private diary of where
The **reflog** records where `HEAD` and every branch have pointed. Read it with `git reflog`, rescue lost commits after a reset, a deleted branch, a bad rebase or a dropped stash, and know its limits.

## A ship's logbook
at: Picture a ship's logbook.
The map shows where you are; the **logbook** lists every place you have been. If you took a wrong turn, read the log and sail back.

## What the reflog is
at: Git keeps a logbook like that.
Every time a name (branch, tag, `HEAD`) moves, Git writes one line: where it pointed before and why it moved. That diary is the **reflog**.

## Reading it
at: newest line first. Here is a short one
`git reflog` lists `HEAD`'s moves, newest first. `HEAD@{2}` means "where `HEAD` was two moves ago".

## Branch diaries and time
at: lists only that branch's moves.
`git reflog show <branch>` lists one branch's moves. A time works too: `main@{yesterday}`.

## Two steps
at: Find the line in
First **find the line** where the work still existed. Then **point something at that commit**. A new branch (`git branch rescue <ID>`) is safest, because a branch keeps the commit alive.

## After a hard reset
at: The commits are not deleted; the branch just left them.
The line before the reset is where you were. `git reset --hard 'HEAD@{1}'` goes back.

## After a deleted branch
at: prints Deleted branch name
`git branch -D` prints the tip's ID. Otherwise the reflog still lists the commits. `git branch <name> <ID>` brings the branch back.

## After a bad rebase
at: Git writes ORIG_HEAD right before such a move
`git reset --hard ORIG_HEAD` goes straight back. If a later command overwrote it, the reflog has the older line.

## A dropped stash
at: The stash keeps work in commits too.
`git stash drop` prints an ID; `git stash apply <ID>` restores the work. If you lost it, `git fsck --unreachable --no-reflogs` lists commits no name reaches.

## Committed work only
at: Edits you never committed or stashed are not in any commit.
`git reset --hard` or `git restore` on uncommitted edits cannot be undone.

## Local and expiring
at: It lives in your .git folder and is never pushed.
The reflog is **local**: no teammate can read it, and a clone starts empty. Old lines **expire** (`gc.reflogExpire`, `gc.reflogExpireUnreachable`).

## Quote the name
at: contains characters some shells treat specially
Write `'HEAD@{1}'` in single quotes: it works in every shell, PowerShell included.

## Why it matters
at: A "lost" commit is usually only unreachable.
Most mistakes from Module 9 become undoable, experiments get cheap, and recovery has a time limit and one owner.

## In your repo
at: Read-only first. These commands only look.
Read your last moves with `git reflog -10`. Never run `git reflog expire` or `git gc --prune=now`: they remove the net.
