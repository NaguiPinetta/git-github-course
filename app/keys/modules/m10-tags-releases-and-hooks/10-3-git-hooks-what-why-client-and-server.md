# Key points · 10.3 Git hooks: what, why, client and server

## What this lesson covers
at: what a Git hook is and when Git runs it
A **hook** is a script Git runs at a fixed moment. Where hooks live, client and server hooks, sharing them with `core.hooksPath`, `--no-verify`, and hooks compared with CI.

## A check at the door
at: Think of the doorbell and the lock on a shop door.
A shop can put a small check at the door that runs at a fixed moment and can say yes or no.

## What a hook is
at: is such a check: a small program that Git runs by itself
A **hook** is a small program Git runs at a fixed moment, such as before a commit. Git runs the file if it has the exact name and is **executable**.

## The name is the moment
at: A file called
The file name is the moment: `pre-commit`, `commit-msg`, `pre-push`. No extension, such as `.sh`.

## The exit code is the answer
at: A script that ends with status 0 says
Status 0 means go on; any other status stops the action. Hooks that run after the fact, such as `post-checkout`, cannot cancel anything.

## Any language
at: The first line of the file
The first line (the shebang, like `#!/bin/sh`) picks the program. In this course hooks are plain `sh`.

## Client hooks
at: run on your computer. Examples
**Client-side hooks** run on your computer and help the person typing: `pre-commit`, `commit-msg`, `post-checkout`, `pre-push` and more.

## Server hooks
at: run on the computer that receives a push
**Server-side hooks** (`pre-receive`, `update`, `post-receive`, `post-update`) can refuse a push for everyone, but only where you control the server. GitHub.com uses rules and Actions instead.

## Where hooks live
at: Every repository has a folder
Every repository has `.git/hooks`, filled with `.sample` files that Git ignores. `git help hooks` lists every hook.

## Hooks are not cloned
at: The .git folder stays on your computer.
`git clone` does not copy `.git/hooks` or your settings. A hook there protects only you.

## A versioned hooks folder
at: Put the hooks in a normal folder inside the project
Commit the hooks in `.githooks/`, then each clone runs `git config core.hooksPath .githooks` once.

## The setting is not shared
at: The setting itself is not shared
Git stores the executable mode, so the hooks arrive executable. The setting lives in `.git/config`, so put the setup step in the README and check it.

## A global path replaces
at: You can set core.hooksPath for your whole user account
A global `core.hooksPath` **replaces** `.git/hooks`, and a local one replaces the global one. `git config --show-origin core.hooksPath` shows which wins.

## Skipping
at: skips pre-commit and commit-msg
`git commit --no-verify` skips the commit hooks and `git push --no-verify` skips pre-push. Hooks are a convenience, not a lock.

## Hooks or CI
at: Both run checks, in different places
A hook gives quick feedback on your computer but can be skipped. **CI** runs on GitHub for everyone and can be required.

## Rule of thumb
at: So the rule of thumb is
Use hooks for quick feedback and CI to enforce what must hold. Hook managers such as pre-commit, Husky and Lefthook install shared hooks from a config file.

## Why it matters
at: Mistakes are cheapest to catch before the commit.
Catching a mistake before the commit is cheap, a hook says no the same way every time, and a hook is never a lock.

## In your repo
at: Read-only first:
Check `core.hooksPath`, which hooks exist and whether you use `--no-verify`. Agree with the team before turning hooks on for everyone.
