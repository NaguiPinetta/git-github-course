# Key points · 4.2 Rebase

## What this lesson covers
at: what rebase does (replaying your commits on top of a new base)
**Rebase** replays your commits on a new base. This lesson covers `git rebase main`, new commit IDs, the golden rule, `--continue` and `--abort`.

## Retyping the chapter
at: Imagine you wrote a chapter based on page 10
A merge staples your chapter to the editor's new page. A **rebase** retypes it on top, as if you had started later.

## The command
at: You stand on the feature branch and name the new base:
Stand on the feature branch and run `git rebase main`: replay my commits that `main` lacks on top of `main`.

## Straight line
at: Nothing marks that there was ever a split.
After a rebase the history is **a straight line**. Merging the branch afterwards is a fast-forward.

## New IDs
at: A commit's ID is calculated from its content, its message, its date
An ID depends on content, message, date and **parent**. Replayed commits get **new IDs**, so a rebase is a small rewrite of history.

## Golden rule
at: The golden rule: do not rebase commits that other people already have.
**Do not rebase commits other people already have.** Their history and yours would disagree. Your own unshared branch is fine. Pushing rewritten history is Lesson 9.7.

## When it stops
at: When the replay stops. If one of your commits changes the same lines
If a commit touches the same lines as the new base, the rebase **stops** and waits for you.

## Three ways out
at: fix the files, `git add` them and run
Fix and `--continue`; `--skip` drops the commit; **`--abort`** restores the branch as it was. Abort is always safe.

## Why it matters
at: No merge commits, no crossing lines
Rebase gives a straight history and keeps a branch current, but it changes IDs and can hurt a team if misused.

## In your repo
at: Which of your branches have a remote copy
Check which branches have a remote copy: those commits may be on other machines. Do not rebase a shared branch to try it out.
