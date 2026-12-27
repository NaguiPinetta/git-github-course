# Key points · 1.2 Working directory, staging area and commits

## What this lesson covers
at: the three places a change lives in Git
The **three places** a change lives: working directory, staging area, commits. Moving changes with `git add` and `git commit`, reading `git status`, and unstaging with `git restore --staged`.

## Packing a parcel
at: Think of packing a parcel.
Your desk holds work in progress. You put a few things in an **open box**, and when it holds what belongs together you **seal** it and shelve it. A sealed parcel never changes.

## Three places
at: is your desk: the ordinary files and folders you see and edit
- **Working directory**: your desk, the files you edit.
- **Staging area** (index): the open box for the next commit.
- **Commits**: sealed snapshots of the whole project, with message, author and date.

## Two commands
at: Two commands move a change along
`git add <file>` copies a file's current state into the staging area. `git commit -m "message"` seals the staging area into a **new commit**.

## Why a box in the middle
at: Because a working day is messy.
A day mixes a typo fix, a new section and a setting. Staging lets you **commit the typo fix alone** and leave the rest on your desk, so each commit tells one story.

## add copies a moment
at: copies a moment, not a file forever.
Edit a file **after** staging it and the box still holds the older version. `git status` then lists the file twice. Stage it again to include the new edits.

## Reading git status
at: This is the command to run whenever you are unsure.
Run `git status` whenever unsure. It names the branch and lists up to three groups of files.

## The three groups
at: in the staging area, going into the next commit.
- **Changes to be committed**: staged.
- **Changes not staged**: tracked files you changed.
- **Untracked**: files Git was never asked to look after.

## The short form
at: packs this into two columns before each file name
`git status --short`: left column is the **staging area**, right column the **working directory**. `M ` staged, ` M` not staged, `A ` new and staged, `??` untracked.

## Changing your mind
at: takes a file back out of the box.
`git restore --staged <file>` takes a file **out of the box**. Your edits stay in the working directory.

## Why it matters
at: Half-finished work does not sneak into a commit
You choose what each commit holds, `git status` explains most surprises, and **small focused commits** are easier to review and undo later.

## In your repo
at: These commands only read; they change nothing.
Run `git status` at work. Recognise every modified and untracked file? Stray editor or build files mean the `.gitignore` needs work. `git commit -a` skips the staging area.
