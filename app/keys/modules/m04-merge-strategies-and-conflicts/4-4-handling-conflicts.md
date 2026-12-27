# Key points · 4.4 Handling conflicts

## What this lesson covers
at: reading conflict markers; what `git status` and `git diff` show
Reading markers, resolving by editing, `git add`, then `commit` or `rebase --continue`, taking a whole file from one side, `zdiff3` and mergetools.

## A question for a person
at: Two editors fix the same sentence in different ways.
A **conflict** is Git handing you a question: both sides changed the same lines, and only a person can decide.

## Ours and theirs
at: Between `<<<<<<< HEAD` and `=======` is
Above `=======` is **our side**, the branch you stand on. Below it is **their side**, the other branch.

## Remove the markers
at: Your job is to make the file say what it should say
Make the file say what it should and **delete the three marker lines**. Keep one side, both, or write something new.

## Git shows you
at: lists the files under `Unmerged paths` as `both modified`
`git status` lists unmerged files (`UU`) and what to do next. `git diff` shows only the conflicted parts. Other files are already staged.

## Steps for a merge
at: Open each file listed as unmerged and edit it
Edit each file, `git add` it to say it is resolved, then `git commit`. `git merge --abort` goes back at any time.

## Steps for a rebase
at: The same, except the last step
After `git add`, run `git rebase --continue`. It may stop once per commit. In a rebase **the sides are swapped**: ours is the branch you rebase onto, theirs is your own commit.

## A whole file
at: Sometimes you want one version of a whole file
`git restore --theirs <file>` or `--ours` takes one side's **complete** file, not just the conflicting lines. Then `git add`.

## Older form
at: Both replace the file with that side's
`git checkout --theirs` is the older form. Both lose the other side's other changes in that file. `git checkout -m` rebuilds the markers.

## zdiff3
at: The setting `merge.conflictStyle` changes how Git draws a conflict.
With `zdiff3`, Git also shows the original lines between `|||||||` and `=======`, often making the answer obvious.

## Tools
at: `git mergetool` opens a graphical program
`git mergetool` or an editor's conflict view show the versions side by side. You still run `git add` and finish.

## Why it matters
at: A conflict is a question, not damage.
Stay calm, remove every marker (a committed `<<<<<<<` breaks everyone), remember the swapped sides, and use `git status` to see where you are.

## In your repo
at: Is `merge.conflictStyle` set?
Check `merge.conflictStyle` and your merge tool, and search for leftover markers with `git grep`. Do not start a merge at work just to look.
