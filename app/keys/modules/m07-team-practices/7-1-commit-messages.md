# Key points · 7.1 Commit messages

## What this lesson covers
at: the team's written rule for commit messages
A **written rule** for commit messages: subject, body, Conventional Commits, breaking changes, trailers, and fixing the last message with `--amend` while it is unpushed.

## Subjects are scanned
at: Think of the subject lines in a newspaper's table of contents.
Most people see only the **subject** in a one-line log. If every title says "Update", the log is useless.

## A rule everyone follows
at: A team turns that habit into
A team turns the subject-and-body habit into **a written rule**, so every message looks like it came from the same hand.

## Imperative subject
at: Subject in the imperative.
Write the subject as an order: "Add parking info". Test: it completes "If applied, this commit will ...".

## Length and body
at: About 50 characters, no full stop.
**About 50 characters**, 72 at most, no full stop. Then a blank line and a **body** that says *why*; the diff shows *what*.

## Conventional Commits
at: is a popular shape for the subject.
`type(scope): description`. Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`. Tools can build changelogs from it. Plain imperative subjects are also fine if written down.

## Breaking changes
at: If the change will break people who use your project
Mark a breaking change twice: `!` before the colon, and a `BREAKING CHANGE:` footer that says what breaks.

## Trailers
at: A trailer is a
A **trailer** is a `Key: value` line at the end. `Co-authored-by` credits a second person. `Signed-off-by` (added by `git commit -s`) says you may submit the change.

## Amend only unpushed
at: replaces the most recent commit with a new one
`git commit --amend` replaces the latest commit, so you can reword it. Use it **only while unpushed**; after a push others may build on it.

## Why it matters
at: A good subject answers "what is this?" without opening the commit.
Good subjects answer "what is this?" at a glance. The body keeps the reason. A shared shape lets tools, and later a `commit-msg` hook, work. Trailers give credit.

## In your repo
at: Read your team's real habits first.
Read `git log --oneline -20` and a few full messages. Count the subjects that say only "fix" or "wip". Agree on a rule, the trailers and when amend is fine.
