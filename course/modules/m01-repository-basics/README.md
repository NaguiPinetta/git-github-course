# Module 1 · Repository basics

This module covers the everyday core of Git: what a repository is, how a change travels from your desk into a commit, how to make good commits, how to keep unwanted files out, and how to read what happened with `git log` and `git diff`.

| | Page | Time |
|---|---|---|
| 1.1 | [What a repository is](1-1-what-a-repository-is.md) | 15 min |
| 1.2 | [Working directory, staging area and commits](1-2-working-directory-staging-area-and-commits.md) | 20 min |
| 1.3 | [Committing changes well](1-3-committing-changes-well.md) | 20 min |
| 1.4 | [Ignoring files with .gitignore](1-4-ignoring-files-with-gitignore.md) | 20 min |
| 1.5 | [Viewing history](1-5-viewing-history.md) | 15 min |
| 1.6 | [Viewing diffs](1-6-viewing-diffs.md) | 20 min |

**By the end of this module** you can explain what a repository is and what `.git` holds, move a change through the working directory, staging area and commits, stage part of a file and write a commit with a subject and body, keep logs, build output and secrets out of the repository with a `.gitignore`, and read the history and the differences between any two versions.

**Adds to the work kit:** the [.gitignore and never-commit list](../../kit/gitignore-and-never-commit.md).

## Milestone: use it at work

- **At work you can now:** make small, readable commits, keep junk and secrets out of your repository, and explain what changed between any two points in its history.
- **Tool:** [.gitignore and never-commit list](../../kit/gitignore-and-never-commit.md), copied into your repo as `.gitignore` (the never-commit list and the "if it happens" steps go into the playbook).
- **Playbook section:** 1, which now holds where the repository starts, commit size, who owns the `.gitignore`, where secrets live, what the log should tell a reader, and the diff habit.
- **Done when:**
  - [ ] A `.gitignore` is committed at the top of the work repository, cut down to the team's stack and agreed with the team.
  - [ ] After a normal build on a clean copy, `git status --short` shows no logs, build output, dependency folders or editor files.
  - [ ] `git ls-files` shows no `.env`, key or credential files, and the team knows where real secrets live instead.
  - [ ] A lead can pick any recent commit and the author can explain it from `git show` in one sentence.
  - [ ] Playbook section 1 has an answer and a status (decided, guess (?) or open) for each row, and a named person for each open one.

**Team session (optional, about an hour):** meet with the team and share a screen. Open the [tool page](../../kit/gitignore-and-never-commit.md) and the repository's current `.gitignore` side by side. Run `git status --short --ignored` on a freshly built copy, and agree which lines to add or remove. Then read the last ten commits with `git log --oneline` together, and agree one sentence about what a good commit looks like here. Write the answers into playbook section 1.
