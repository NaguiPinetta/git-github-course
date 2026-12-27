# Key points · 12.2 Repositories, issues and pull requests from gh

## What this lesson covers
at: opening the browser with
Repositories, issues and pull requests from the terminal with `gh`, `--web` to jump to the browser, and `--json` with `--jq` to read answers as data.

## A phone order
at: Think of a restaurant order.
The website is the counter; `gh` is the phone call. The kitchen is the same, but the call is **short** and a script can repeat it.

## Noun and verb
at: Inside a clone,
Commands are **noun then verb**: `gh pr create`, `gh issue list`. Inside a clone `gh` finds the repository; elsewhere use `--repo OWNER/REPO` or `GH_REPO`.

## Repositories
at: with the address worked out for you
`gh repo clone` is `git clone` with the address worked out. `gh repo create NAME --private` makes a repository; `--source=. --push` connects your folder. `gh repo view` reads it.

## Issues
at: shows open issues
`gh issue list` filters by label, assignee or state. `gh issue create` takes `--title`, `--body` and `--label`. `gh issue view 12` reads one.

## Creating a pull request
at: pushes your branch if needed and opens a pull request
`gh pr create` pushes if needed and opens the pull request. `--fill` uses your commits, `--draft` opens a draft, `--reviewer` asks for reviews.

## Looking at pull requests
at: show what is open and what needs you
`gh pr list`, `gh pr status` and `gh pr checks` show what is open, what needs you and how CI did. `gh pr view` and `gh pr diff` read one.

## Checking one out
at: makes a local branch with the code of pull request 12
`gh pr checkout 12` equals `git fetch origin pull/12/head:pr-12` and `git switch pr-12`. GitHub keeps every pull request's head at `pull/N/head`.

## Review and merge
at: records a review
`gh pr review` approves, requests changes or comments. `gh pr merge` uses `--merge`, `--squash` or `--rebase`; `--auto` waits for the required checks. Your branch rules still apply.

## Output as data
at: prints a table for people
By default `gh` prints a table. **`--json`** with field names prints data; **`--jq`** picks from it with no `jq` install; `--template` formats it.

## The default limit
at: shows 30 by default
`gh pr list` shows **30** by default. Raise `--limit`, or a script sees only the first page.

## No dry run
at: acts on GitHub at once
`gh` changes GitHub immediately. A merge or a deleted branch is not a rehearsal, so try new commands in the sandbox.

## Why it matters
at: Fewer steps for daily work.
Fewer steps, one command for you **and** for a script, `--json` that turns a screen into data, and a clearer view of how pull requests are stored.

## In your repo
at: Read-only commands, run from a clone of your work repository
Run `gh repo view`, `gh pr list` and `gh pr status` at work. Ask which clicks could be one command and whether merging from the terminal is allowed.
