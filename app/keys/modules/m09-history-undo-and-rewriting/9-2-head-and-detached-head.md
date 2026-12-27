# Key points · 9.2 HEAD and detached HEAD

## What this lesson covers
at: as "where you are now"
`HEAD` marks where you are. Name commits relative to it, look at old commits or tags, and keep work done on a **detached HEAD** by giving it a branch.

## A bookmark in the history
at: Think of a bookmark in a long book.
`HEAD` is a **bookmark** in the history. Normally it points to a branch, and the branch points to a commit. Commit, and the branch and `HEAD` move forward together.

## Reading .git/HEAD
at: That says: "I am on the branch
`cat .git/HEAD` shows `ref: refs/heads/main`: HEAD names a branch, not a commit.

## Relative names
at: You often want "the commit before this one".
Write relative names from `HEAD` (or any ref): `~` goes back along first parents, `^` picks a parent. They work in `log`, `show`, `diff`, `reset` and `revert`.

## Tilde and caret
at: is the parent. HEAD~2 is the grandparent
`HEAD~2` is two commits back. `HEAD^2` is the **second parent** of a merge commit. `@` alone means `HEAD`.

## Looking at an old commit
at: You can check out any commit, not only a branch.
`git switch --detach <commit or tag>` checks out an old state without moving any branch. `git checkout <tag>` is the older command for the same thing.

## What detached means
at: Now HEAD holds a commit ID instead of a branch name.
**Detached HEAD**: `HEAD` holds a commit ID instead of a branch name. It is not an error, and it is safe for looking around.

## Committing while detached
at: You can edit and commit.
A commit made while detached sits on top of where you started, but no branch follows it. Switch to a branch and nothing names that commit; Git warns you.

## Keeping the work
at: The work is not gone yet
Unreferenced commits survive for a while and the reflog remembers them, but save the work at once: `git switch -c <name> <commit ID>` with the ID from the warning.

## Why it matters
at: HEAD~3 and main^2 are shorter and still exact.
Relative names save copying IDs, detached HEAD is a safe way to look at the past, and knowing the warning helps you save work in time.

## In your repo
at: Are you on a branch or detached?
Check `git status` and `cat .git/HEAD` at work. If you are detached by accident, switch back. Release tags let anyone look at what shipped.
