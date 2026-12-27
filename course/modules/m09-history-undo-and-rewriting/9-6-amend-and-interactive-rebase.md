# Lesson 9.6 · Amend and interactive rebase

**Covers:** changing the last commit with `git commit --amend` (new content, new message with or without `--no-edit`, a different author); interactive rebase with `git rebase -i` and its actions `pick`, `reword`, `edit`, `squash`, `fixup` and `drop`, and reordering by moving lines; running the same edit without an editor with `GIT_SEQUENCE_EDITOR`; `--exec`; stopping with `git rebase --abort`. **Does not cover:** fixup commits and `--autosquash`, which Lesson [7.6](../m07-team-practices/7-6-a-clean-git-history.md) taught, rebasing a branch onto another one (Lesson [4.2](../m04-merge-strategies-and-conflicts/4-2-rebase.md)), moving a branch with `git reset` (Lesson [9.5](9-5-git-reset-soft-mixed-and-hard.md)), or pushing a rewritten branch (Lesson [9.7](9-7-rewriting-shared-history-and-pushing-with-force.md)).

## 1 · The idea

Think of editing a manuscript before it goes to the printer. You can fix the last page (amend), or you can lay all the pages out on a table, cross some out, merge two, rewrite a heading and swap the order (interactive rebase). The printed copy comes later.

**Amend.** `git commit --amend` replaces the **last commit** with a new one. Stage what you forgot, then:

```bash
git commit --amend --no-edit
```

`--no-edit` keeps the message. Leave it off and Git opens the editor so you can reword; or pass the new message with `-m "..."`. To change who the commit is credited to, add `--author="Name <email>"`.

Amend does not edit the old commit. It makes a **new commit with a new ID** and moves the branch to it. That matters once the old one is pushed (Lesson 9.7).

**Interactive rebase.** `git rebase -i <base>` takes every commit after `<base>` and lists them in your editor, **oldest first** (the opposite of `git log`). For example, `git rebase -i main` lists the commits of your branch that `main` does not have. Each line starts with an action:

```
pick 4b82dd3 # Add tea to the menu
pick b768ad7 # stuff
pick 3d15785 # wip
```

You change the word at the start of a line, delete lines or move lines, then save and close. Git replays the commits in the order, and with the actions, that you wrote:

- **`pick`**: keep the commit as it is.
- **`reword`**: keep the changes, but stop and let you write a new message.
- **`edit`**: stop after this commit so you can change files or amend it, then `git rebase --continue`.
- **`squash`**: melt this commit into the one above it, and let you write one combined message.
- **`fixup`**: the same, but keep the message of the commit above and throw this one away (the `fixup!` commits of Lesson 7.6 use it).
- **`drop`**: remove the commit. Deleting the line does the same.
- **Reorder**: move a line up or down. If both commits touch the same lines you will get a conflict, solved as in Lesson [4.4](../m04-merge-strategies-and-conflicts/4-4-handling-conflicts.md) with `git rebase --continue`.

**Without an editor.** The normal way is to open the file by hand. To make this lesson exact, you will edit the list with a small command instead. Git asks an "editor" to open the list; you can name a program that edits it for you. `GIT_SEQUENCE_EDITOR` is the editor for the list, and `GIT_EDITOR` is the editor for messages. In a Bash shell:

```bash
GIT_SEQUENCE_EDITOR="sed -i.bak '3s/^pick/fixup/'" git rebase -i main
```

This means: on line 3 of the list, change `pick` to `fixup`. (`sed` is a text-editing tool; `-i.bak` edits the file in place and keeps a `.bak` copy.) On a team, you just type `git rebase -i main` and change the word yourself.

**`--exec`.** `git rebase -x "<command>" main` runs a command after each replayed commit, for example the tests, so you can see which commit breaks them. It stops there if the command fails.

**Getting out.** At any stop, `git rebase --abort` puts the branch back exactly as it was before the rebase. Nothing is lost.

**The rule.** Rebase rewrites commits (new IDs). It is for commits that are only yours. For commits that others have, see Lesson 9.7.

## 2 · Why it matters

- **You can send reviewers a clean story.** The "wip" and "stuff" commits never reach `main` (Lesson 7.6).
- **Small fixes are easy.** A forgotten file or a typo in a message is one amend.
- **You can undo a bad rebase.** Abort in the middle, or return to the old tip afterwards with the reflog (Lesson [13.1](../m13-advanced-git/13-1-reflog-getting-work-back.md)).

## 3 · Try it

Thirty minutes. The practice branch has six untidy commits. Run these in a Bash shell (on Windows, use Git Bash), because the sed commands need it.

1. Build the practice repository and look at the commits:

```bash
bash ~/git-github-course/practice/m09-tidy.sh rebase-lab
cd ~/git-practice/rebase-lab
git log --oneline main..HEAD
```

2. Look at the list that `git rebase -i` would show you. `head -n 6` only prints it and changes nothing:

```bash
GIT_SEQUENCE_EDITOR="head -n 6" git rebase -i main
```

3. Amend the last commit twice: add to its file, then change its author:

```bash
echo "Parking: lot B, 8:00 to 18:00" > parking.md
git add parking.md
git commit --amend --no-edit
git commit --amend --no-edit --author="Sam Example <sam@example.com>"
git log -1 --format="%an <%ae>"
```

4. Tidy the branch. Fold "wip" into "stuff" (line 3), drop the debug commit (line 4), and swap the last two (lines 5 and 6):

```bash
GIT_SEQUENCE_EDITOR="sed -i.bak -e '3s/^pick/fixup/' -e '4s/^pick/drop/' -e '5{h;d;}' -e '6{G;}'" git rebase -i main
git log --oneline main..HEAD
```

5. Reword "stuff" (line 2 now). The message editor is set to a command that writes the new subject:

```bash
GIT_SEQUENCE_EDITOR="sed -i.bak '2s/^pick/reword/'" GIT_EDITOR="sed -i.bak '1s/.*/Add cake and juice to the menu/'" git rebase -i main
git log --oneline main..HEAD
```

6. Run a command after every commit:

```bash
git rebase -x "git log -1 --oneline" main
```

7. Stop in the middle and call it off:

```bash
GIT_SEQUENCE_EDITOR="sed -i.bak '1s/^pick/edit/'" git rebase -i main
git status
git rebase --abort
git status
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 9.6`. It looks at `~/git-practice/rebase-lab`: the four commits after `main` read, newest first, `Add opening hours`, `Add parking info`, `Add cake and juice to the menu`, `Add tea to the menu`; the debug commit is gone; the amend and the author change are in; and no rebase is left unfinished.

**What you should see:** (1) Six commits, newest first: `Add parking info`, `Add opening hours`, `Add debug notes`, `wip`, `stuff`, `Add tea to the menu` (your IDs differ). (2) Six lines, oldest first, in the form `pick 4b82dd3 # Add tea to the menu`, then `Successfully rebased and updated refs/heads/feature/menu-update.` because nothing changed. (3) `[feature/menu-update 561597c] Add parking info` twice, the second time with an extra `Author: Sam Example <sam@example.com>` line, and then `Sam Example <sam@example.com>`. (4) `Successfully rebased ...`, then four commits: `Add opening hours`, `Add parking info`, `stuff`, `Add tea to the menu`. (5) `[detached HEAD ...] Add cake and juice to the menu` (Git is in the middle of the rebase, so it says detached HEAD; this is normal) and four commits with the new subject third. (6) For each commit the line `Executing: git log -1 --oneline` and then the commit. The IDs are new again: each rebase gave every later commit a new ID. (7) `Stopped at ... # Add tea to the menu` and `You can amend the commit now`; the first `git status` says `interactive rebase in progress`; after `--abort` it says `On branch feature/menu-update` and `nothing to commit, working tree clean`.

## 4 · In your repo

Read first. Do not rewrite anything that has been pushed.

```bash
git log --oneline origin/main..HEAD
git status -sb
```

- Which of your local commits are not pushed yet? Only these are yours to amend or rebase freely.
- If the last commit has a typo in its message and is not pushed, `git commit --amend` is the cleanest fix.
- Look at a branch full of "wip" commits. Which of Lessons 7.6 and 9.6 would you use to tidy it?

Questions to bring to the team:

- Do we tidy branches before opening a pull request, or do we squash on merge and leave branches messy?
- Which editor should we agree on for `git rebase -i`, so that nobody gets stuck?

## 5 · Check yourself

1. What does `git commit --amend --no-edit` do? **It replaces the last commit with a new one that includes what you staged, keeping the message.**
2. In which order does `git rebase -i` list commits? **Oldest first, the opposite of `git log`.**
3. What is the difference between `squash` and `fixup`? **Both melt a commit into the one above it; `squash` lets you write a combined message, `fixup` keeps the upper message and discards the lower one.**
4. How do you leave an interactive rebase and go back to the start? **`git rebase --abort`.**
5. What are `GIT_SEQUENCE_EDITOR` and `GIT_EDITOR`? **Programs Git runs to edit the to-do list and the commit messages; naming a command in them lets you do an edit without opening an editor.**

## 6 · Playbook note

In section 9 of your team Git playbook, write one line: which of our commits may be amended or rebased (for example "only commits not pushed yet"), and what must we do first? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-commit` (the `--amend` option) and `git-rebase` (the "Interactive mode" section) manual pages.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 7, "Git Tools", "Rewriting History".
- roadmap.sh, "Git and GitHub": topic names "Amend" and "Interactive rebase" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of editing a manuscript before it goes to the printer. You can fix the last page. That's amend. Or you can lay all the pages on a table, cross some out, merge two, rewrite a heading and swap the order. That's interactive rebase.

Amend first. Git commit, dash dash amend, replaces the last commit. Stage what you forgot, and add dash dash no edit to keep the message. Leave it off to reword. Add dash dash author to change the credit.

But amend doesn't edit the old commit. It makes a new commit with a new ID, and moves the branch. That matters once the old one is pushed.

[ pause ]

Now interactive rebase. Git rebase dash i, and a base. Git lists every commit after the base in your editor, oldest first. Each line starts with an action.

Pick keeps the commit. Reword keeps the changes but lets you write a new message. Edit stops so you can change files. Squash melts a commit into the one above, and lets you write one combined message. Fixup does the same, but keeps the upper message. Drop removes the commit. And moving a line reorders.

You save and close. Git replays the commits the way you wrote them.

[ pause ]

In the lesson, we do the editing with a small command instead of an editor, so you can follow exactly. GIT SEQUENCE EDITOR is the editor for the list. GIT EDITOR is the editor for the messages. On your team, you'll simply open the list and change the words by hand.

Two more tools. Dash x, or exec, runs a command after each commit, like your tests, and stops where they fail. And git rebase dash dash abort puts everything back exactly as it was. Nothing is lost.

One rule. Rebase rewrites commits. It's for commits that are only yours.

Try it now. Amend, drop, fold, reorder and reword, and then abort one on purpose.

And remember the order of events. Commit as messily as you like while you work. Tidy once, before the branch is pushed for review. After that, treat the commits as shared.

</details>
