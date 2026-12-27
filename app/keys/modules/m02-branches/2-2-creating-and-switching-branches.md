# Key points · 2.2 Creating and switching branches

## What this lesson covers
at: making a branch with
Make branches with `git switch -c` or `git branch <name>`, move with `git switch`, meet the older `git checkout`, and learn what happens to uncommitted changes.

## A safe page
at: Think of a shared recipe book.
Copy a page, try your soup on it, and put it back only when it works. A **branch** is that safe place; **switching** walks between pages.

## Create writes a label
at: Remember from Lesson
Creating a branch writes a new label where you stand. Switching moves HEAD to another label and updates your files to match.

## Two ways to create
at: There are two ways to create a branch.
`git switch -c <name>` creates and moves you. `git branch <name>` creates the label but leaves you where you are.

## Moving to an existing branch
at: To move to a branch that already exists:
Use `git switch <name>`. `git switch -` jumps back to the previous branch, like a back button.

## Starting point
at: The new branch starts where you stand.
A new branch points at the same commit as your current one, so both begin identical. They drift apart only when one gets a commit.

## Older commands
at: Older commands you will still meet.
`git checkout <name>` equals `git switch <name>`, and `git checkout -b <name>` equals `git switch -c <name>`. This course uses `switch` and `restore`.

## Uncommitted changes
at: What happens to changes you have not committed?
Uncommitted edits live in the working directory, not on a branch. Git either carries them along or refuses to switch.

## Carried along
at: If the files you changed are the
If no changed file differs between the branches, your edits come along and are still uncommitted on the new branch.

## Git refuses
at: If switching would change a file you have edited
If switching would overwrite your edits, Git refuses. Nothing is lost. Commit, discard on purpose, or stash (Lesson 2.5).

## Git protects you
at: Git protects you here.
Git would rather stop than overwrite work you have not saved.

## Why it matters
at: One branch per piece of work keeps changes apart.
Separate branches keep ideas apart. Create the branch **before** you start, and know that Git carries or refuses but never silently deletes.

## In your repo
at: Open a terminal in your repository at work.
Check `git status`, the current branch and `git branch -v`. A clean working directory makes switching always safe.
