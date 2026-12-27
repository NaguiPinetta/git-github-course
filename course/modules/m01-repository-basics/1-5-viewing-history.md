# Lesson 1.5 · Viewing history

**Covers:** reading the history with `git log`; its common options `--oneline`, `-n 3` and `--stat`; looking inside one commit with `git show`; what a commit ID is and how to shorten it; the pager. **Does not cover:** the many other `git log` options, such as graphs, filters and formats (Lesson [9.3](../m09-history-undo-and-rewriting/9-3-git-log-options.md)), comparing two versions line by line (Lesson [1.6](1-6-viewing-diffs.md)), history that is not a straight line (Lesson [9.1](../m09-history-undo-and-rewriting/9-1-linear-and-non-linear-history.md)), or what `HEAD` means in depth (Lessons [2.1](../m02-branches/2-1-what-a-branch-is-and-head.md) and [9.2](../m09-history-undo-and-rewriting/9-2-head-and-detached-head.md)).

## 1 · The idea

Think of a ship's logbook. Each entry says who wrote it, when, and what happened. The newest entry is on top, and each one follows from the one before. If you wonder how the ship got here, you read the log backwards.

A repository's history is that logbook, and **`git log`** reads it. It lists the commits you made, newest first. For each commit it shows:

- the **commit ID**: a long code that names this commit and no other;
- the **author**: the name and email set in Lesson 0.3;
- the **date**;
- the **message** you wrote.

**What is a commit ID?** Git computes it from everything inside the commit: the files as they were, the message, the author, the date and the ID of the commit before it. That is why it is called a fingerprint, or **hash**. It is usually 40 characters of digits and the letters `a` to `f`, such as `e2bf8b3b43fc17d4...`. Two commits never share an ID, and if anything about a commit changed, its ID would change too. Your IDs will always differ from the ones in this course.

Nobody wants to type 40 characters. Git accepts the **short ID**: the first few characters, as long as they are enough to tell the commit apart from every other one. Seven characters is what Git shows by default, and a very large repository may need a few more.

**Useful options.**

- `git log --oneline` prints one line per commit: the short ID and the subject. It is the best way to see the shape of the history at a glance.
- `git log -n 3` (or `git log -3`) stops after three commits. Use it when the history is long.
- `git log --stat` adds, under each commit, the list of files it changed and how many lines were added or removed.
- `git log --oneline -- <file>` shows only the commits that changed that file.

You can combine them: `git log --oneline -n 3`.

**The pager.** When the output is longer than the screen, Git shows it page by page in a program called a **pager**, usually `less`. Press the space bar to go down, `b` to go back up, and `q` to quit. If nothing seems to happen, you are probably still inside the pager: press `q`.

**Looking inside one commit: `git show`.** `git log` is the table of contents; `git show <commit>` opens one entry. It prints the commit's author, date and message, followed by exactly what changed. Without an argument you get the latest commit. `git show --stat <commit>` prints only the summary of files.

**`HEAD`.** In the output of `git log` and `git show` you may see `(HEAD -> main)` next to the newest commit. **`HEAD`** is Git's name for "where you are now": the latest commit of the branch you are on. So `git show HEAD` is the commit you just made, and `HEAD~1` means "one commit before HEAD", `HEAD~2` two before. Branches and `HEAD` get their own lessons in Module 2.

## 2 · Why it matters

- **You can answer "when and why did this change?"** The log is the first place to look when something changed and nobody remembers why.
- **Good messages pay off here.** A history of clear subjects can be read like a changelog; a history of "update" and "fix" cannot (Lesson 1.3).
- **You need IDs to ask for commits.** Later lessons (diffs, revert, cherry-pick) all start with "take this commit's ID".
- **Reading is safe.** `log` and `show` never change anything, so you can explore without fear.

## 3 · Try it

Fifteen minutes. First build a small practice history with the ready-made script (Lesson 0.4 put the course in `~/git-github-course`):

```bash
bash ~/git-github-course/practice/m01-history.sh
cd ~/git-practice/history
```

1. Read the whole log:

```bash
git log
```

2. One line per commit, then only the latest three:

```bash
git log --oneline
git log --oneline -n 3
```

3. See which files each commit touched:

```bash
git log --stat -n 2
```

4. Look inside the latest commit, then at a commit two steps back:

```bash
git show HEAD
git show --stat HEAD~2
```

5. Copy a short ID from step 2 and show that commit by it (replace `a1b2c3d` with a real ID from your own `git log --oneline`):

```bash
git show --stat a1b2c3d
```

6. Show only the commits that changed one file:

```bash
git log --oneline -- checklist.md
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 1.5`. It looks at `~/git-practice/history` and says whether the practice history is there and untouched.

**What you should see:** The commit IDs, dates and times on your screen will differ from the examples. (1) Five commits, newest first, each starting with `commit` and a 40-character ID, then `Author: Practice Person <practice@example.com>`, a `Date:` line and the message indented below. One commit has a subject and a longer body separated by a blank line. If the output is long, press `q` to leave the pager. (2) Five lines such as `e2bf8b3 (HEAD -> main) Add tagging step to the checklist`, newest first, down to `Add team notes`. With `-n 3`, only the first three. (3) Under each of the two commits, a line such as ` checklist.md | 1 +` and `1 file changed, 1 insertion(+)`; the second commit, "Move stand-up to 9:45", shows ` notes.md | 2 +-` and `1 insertion(+), 1 deletion(-)`, because one line was replaced. (4) `git show HEAD` prints the "Add tagging step" commit followed by a diff ending in `+- Tag the release`, using a leading `+` for a line added. The second command prints the "Add release checklist" commit and `checklist.md | 3 +++`. (5) The same kind of output for the commit whose ID you copied. (6) Two lines: `e2bf8b3 (HEAD -> main) Add tagging step to the checklist` and `b014b17 Add release checklist`.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read; they change nothing.

```bash
git log --oneline -n 10
git log --stat -n 3
git show HEAD
git log --oneline -n 5 -- README.md
```

- Pick one recent commit. From the log and `git show` alone, can you tell what changed and why?
- Who are the authors? Are names and emails written the same way every time? (Mixed spellings usually mean a missing setting from Lesson 0.3.)
- Pick one file that matters and ask for its history with `-- <file>`. When was it last changed, and by whom?
- If the output seems to hang, press `q`.

Questions to bring to the team:

- When something breaks, do we start by reading the log? What would help us find the right commit faster?
- Do our commit subjects tell a story, or do many say only "fix" or "update"?

## 5 · Check yourself

1. In which order does `git log` list commits? **Newest first.**
2. What is a commit ID? **A fingerprint (hash) of the commit's contents, usually 40 characters; its first seven or so characters are enough to name it.**
3. Which option prints one line per commit? **`--oneline`.**
4. What does `git show HEAD` print? **The latest commit of your current branch: its author, date and message, then what changed.**
5. The screen shows a page of output and nothing happens when you type a command. What now? **You are in the pager: press `q` to leave it.**

## 6 · Playbook note

In section 1 of your team Git playbook, write one line: what should a reader be able to learn from our `git log --oneline`? Write it in your own words and mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-log`, `git-show` and `gitrevisions` manual pages (for `HEAD~1` and short IDs).
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, "Viewing the Commit History".
- roadmap.sh, "Git and GitHub": topic names "Viewing history" and "git log" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a ship's logbook. Each entry says who wrote it, when, and what happened. The newest entry is on top. If you wonder how the ship got here, you read it backwards.

A repository's history is that logbook, and git log reads it. It lists your commits, newest first. For each one you see the commit ID, the author, the date, and the message.

[ pause ]

What's a commit ID? Git works it out from everything inside the commit: the files, the message, the author, the date, and the ID of the commit before. So it's a fingerprint, a hash. Usually forty characters of digits and the letters a to f. Change anything, and the ID changes. Your IDs will never match the ones in this course, and that's fine.

Nobody types forty characters. The first seven or so are enough, as long as they point to just one commit.

[ pause ]

A few options carry you far. Dash dash oneline gives one line per commit: short ID and subject. It's the best way to see the shape of a history. Dash n three stops after three commits. Dash dash stat adds the list of files each commit touched. And git log, dash dash, then a file name, shows only the commits that changed that file.

If the output is long, Git hands it to a pager. Space goes down. Q quits. If nothing seems to happen, press Q.

[ pause ]

Git log is the table of contents. Git show is one entry. Give it a commit ID and it prints the author, the date, the message, and exactly what changed. With no argument, you get the latest commit.

You'll also see HEAD. That's Git's name for where you are now, the latest commit on your current branch. HEAD tilde one means one commit before it.

All of this only reads. Nothing here changes your repository, so explore freely. When something breaks at work, this is where you start: read the log, find the commit that looks right, and open it with git show.

Run the practice script, then read the log five different ways, and open one commit with git show.

</details>
