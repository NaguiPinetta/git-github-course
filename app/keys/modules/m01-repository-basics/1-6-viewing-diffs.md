# Key points · 1.6 Viewing diffs

## What this lesson covers
at: comparing versions with `git diff`
`git diff` compares two versions: working directory vs staging area, staging area vs last commit, commit vs commit, branch vs branch. Learn `--stat`, `--word-diff` and how to read a diff.

## Track changes
at: You do not reread the whole page to see what a colleague did
A **diff** lists exactly what is different between two versions of your files, like track changes in a document.

## Plain git diff
at: compares the working directory with the staging area.
Plain `git diff` shows changes **not yet staged**. If everything is staged, it prints nothing.

## git diff --staged
at: compares the staging area with the last commit.
`git diff --staged` shows what the **next commit will contain**. Read it before you commit. `--cached` is the same.

## git diff HEAD
at: compares the working directory with the last commit
`git diff HEAD` shows staged and unstaged changes together.

## Between commits
at: shows what changed between two commits, from the first to the second.
`git diff <commit> <commit>` goes from the first to the second. Use IDs from `git log --oneline` or names like `HEAD~1`.

## Between branches
at: shows how the tip of one branch differs from the tip of another.
`git diff main..other-branch` compares branch tips. The result is what you would change to turn the first into the second, so a change only on the first side appears **reversed**.

## The diff header
at: is the old version, `b/menu.md` the new one.
`a/` is the old version, `b/` the new. The `index` line holds internal IDs you can ignore.

## Hunks
at: A line starting `@@` begins a hunk
A **hunk** is a block of changed lines with some unchanged context. `-1,5 +1,5` gives start line and length in the old and new file.

## Plus and minus
at: A line starting with a minus (`-`) was in the old version
`-` was in the old version and is gone, `+` is new, a space is unchanged context. A changed line shows as a minus line then a plus line. New files show only plus lines.

## Options
at: prints a summary only: each file with the number of lines changed
`--stat` prints a summary of files and line counts. `--word-diff` marks changed words inside a line as `[-old-]{+new+}`.

## Cautions
at: Two cautions.
`git diff` shows only **tracked** files, so a new untracked file does not appear until staged. Long diffs open in the pager: press `q`.

## Why it matters
at: Reading `git diff --staged` is the last chance
Review your own work, answer "what exactly changed?", and see what every pull request is: a diff. Pick the right form for the question.

## In your repo
at: Open a terminal in your repository at work.
Run the `--stat` forms to see changes in progress and the size of recent commits. To compare with another branch, look at `git branch` first. Do not switch branches yet.
