# Key points · 12.3 gh in automation

## What this lesson covers
at: a script that lists the pull requests waiting for review
Using `gh` in scripts and Actions: a token from `GH_TOKEN`, `--json` with `--jq`, exit codes, limits, and one working script.

## A rota on the fridge
at: Think of a kitchen rota stuck on the fridge.
A task only in someone's head stops when they leave. A **script** is the written rota, and `gh` is the part that talks to GitHub.

## A token that is not yours
at: The script gets its token from the environment variable
Scripts read **`GH_TOKEN`** from the environment. In Actions the job already has `${{ github.token }}`. Nothing is stored in the repository, and it is never your personal login.

## Output a program can read
at: Output a program can read.
`--json` prints data, `--jq` or `--template` shapes it. No colours or tables to trip over.

## Exit codes
at: ends with 0 when it worked
`gh` exits 0 on success and 1 on failure; 2 means cancelled and 4 means it needs authentication. `set -eu` stops a script at the first failed command.

## Least privilege in Actions
at: Give the workflow the smallest
Write `permissions:` with only what the job needs, put the token in the step's `env:`, and set `GH_REPO` because a job may not be in a clone.

## More than one page
at: return 30 items unless you pass
List commands return **30** items unless you pass `--limit`. `gh api --paginate` follows pages; `--slurp` joins them into one list.

## Shape of a team script
at: A good shape for a team script.
Start with `#!/bin/sh` and `set -eu`. Print a usage message, exit 2 on a wrong call, quote variables, and never write a token into the file.

## Testable and careful
at: A way to run it
Give the script a way to run **without** GitHub (here `--file`) so you can test it. A script that changes GitHub should only print what it would do until you add `--apply`.

## Aliases and extensions
at: saves a short name for a command on your own computer
**Aliases** are personal, so scripts use the full command. An **extension** is a `gh-name` program that runs with your rights: read where it comes from, and keep team scripts free of them.

## The weekday workflow
at: writes the answer to the job's summary page and needs only read access
The workflow runs the script on weekdays and by hand, with `contents: read` and `pull-requests: read`. A scheduled run uses the default branch, so the script must be there.

## Why it matters
at: A task written down gets done the same way every time.
A written script repeats the same way, least privilege limits mistakes, a script that runs offline can be **tested**, and the token never enters a commit.

## In your repo
at: Which scripts or workflows already call
Search for `gh` and `GH_TOKEN` in workflows and scripts. Whose token does each one use, and does it have `set -eu`, a usage message and an offline mode?
