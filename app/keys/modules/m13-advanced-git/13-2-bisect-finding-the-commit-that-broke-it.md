# Key points · 13.2 bisect: finding the commit that broke it

## What this lesson covers
at: hunting for the commit that introduced a problem with
`git bisect` finds the commit that started a problem: `start`, `bad`, `good`, `skip`, `log`, `reset`, then `git bisect run` with a test script and its exit codes.

## A guessing game
at: Think of a number-guessing game.
Guess the middle of 1 to 1,000 and ten answers are enough: each answer throws away half.

## Bisect halves the range
at: A broken feature is the same game.
`git bisect` checks out the commit in the middle, you say whether the problem is there, and it halves the range again. About five tests for 30 commits.

## What you need
at: Two commits: one where the problem is present
One **bad** commit (usually the current one), one **good** commit (a release tag), and a way to tell them apart.

## The manual way
at: Git moves to a commit halfway between them
After `start`, `bad` and `good <tag>`, Git checks out the middle commit. You test and answer `good` or `bad`. At the end it prints the **first bad commit**.

## Skip, log, reset
at: says "I cannot test this one"
`git bisect skip` passes on a commit you cannot test. `git bisect log` prints your answers. **Always finish with `git bisect reset`**, which puts you back on your branch.

## Let a script do it
at: runs your command on each commit and reads its
`git bisect run <command>` reads the **exit code**: `0` good, `1` to `127` bad, `125` skip, above `127` stop.

## Keep the script safe
at: A test script in a repository might look like
The script must run without questions. Bisect checks out old versions, so a tracked script can change under you: keep a copy outside the repository if it changed.

## Other words
at: If you hunt for "the commit that fixed it"
Use `--term-old` and `--term-new` (or `git bisect old` and `new`) when good and bad are confusing.

## Not for everything
at: Bisect finds a change that is reproducible
It needs a reproducible problem. A flaky test will mislead it.

## Why it matters
at: You get the commit, not an opinion
Bisect turns "who broke it?" into a test, in about five steps for 30 commits and ten for 1,000, and pairs with `git revert`.

## In your repo
at: Read-only first: you can learn how much work a hunt
Count the commits since a tag, find one command that tells good from bad, and run real hunts in a spare clone or worktree.
