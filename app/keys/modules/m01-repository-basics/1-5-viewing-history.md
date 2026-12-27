# Key points · 1.5 Viewing history

## What this lesson covers
at: reading the history with `git log`
Read history with `git log` and its options `--oneline`, `-n` and `--stat`. Look inside one commit with `git show`. Learn what a commit ID is, and how the pager works.

## The ship's logbook
at: Think of a ship's logbook.
Each entry says who, when and what. Newest on top. To see how you got here, **read it backwards**.

## What git log shows
at: reads it. It lists the commits you made, newest first.
Newest first, each commit shows its **ID**, **author**, **date** and **message**.

## The commit ID
at: Git computes it from everything inside the commit
The ID is a **fingerprint (hash)** of the commit's files, message, author, date and parent. It is usually 40 characters. Change anything and the ID changes. Yours will differ from this course.

## Short IDs
at: Nobody wants to type 40 characters.
A **short ID** is the first few characters, enough to be unique. Git shows seven by default; a very large repository may need more.

## Options
at: prints one line per commit: the short ID and the subject.
`--oneline`: one line per commit. `-n 3` or `-3`: stop after three. `--stat`: files changed per commit. `-- <file>`: only commits touching that file. Options combine.

## The pager
at: When the output is longer than the screen
Long output opens in a **pager**, usually `less`. Space goes down, `b` up, `q` quits. If nothing happens, press `q`.

## git show
at: `git log` is the table of contents
`git log` is the contents page, `git show <commit>` opens one entry: author, date, message, then what changed. With no argument it shows the latest commit.

## HEAD
at: In the output of `git log` and `git show` you may see
**HEAD** means "where you are now": the latest commit of your current branch. `HEAD~1` is one commit before, `HEAD~2` two before.

## Why it matters
at: The log is the first place to look when something changed
Answer "when and why did this change?", benefit from good messages, get IDs for later commands, and explore safely: `log` and `show` never change anything.

## In your repo
at: Open a terminal in your repository at work.
Read the last ten commits, check authors are spelled consistently, and ask for one important file's history with `-- <file>`. Press `q` if the output seems stuck.
