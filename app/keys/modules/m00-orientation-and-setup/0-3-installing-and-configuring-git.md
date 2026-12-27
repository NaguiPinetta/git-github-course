# Key points · 0.3 Installing and configuring Git

## What this lesson covers
at: opening a terminal and a handful of basic terminal commands
Opening a terminal, a few basic commands, installing Git, setting identity, branch name and editor with `git config`, and the **system, global and local** config levels.

## Terminal
at: is a window where you type a command and press Enter
The **terminal** is a window where you type a command and press Enter. On a Mac use Terminal; on Windows use **Git Bash**, installed with Git; on Linux, your terminal app.

## Five commands
at: prints the current folder.
`pwd` shows the current folder, `ls` lists it (`ls -a` shows hidden files), `cd` moves (`cd ..` up, `cd ~` home), `mkdir` makes a folder, `cat` prints a file.

## Installing Git
at: Pick the route for your system, then check it worked
**macOS**: `git --version` offers the Command Line Tools, or `brew install git`. **Windows**: the git-scm.com installer or `winget`. **Linux**: your package manager, such as `apt`, `dnf` or `pacman`.

## Check the install
at: should print a line starting with
`git --version` should print a line starting `git version`. If the command is not found, reopen the terminal.

## Identity
at: written into every commit you make
`user.name` and `user.email` go into every commit. The email is a label, not a login; match an email on your GitHub account, or use GitHub's private noreply address.

## Branch and editor
at: the name of the first branch in new repositories.
Set `init.defaultBranch` to `main`. `core.editor` is the program Git opens for long text; if unset it is often `vim` (leave it with Esc, `:q!`, Enter). Try `nano` or `code --wait`.

## Three levels
at: The same setting can live in three files.
**System** (whole computer), **global** (`~/.gitconfig`, you in every repo), **local** (`.git/config`, one repo). The narrowest wins: local beats global beats system.

## Writing a level
at: Most people set name and email once with
Set name and email once with `--global`. Inside a repository, `git config` with no level writes the **local** file.

## Work identity
at: If your work email differs from your personal one
Set the work email locally in the work repo, or use `includeIf "gitdir:~/work/"` in `~/.gitconfig` to load an extra file for every repo under `~/work/`.

## Decide later
at: Line endings (`core.autocrlf`) differ between Windows and macOS
Line endings (`core.autocrlf`) are a **team decision**; note your value now (Lesson 13.4). GitHub sign-in is Module 5.

## Why it matters
at: Commits made before you set a name and email
Your name is on every commit and cannot be changed without rewriting history. A fixed branch name and a clear view of the three levels remove surprises.

## In your repo
at: Check these on the computer you will use for the course.
Run `git --version` and `git config --list --show-origin`. Is the identity right, and which file sets it? Note `core.autocrlf`. Do not edit company-managed files.
