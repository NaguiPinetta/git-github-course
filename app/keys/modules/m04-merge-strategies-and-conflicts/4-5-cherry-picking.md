# Key points · 4.5 Cherry-picking

## What this lesson covers
at: copying one commit onto another branch with `git cherry-pick <commit>`
Copy one commit onto another branch with `git cherry-pick`, use `-x`, handle conflicts, and know when it is right or a smell.

## A correction in two editions
at: Picture a cookbook with two editions
A fix is needed in an old edition without the new recipes. Someone copies **one correction** across.

## What it does
at: That is a **cherry-pick**: take one commit from anywhere
A cherry-pick applies one commit's change as a **new commit** on your branch.

## New ID
at: Git looks at what that commit changed, applies the same change here
The copy has the same message and author but a **different ID**. The original stays, and the branches are not joined.

## The -x option
at: adds a line to the message
`-x` adds `(cherry picked from commit ...)` to the message, so people can find the original later.

## Conflicts
at: A cherry-pick applies the change in the context of the new branch.
If the surrounding lines differ you get a conflict. Resolve, `git add`, `git cherry-pick --continue`; or `--skip`; or `--abort`. It often means the fix depends on missing commits.

## Right
at: **A hotfix.** A fix made on `main` must also reach
Right uses: a **hotfix** that must reach a release branch without the rest of `main`, or rescuing a commit from the wrong branch.

## A smell
at: **Copying instead of merging.**
Smells: many cherry-picks (use a merge), copying both ways (the same change twice), or picking a commit that depends on others.

## Seeing copies
at: To see which commits on `main` have a copy
`git log --left-right --cherry-mark main...release-1.0` marks changes present on both sides with `=`.

## Why it matters
at: It gets a fix to customers without shipping everything.
It ships a fix without everything else, but creates a second commit, not a link. Overuse means the branch layout is wrong.

## In your repo
at: Does your repository have release branches
Do you have release branches? Do commits say `cherry picked from`? Cherry-picking onto a shared branch changes it for everyone.
