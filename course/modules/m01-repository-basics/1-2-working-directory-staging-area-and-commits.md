# Lesson 1.2 · Working directory, staging area and commits

**Covers:** the three places a change lives in Git (the working directory, the staging area and the commits in the repository); how a change moves between them with `git add` and `git commit`; reading `git status` in its long and short forms; taking a change back out of the staging area with `git restore --staged`. **Does not cover:** what goes into a good commit and how to word its message (Lesson [1.3](1-3-committing-changes-well.md)), files Git should ignore (Lesson [1.4](1-4-ignoring-files-with-gitignore.md)), reading the history (Lesson [1.5](1-5-viewing-history.md)), or comparing the three places line by line (Lesson [1.6](1-6-viewing-diffs.md)).

## 1 · The idea

Think of packing a parcel. Your desk is covered in things you are working on. You pick a few and put them in an open box. When the box holds exactly what belongs together, you seal it, write a label and put it on the shelf. Once it is on the shelf, it stays as it was sealed, whatever happens on your desk afterwards.

Git works the same way, with three places:

- **The working directory** is your desk: the ordinary files and folders you see and edit. Git watches them but does not save anything here on its own.
- **The staging area** (also called **the index**) is the open box: the set of changes you have picked for the next commit. Nothing in it is permanent yet; you can add more or take things out.
- **The commits** are the sealed parcels on the shelf. A **commit** is a saved snapshot of every file in the project at one moment, with a message, an author, a date and a link to the commit before it. Commits live in the hidden `.git` folder, the repository itself (Lesson [1.1](1-1-what-a-repository-is.md)).

Two commands move a change along:

- `git add <file>` copies the current state of a file from the working directory into the staging area.
- `git commit -m "message"` seals everything in the staging area into a new commit.

**Why a box in the middle?** Because a working day is messy. You may have fixed a typo, started a new section and changed a setting, all at once. The staging area lets you commit the typo fix on its own and leave the rest on your desk for later. Each commit then tells one story, which makes history easier to read and mistakes easier to undo.

**`git add` copies a moment, not a file forever.** If you stage a file and then edit it again, the staging area still holds the earlier version. `git status` shows the same file twice: once as "to be committed" (the staged version) and once as "not staged" (your newer edits). Stage it again to include the new edits.

**Reading `git status`.** This is the command to run whenever you are unsure. It names the branch and lists files in up to three groups:

- **Changes to be committed**: in the staging area, going into the next commit.
- **Changes not staged for commit**: files Git already tracks that you changed but did not stage.
- **Untracked files**: new files Git has never been asked to look after.

The short form, `git status --short`, packs this into two columns before each file name. The left column is the staging area, the right column the working directory: `M ` means modified and staged, ` M` means modified but not staged, `A ` means a new file staged, and `??` means untracked.

```
M  notes.md
?? todo.md
```

**Changing your mind.** `git restore --staged <file>` takes a file back out of the box. Your edits stay on the desk; only the staging is undone. `git status` even prints this command as a hint.

## 2 · Why it matters

- **You choose what each commit holds.** Half-finished work does not sneak into a commit just because it was in the same folder.
- **`git status` answers most "what just happened?" questions.** Reading it well saves most of the confusion beginners have with Git.
- **Small, focused commits are easier to review and to undo.** Later modules (pull requests in Module 6, revert in Module 9) depend on it.

## 3 · Try it

Fifteen minutes, in your practice folder from Lesson 0.4.

1. Make a new repository and a first file:

```bash
cd ~/git-practice
git init first-repo
cd first-repo
echo "# Team notes" > notes.md
git status
```

2. Stage the file and look again:

```bash
git add notes.md
git status
```

3. Commit it:

```bash
git commit -m "Add team notes"
```

4. Change the file, add a second file, and look:

```bash
echo "- Stand-up at 9:30" >> notes.md
echo "draft" > todo.md
git status
```

5. Stage only `notes.md`, check the short form, and commit:

```bash
git add notes.md
git status --short
git commit -m "Add stand-up time"
git status --short
```

6. Stage `todo.md`, then change your mind:

```bash
git add todo.md
git status --short
git restore --staged todo.md
git status --short
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 1.2`. It looks at `~/git-practice/first-repo` and says which steps are done.

**What you should see:** (1) "No commits yet" and `notes.md` under **Untracked files**. (2) `notes.md` moves to **Changes to be committed**, marked `new file`. (3) A line such as `[main (root-commit) 92c48f2] Add team notes` and `1 file changed, 1 insertion(+)`; your seven-character code (the start of the commit's ID) will differ. (4) `notes.md` under **Changes not staged for commit**, marked `modified`, and `todo.md` under **Untracked files**. (5) `M  notes.md` and `?? todo.md`; after the commit only `?? todo.md` is left, because `todo.md` was never staged. (6) `A  todo.md`, then `?? todo.md` again: the file is still on your desk, just out of the box.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read; they change nothing.

```bash
git status
git status --short
```

- Is the working directory clean ("nothing to commit, working tree clean")? If not, which files are modified, and which are untracked? Do you recognise all of them?
- Untracked files that are not yours to commit, such as editor settings or build output, are a sign the repository needs a better `.gitignore` (Lesson 1.4 and this module's milestone).
- Notice how you usually commit. If you often use `git commit -a` or "commit all" in an editor, you are skipping the staging area: everything tracked goes in at once.

Questions to bring to the team:

- Do we expect one change per commit, or is "everything I did today" acceptable?
- Which files keep showing up as untracked on everyone's machine?

## 5 · Check yourself

1. Name the three places a change can live in Git. **The working directory, the staging area (index), and the commits in the repository.**
2. You staged `notes.md`, then edited it again. What will the next commit contain? **The version you staged; the newer edits stay unstaged until you run `git add` again.**
3. What does `?? todo.md` mean in `git status --short`? **The file is untracked: Git has never been asked to look after it.**
4. How do you take a file out of the staging area without losing your edits? **`git restore --staged <file>`.**
5. Why have a staging area at all? **So you can choose exactly which changes go into each commit and keep commits small and focused.**

## 6 · Playbook note

In section 1 of your team Git playbook, write one line: does your team commit one focused change at a time, or larger batches? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-status`, `git-add`, `git-commit` and `git-restore` manual pages.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, "Git Basics: Recording Changes to the Repository".
- roadmap.sh, "Git and GitHub": topic names "Working directory", "Staging area" and "Committing changes" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture packing a parcel. Your desk is covered in things you're working on. You pick a few and put them in an open box. When the box holds exactly what belongs together, you seal it, label it, and put it on the shelf. Once it's on the shelf, it stays as it was sealed, whatever happens on your desk.

Git has the same three places.

The working directory is your desk. The files you see and edit.

The staging area is the open box. The changes you've picked for the next commit. Nothing in it is permanent. You can add more, or take things out.

And the commits are the sealed parcels. A commit is a snapshot of the whole project at one moment, with a message, an author and a date.

[ pause ]

Two commands move a change along. Git add copies a file from your desk into the box. Git commit seals the box into a new commit.

Why the box in the middle? Because real work is messy. You fixed a typo, started a new section and changed a setting, all at once. The staging area lets you commit the typo fix on its own, and leave the rest on your desk. Each commit tells one story.

One thing surprises people. Git add copies a moment, not a file forever. If you stage a file and then edit it again, the box still holds the earlier version. Git status will show that file twice: once staged, once not. Stage it again to include the new edits.

[ pause ]

Git status is the command to run whenever you're unsure. It lists changes to be committed, changes not staged, and untracked files: new files Git has never been asked to look after.

The short form puts two columns before each file. The left one is the box. The right one is your desk. M in the left column: modified and staged. M in the right column: modified, not staged. Two question marks: untracked.

And if you change your mind, git restore, dash dash staged, takes a file back out of the box. Your edits stay on the desk.

[ pause ]

Try it now in your practice repo. Make a file, stage it, commit it, and run git status after every step. By the end, you'll read git status like a map.

</details>
