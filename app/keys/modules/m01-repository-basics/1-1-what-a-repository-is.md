# Key points · 1.1 What a repository is

## What this lesson covers
at: what a repository is (a project folder plus its saved history)
A **repository** is a project folder plus its history. `git init` creates the hidden `.git` folder. Files are **tracked** or **untracked**, and you can start in a folder that already has files.

## The workshop and the archive
at: Picture a workshop with a locked archive room at the back.
In the workshop you build and change things. The archive records what the project looked like on the days you asked for a record. You can bring back any earlier day.

## Folder plus history
at: The archive is not a separate place on your computer.
A repository is the **project folder and its history**. The history sits inside the folder, in a hidden folder called `.git`.

## What git init does
at: turns an ordinary folder into a repository.
`git init` creates `.git` and **nothing else**. Your files are not touched or saved. Right after it, the history is empty.

## Inside .git: objects and refs
at: the archive itself. Every saved version of every file
- `objects`: every saved version of every file, and every commit.
- `refs`: name tags such as branches, each pointing at one commit.

## Inside .git: the small files
at: a tiny text file that says which branch you are on
- `HEAD`: which branch you are on.
- `config`: settings for this repository only.
- `index`: the staging area.
- `hooks`: optional scripts.

## Never delete .git
at: The two travel together.
Copy the folder with `.git` and you copy the history. Delete only `.git` and you have a **plain folder** again, history gone.

## Tracked and untracked
at: Git does not automatically look after every file in the folder.
A **tracked** file is in the latest commit or staged. Every other file is **untracked**: Git sees it but will not save it. `git ls-files` lists tracked files.

## An existing folder
at: You do not need an empty folder.
Run `git init` inside it. All files start untracked. Check with `git status` that you are not already **inside** a repository, and avoid huge folders like your home folder.

## Why it matters
at: The folder that contains `.git` is the top of the repository.
Git commands work from anywhere inside the repository. `.git` holds the only local copy of your history. **Untracked does not mean safe**: Git saves nothing it is not tracking.

## Start from anything
at: An old folder of documents, a script on your desktop
Any folder can become a repository with one command.

## In your repo
at: Open a terminal in your repository at work.
Find the top of your repo with `git rev-parse --show-toplevel`. Look at tracked files with `git ls-files` and untracked ones in `git status --short`. Do not run `git init` at work without asking.
