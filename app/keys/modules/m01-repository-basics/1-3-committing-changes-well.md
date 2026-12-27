# Key points · 1.3 Committing changes well

## What this lesson covers
at: why one commit should hold one logical change
One commit, **one logical change**. Stage parts of a file with `git add -p`, write the message in the editor (subject line, then body), know the risk of `git commit -a`, and commit often.

## The lab notebook
at: Think of a lab notebook.
A good entry records **one experiment**. If a page mixes three, you cannot cross one out without losing the others.

## A logical change
at: is one thing you can describe in a single sentence
A good commit holds one logical change only. Test: if you need the word **"and"** to describe it, it is probably two commits.

## History is read often
at: Why bother? Because history is read far more often
Teammates, reviewers and your future self read history. One change per commit makes it easy to understand, review and undo.

## git add -p
at: Real work is messy: in one file you may have fixed
`git add <file>` stages the whole file. `git add -p` cuts changes into **hunks** and asks about each: `y` stage, `n` skip, `q` quit, `s` split, `?` help.

## What stays behind
at: Whatever you did not stage stays in your working directory
Unstaged hunks stay on your desk, ready for the next commit.

## The editor
at: is fine for one-liners.
Without `-m`, Git opens your editor. Save to commit. Lines starting with `#` are ignored. An **empty message cancels** the commit. In Vim: `i`, then `Esc` and `:wq`, or `:q!` to cancel.

## Subject and body
at: A subject line: one short line, around 50 characters
A **subject line** of about 50 characters says what the commit does. After a blank line, an optional **body** explains why.

## Conventions come later
at: The body is optional for small changes.
Small changes can skip the body. Full message conventions are Lesson 7.1.

## commit -a
at: The `-a` option ("all") stages every change to files Git already tracks
`git commit -a` stages every change to **tracked** files and commits. Unrelated or half-finished edits slip in, and new untracked files are skipped. Use it only when everything belongs together.

## Commit often
at: A commit on your own computer costs almost nothing
Local commits are cheap and private until shared. Small commits are safe points to return to, and messy ones can be tidied before sharing.

## Why it matters
at: The same change buried in a big mixed commit takes much longer
Focused commits are quick to review, can be **undone alone**, keep the reason in the message, and `git add -p` makes you reread your work.

## In your repo
at: Open a terminal in your repository at work.
Read your last ten subjects. Could you tell what each did? Does `--stat` show unrelated files together? Check that your editor is set and works.
