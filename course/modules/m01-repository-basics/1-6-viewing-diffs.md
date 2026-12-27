# Lesson 1.6 · Viewing diffs

**Covers:** comparing versions with `git diff`: working directory against the staging area, staging area against the last commit (`--staged`), one commit against another, and one branch against another; `--stat` and `--word-diff`; how to read a diff (hunks, `+` lines and `-` lines). **Does not cover:** what a branch is and how to create one (Module 2), resolving a conflict between two changes (Lesson [4.4](../m04-merge-strategies-and-conflicts/4-4-handling-conflicts.md)), or the many other `git diff` options (see the `git diff` manual page). For the three places a change lives, see Lesson [1.2](1-2-working-directory-staging-area-and-commits.md); for the list of commits, Lesson [1.5](1-5-viewing-history.md).

## 1 · The idea

Think of the "track changes" view in a document. You do not reread the whole page to see what a colleague did; the editor marks what was removed and what was added. A **diff** is the same for any two versions of your files: a list of exactly what is different between them.

`git diff` always compares two things. Which two depends on how you ask. Lesson 1.2 gave you three places a change can live: the working directory, the staging area and the commits. The first three forms compare neighbours:

- **`git diff`** compares the working directory with the staging area. It shows changes you have made but **not yet staged**. If everything is staged, it prints nothing.
- **`git diff --staged`** compares the staging area with the last commit. It shows what the **next commit will contain**. (`--cached` is an older name for the same option.)
- **`git diff HEAD`** compares the working directory with the last commit: staged and unstaged changes together.

Two more forms compare history:

- **`git diff <commit> <commit>`** shows what changed between two commits, from the first to the second. You can use IDs from `git log --oneline`, or `HEAD~1` style names.
- **`git diff main..other-branch`** shows how the tip of one branch differs from the tip of another. (A **branch** is a movable name for a line of commits; Module 2 explains them. For now it is just a second thing to compare against.) The dots are optional here: `git diff main other-branch` means the same. The result is "what you would have to change to turn the first into the second". A change that exists only on the first side appears reversed.

**Reading a diff.** For each changed file, Git prints:

```
diff --git a/menu.md b/menu.md
index eb19880..21a266a 100644
--- a/menu.md
+++ b/menu.md
@@ -1,5 +1,5 @@
 # Cafe menu
-- Soup 4.50
+- Soup 4.80
 - Salad 5.00
```

- `a/menu.md` is the old version, `b/menu.md` the new one. The `index` line holds internal IDs that you can ignore.
- A line starting `@@` begins a **hunk**, a block of changed lines with a few unchanged lines around it. `-1,5 +1,5` means: in the old file the block starts at line 1 and is five lines long; in the new file it starts at line 1 and is five lines long. Git often adds the text of a nearby line after the second `@@`.
- A line starting with a **minus** (`-`) was in the old version and is gone. A line starting with a **plus** (`+`) is new. A line starting with a space is unchanged context. A **changed** line appears as a minus line followed by a plus line.
- A **new file** shows only plus lines (and `new file mode`); a deleted file shows only minus lines. Most terminals colour minus red and plus green.

**Options.**

- `--stat` prints a summary only: each file with the number of lines changed, and a total. A fast way to see how big a change is.
- `--word-diff` marks changes inside a line, `[-old-]{+new+}`, instead of showing the whole line twice. It is good for prose and for long lines where one word changed.

Two cautions. `git diff` shows only **tracked** files: a brand-new, untracked file does not appear until you stage it. And, like `git log`, a long diff opens in the pager: press `q` to leave.

## 2 · Why it matters

- **You review your own work before committing.** Reading `git diff --staged` is the last chance to catch a debug line, a typo or a secret.
- **You can answer "what exactly changed?"** Between two releases, two commits or two branches, the diff is the evidence.
- **It is the base of every code review.** A pull request (Module 6) is a diff that people read and discuss.
- **You learn which command answers which question.** Staged or not, to the last commit or between commits: picking the right form is half the skill.

## 3 · Try it

Twenty minutes. First build the practice repository, which has three commits on `main` and a second branch called `new-menu` with two more commits (Lesson 0.4 put the course in `~/git-github-course`):

```bash
bash ~/git-github-course/practice/m01-diffs.sh
cd ~/git-practice/diffs
```

1. Make a change and read the diff:

```bash
echo "- Cake 3.50" >> menu.md
git diff
git diff --stat
```

2. Stage it, then see where the change shows up:

```bash
git add menu.md
git diff
git diff --staged
```

3. Make a second change on top, and compare the three forms:

```bash
echo "- Pie 4.00" >> menu.md
git diff
git diff HEAD
git diff HEAD --stat
```

4. Compare commits. Look at the list first, then compare:

```bash
git log --oneline
git diff HEAD~1 HEAD
git diff HEAD~2 HEAD --stat
```

5. Now compare using two IDs from your own `git log --oneline` output: the oldest ("Add the cafe menu") and the newest (replace `a1b2c3d` and `d4e5f6a` with your IDs):

```bash
git diff a1b2c3d d4e5f6a --stat
```

6. Compare the two branches:

```bash
git diff main..new-menu
git diff main..new-menu --stat
git diff --word-diff main..new-menu
```

7. Commit everything and check that the diff is now empty:

```bash
git commit -a -m "Add cake and pie"
git diff
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 1.6`. It looks at `~/git-practice/diffs` and says which steps are done.

**What you should see:** The IDs after `index` and in `git log` will differ on your computer. (1) A diff for `menu.md` with the hunk header `@@ -4,3 +4,4 @@`, three unchanged lines and one `+- Cake 3.50` line (the first `+` is the diff's mark, the dash is part of the line). Then `menu.md | 1 +` and `1 file changed, 1 insertion(+)`. (2) After `git add`, plain `git diff` prints nothing, and `git diff --staged` prints the same diff as before. (3) Plain `git diff` shows only the new `+- Pie 4.00` line: that is the unstaged part. `git diff HEAD` shows both `+- Cake 3.50` and `+- Pie 4.00` (the hunk header is `@@ -4,3 +4,5 @@`), and `--stat` shows `2 insertions(+)`. (4) `git log --oneline` lists the three commits `Add a README`, `Add tea to the menu` and `Add the cafe menu`. `git diff HEAD~1 HEAD` shows `README.md` as a new file with one `+` line, and the last command shows `README.md | 1 +` and `menu.md | 1 +` with `2 files changed, 2 insertions(+)`. (5) The same kind of summary for the two IDs you gave. (6) `drinks.md` as a new file with four plus lines; `menu.md` with `-- Soup 4.50` and `+- Soup 4.80` (a minus line followed by a plus line) in a hunk headed `@@ -1,5 +1,5 @@`. With `--stat`: `drinks.md | 4 ++++`, `menu.md | 2 +-` and `2 files changed, 5 insertions(+), 1 deletion(-)`. With `--word-diff`, the soup line reads `- Soup [-4.50-]{+4.80+}`, and the new file's lines are wrapped in `{+` and `+}`. Your uncommitted cake and pie do not appear: only commits are compared. (7) A commit line and then no output from `git diff`.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read; they change nothing.

```bash
git diff --stat
git diff --staged --stat
git diff HEAD~3 HEAD --stat
```

- Do you have changes that you did not expect? Read `git diff` in full before your next commit.
- If you have nothing in progress, the first two print nothing; the third shows the size of your last three commits together.
- To compare with another branch, first look at the names with `git branch`, then try `git diff main..<other-branch> --stat`. Do not switch or change branches yet; that is Module 2.

Questions to bring to the team:

- Do we expect people to read `git diff --staged` before every commit?
- Is there a size at which we say "too big to review" (for example, a number of files or lines)?

## 5 · Check yourself

1. Which command shows what the next commit will contain? **`git diff --staged`.**
2. What does plain `git diff` compare? **The working directory with the staging area: changes made but not yet staged.**
3. In a diff, what do a leading `-` and a leading `+` mean? **`-` is a line that was removed from the old version; `+` is a line added in the new version.**
4. What is a hunk? **One block of changed lines with some unchanged context around it, introduced by an `@@` line.**
5. Why does a new file not show up in `git diff`? **It is untracked, and `git diff` only compares tracked files until you stage it.**

## 6 · Playbook note

In section 1 of your team Git playbook, write one line: do we expect a diff check (`git diff --staged`) before every commit, and what size of change is too large to review? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-diff` manual page, including the "Comparing branches" examples and the `--word-diff` option.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, "Viewing Your Staged and Unstaged Changes".
- roadmap.sh, "Git and GitHub": topic names "git diff" and "Viewing diffs" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of track changes in a document. You don't reread the whole page to see what a colleague did. The editor marks what was removed and what was added. A diff is that, for any two versions of your files.

Git diff always compares two things, and which two depends on how you ask.

Plain git diff compares your desk with the box. It shows changes you've made but not staged. Everything staged? It prints nothing.

Git diff dash dash staged compares the box with the last commit. It shows what your next commit will contain. That's the one to read before you commit.

Git diff HEAD compares your desk with the last commit. Staged and unstaged together.

[ pause ]

You can also compare history. Git diff, a commit, and another commit, shows what changed from one to the other. And git diff main dot dot other-branch shows how the tips of two branches differ. Branches come in Module 2. For now, think of it as a second thing to compare against.

[ pause ]

Now reading a diff. Each file starts with its name, a for the old version, b for the new. Then a line with at signs: a hunk. A hunk is a block of changed lines, with a few unchanged lines around it. The numbers tell you where it sits in the old and the new file.

Inside a hunk, a line starting with minus was in the old version and is gone. A line starting with plus is new. A line starting with a space is unchanged context. A changed line shows up as a minus line, then a plus line.

Two helpful options. Dash dash stat gives only a summary: files, and how many lines. Dash dash word dash diff marks the exact words that changed inside a line.

One caution. Git diff only shows tracked files. A brand-new file doesn't appear until you stage it. And like git log, a long diff opens in the pager, so press Q to leave.

A good habit follows from all this. Before every commit, run git diff dash dash staged and read it once, as if you were the reviewer. It's the cheapest review you'll ever get.

[ pause ]

Run the practice script, make a change, and read it in three ways: unstaged, staged, and against the last commit. Then compare two branches.

</details>
