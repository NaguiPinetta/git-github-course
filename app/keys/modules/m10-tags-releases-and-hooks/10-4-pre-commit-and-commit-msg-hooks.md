# Key points · 10.4 pre-commit and commit-msg hooks

## What this lesson covers
at: writing a pre-commit hook that stops a commit
Write a **pre-commit** hook (conflict markers, a "do not commit" marker, large files) and a **commit-msg** hook (Conventional Commits). Exit codes and testing by hand.

## A last look
at: Think of the last look at a letter before you post it.
Quick checks at the last moment, by the person about to post: that is what two hooks do for a commit.

## The pre-commit hook
at: runs when you run git commit, before Git asks for a message
`pre-commit` runs before the message is asked for and looks at what is staged. A non-zero exit cancels the commit and nothing is stored.

## What it checks
at: After a merge conflict
Three checks: a leftover conflict marker (`<<<<<<<` or `>>>>>>>`), a "do not commit" note, and one very large file that would stay in the history for good.

## Read the staged version
at: The hook must look at the staged version of a file
Only the staged version goes into the commit. `git diff --cached --name-only --diff-filter=ACM` lists the files; `git diff --cached -U0` shows added lines starting with `+`.

## The commit-msg hook
at: runs after you have written the message and before the commit is stored
`commit-msg` gets the name of the message file as `$1`. A non-zero exit cancels the commit and keeps your message in `.git/COMMIT_EDITMSG`. The pattern is `type(scope): description`.

## Reading the pattern
at: Read it left to right: a type from the list
A type, an optional scope in brackets, an optional `!`, a colon, a space and a description. Let Git's own `Merge`, `Revert`, `fixup!` and `squash!` messages through.

## Exit codes
at: A shell script ends with the status of its last command
Status 0 means yes; non-zero means no. Write errors to standard error with `>&2`. Say which hook spoke, what was wrong and how to fix it.

## Test before you trust
at: A hook that refuses everything gets switched off
Test with a bad input and a good one: run the hook by hand and read `echo $?`. A hook that refuses everything is switched off; one that accepts everything gives false comfort.

## Cautions
at: Two cautions. First, matching text in sh is easy to get wrong
Keep hooks simple: file names with line breaks are not handled, and a lower-case "do not commit" passes a search for capitals. The kit has fuller versions.

## Why it matters
at: The cheapest place to fix a mistake is before it exists.
A refused commit costs seconds, a message rule that a tool checks is followed, tools need one message shape, and small tested hooks are easy to trust.

## In your repo
at: Read-only first. Do not install anything yet.
Count how many of your last thirty subjects the hook would refuse, and look for old conflict markers or large files. Agree on the rule first, then automate it.

## Questions for the team
at: Questions to bring to the team
Size limit, how Conventional Commits is enforced, and which messages pass unchecked.
