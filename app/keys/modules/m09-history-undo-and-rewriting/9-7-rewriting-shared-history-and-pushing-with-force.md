# Key points · 9.7 Rewriting shared history and pushing with force

## What this lesson covers
at: why rewriting commits that others already have causes trouble
Why rewriting pushed commits hurts others, **`--force-with-lease`** against **`--force`**, how teammates recover, protected branches, and what to do about a leaked secret.

## The reprinted page
at: Think of a group document that everyone has printed.
Replace page 5 quietly and the others' pages no longer fit yours. A rewritten branch is the same: teammates keep the old commits.

## New IDs, diverged
at: That is a rewritten branch.
Amend, rebase and reset make **new commits with new IDs**. If the old ones were pushed, your branch and your teammates' have **diverged**.

## Why a push is refused
at: Why a plain push is refused.
A remote only moves a branch forward in a straight line. A rewritten branch is not, so the push is rejected as non-fast-forward. Only a **force** push can replace it.

## Plain force
at: replaces the remote branch with yours, whatever is there.
`--force` overwrites the remote branch. A commit a teammate pushed meanwhile is thrown away without a word.

## Force with lease
at: says "replace it, but only if it is still what I last saw".
`--force-with-lease` refuses (`stale info`) if the remote branch changed since your last fetch. This is the form the course teaches. It trusts your last fetch.

## Force if includes
at: adds a second guard
`--force-if-includes` also requires your branch to contain the remote tip you fetched. Use it when a tool fetches in the background.

## After a force push
at: After a force push, others see
Tell teammates first. Never a plain `git pull`: it merges the old commits back and duplicates them.

## Two recovery paths
at: They have no commits of their own on the branch.
No local commits: `git fetch` then `git reset --hard origin/<branch>`. With local commits: `git rebase --onto origin/<branch> <old tip>`, where the old tip is `origin/<branch>@{1}` right after the fetch.

## Protected branches
at: A force push can also be refused by the host.
A branch protection rule or ruleset can forbid force pushes. Protect `main` and release branches; feature branches stay open.

## Rotate first
at: If a password, a key or a token was committed and pushed
A leaked secret: **rotate it first**, since anyone who cloned already has it. Only then clean the history.

## filter-repo
at: The tool Git's documentation recommends
`git filter-repo` runs on a **fresh local clone**, removes a path or replaces text in every commit, and drops `origin`. Agree with the team how rewritten branches are pushed and how everyone re-clones.

## Why it matters
at: The lease form makes that much harder.
A force push can erase a colleague's work, everyone who has the branch must act, protection is the net, and a leak is a security incident first.

## In your repo
at: Does your repository protect main?
Look at your branch protection (read-only) and ask who has force-pushed before. Agree who may force-push what and who owns the secret-leak steps.
