# Key points · 3.1 Cloning a repository

## What this lesson covers
at: what a **remote** is and how `git clone` makes a full copy of one
A **remote** is a repository somewhere else, and `git clone` makes a full copy of it, named `origin`. You also meet HTTPS and SSH addresses and the `--depth` shortcut.

## A shared recipe book
at: Think of a shared recipe book that lives in the kitchen of your office.
Nobody writes in the one kitchen copy. Each cook **photocopies** the whole book, works in their own copy, and brings new pages back later.

## Remote and clone
at: In Git, the kitchen copy is a
A **remote repository** lives elsewhere (usually GitHub) and the team shares work through it. **Cloning** is the photocopy: `git clone <where> [folder]`.

## Offline practice
at: A practice script builds a pretend GitHub on your own computer
A script builds `shared.git` (the remote) and `teammate` (a colleague) on your computer. A clone from a folder path works like a clone from GitHub; only the address changes.

## What a clone copies
at: It is a full copy, not just the latest files
Every commit, every branch (as read-only `origin/...` labels) and a checked-out default branch. Hooks, local settings, stashes and uncommitted work are **not** copied.

## What a clone sets up
at: Git saves the address under a short name
Git saves the address as **`origin`** and makes your local `main` **track** `origin/main`, so `git status` can say whether you are up to date.

## Four address shapes
at: Four shapes you will meet
A folder path, a `file://` URL, an **HTTPS** address (login or token) and an **SSH** address (a key you set up once). Both GitHub forms reach the same repository.

## Shallow clones
at: A large repository can have years of history.
`git clone --depth 1` copies only the latest commit: faster and smaller, but `git log` stops there. Use it for build servers or a quick look, not for daily work.

## Why it matters
at: Cloning is how you start work on any team repository.
Cloning starts all team work. A clone is a **full backup**, `origin` saves you retyping the address, and the address type decides how you log in.

## In your repo
at: You probably cloned your work repository once, long ago.
Run `git remote -v` and `git branch -a`. Check whether you use HTTPS or SSH and whether your clone is shallow. Never re-clone over an existing folder.
