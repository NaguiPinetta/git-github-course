# Key points · 3.3 Pushing and pulling

## What this lesson covers
at: sending your commits with `git push` and `git push -u origin <branch>`
Send commits with `git push`, receive with `git pull`, understand a rejected push, see that pull is a fetch plus a merge or rebase, and delete a remote branch.

## Push and pull
at: Back to the shared recipe book in the office kitchen
**Push** takes your new pages to the master copy. **Pull** collects the pages others added to yours. On a real team the kitchen is GitHub; here it is `shared.git`.

## Push needs to know where
at: A full push names the remote and the branch
After a clone, `main` already tracks `origin/main`, so plain `git push` works. A **new** branch needs `git push -u origin <branch>` once; it creates the branch and remembers the link.

## A push can be rejected
at: A push can be rejected.
Git only lets you add to the end of the remote branch. If a colleague pushed first, your push would hide their commits, so Git refuses with "fetch first".

## Rejected means behind
at: This is not an error in your work.
It means "collect the new pages first". Pull, then push again. Do not force the push: it would throw away your colleague's work.

## What a pull is made of
at: is two steps in one
`git pull` is a **fetch** (download new commits, update `origin/...`) followed by an **integration**: a merge or a rebase.

## Choosing how to integrate
at: If your branch has no new commits of its own
With no commits of your own, pull just fast-forwards. If both sides have new ones, Git asks you to choose: `--no-rebase` (merge), `--rebase`, or `--ff-only` (refuse if the lines split).

## A default for pull
at: You can set a default so you do not repeat it
Set `pull.rebase` or `pull.ff` once to avoid repeating the option. The team chooses in Lesson 4.6; this module uses merge.

## Deleting a remote branch
at: This deletes only the remote branch.
`git push origin --delete <branch>` removes the branch on the remote. Your local branch stays until you delete it. Agree with the team on who deletes.

## Why it matters
at: Push is how your work becomes the team's work.
Unpushed commits live on one computer. A rejected push protects colleagues. Knowing pull = fetch + integrate lets you do each part by hand. Delete finished remote branches.

## In your repo
at: These commands only read, so they are safe at work.
Run `git status`, `git log --oneline origin/main..HEAD` (what a push would send) and check `pull.rebase`. Agree with your team before pushing or deleting remote branches.

## Questions for the team
at: When we pull, do we merge or rebase?
Ask: merge or rebase on pull, is there already a default, and how often should everyone push?
