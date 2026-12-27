# Key points · 1.4 Ignoring files with .gitignore

## What this lesson covers
at: telling Git which files to leave alone with a `.gitignore` file
A `.gitignore` file lists patterns Git should leave alone. Learn the pattern rules, rules at several levels, `git check-ignore -v`, the already-tracked trap, and why secrets never go in.

## A list on the door
at: Imagine packing a car for a trip.
Pack the tent, leave the empty boxes and house keys. A list on the front door saves deciding again at every stop.

## What .gitignore is
at: file is that list. It is a plain text file
A plain text file with **one pattern per line**. Matching files stay out of `git status`, and `git add .` skips them. Typical: logs, build output, dependencies, editor files, secrets.

## Committed and shared
at: The `.gitignore` file is itself committed
It is committed itself, so the **whole team** shares the same rules.

## Comments and stars
at: A line starting with `#` is a comment.
`#` starts a comment, blank lines are ignored. `*` matches within one folder level (`*.log`). `?` matches one character.

## Slashes
at: A trailing `/` means "folders only"
A **trailing `/`** means folders only (`build/`). A **leading `/`** anchors to the folder holding the file (`/todo.txt`). No slash at the start or middle: match at any depth.

## Double stars and negation
at: Two stars in a row, written `**`, match any number of folders
`**` matches any number of folders (`docs/**/*.tmp`). `!` undoes an earlier rule; the **last matching line wins**. You cannot re-include a file whose folder is ignored: use `logs/*`, not `logs/`.

## Rules at different levels
at: A `.gitignore` inside a subfolder works for that folder and everything below it.
A subfolder `.gitignore` covers that folder and below. A **global ignore file**, set with `core.excludesFile`, holds personal rules such as OS and editor files. `.git/info/exclude` holds private repo rules.

## Checking a rule
at: Checking a rule.
`git check-ignore -v <path>` prints the file, line and pattern that ignores it, and nothing if the path is not ignored. `git status --ignored` lists ignored files.

## Already tracked
at: only affects untracked files.
A tracked file is **not** ignored. Run `git rm --cached <file>` and commit to stop tracking it but keep it on disk. Teammates lose the file on pull, so agree first. Use `--no-index` to check tracked paths.

## Secrets never go in
at: A `.env` file, a private key
Never commit `.env`, keys, tokens or passwords: Git remembers everything. Ignore them, and commit an `.env.example` with fake values instead.

## What it cannot do
at: It does not remove anything already committed from the history.
Ignoring a file later does not clean history. If a secret got in, **rotate it straight away**, then see Lesson 9.7.

## Why it matters
at: Without ignore rules, build output and editor files bury
A readable `git status`, no junk from `git add .`, secrets out of history, and **one shared file** instead of private rules of thumb.

## In your repo
at: Open a terminal in your repository at work.
Compare `git status --short` with `--ignored`. Look for tracked files that look like secrets and tell your lead. Compare your `.gitignore` with the starting file in the kit, but agree changes first.

## Questions for the team
at: Which folders and files do our tools generate that should be ignored
Who maintains `.gitignore`? Where do real secrets live? Do we commit an `.env.example`?
