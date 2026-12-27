# Module 9 · History, undo and rewriting

Every mistake in Git can be undone, but not every undo is safe for a team. This module shows what a history looks like, where you are in it, how to search it, and how to undo or rewrite it, from the safest tool (`git revert`) to the sharpest (a force push).

| | Page | Time |
|---|---|---|
| 9.1 | [Linear and non-linear history](9-1-linear-and-non-linear-history.md) | 20 min |
| 9.2 | [HEAD and detached HEAD](9-2-head-and-detached-head.md) | 20 min |
| 9.3 | [git log options](9-3-git-log-options.md) | 25 min |
| 9.4 | [Undoing with git revert](9-4-undoing-with-git-revert.md) | 25 min |
| 9.5 | [git reset: soft, mixed and hard](9-5-git-reset-soft-mixed-and-hard.md) | 25 min |
| 9.6 | [Amend and interactive rebase](9-6-amend-and-interactive-rebase.md) | 30 min |
| 9.7 | [Rewriting shared history and pushing with force](9-7-rewriting-shared-history-and-pushing-with-force.md) | 30 min |

**By the end of this module** you can read a branchy history and its first-parent view, say what `HEAD` is and rescue work made on a detached `HEAD`, search the log by person, date, message, content and range, undo a commit or a merge with a revert, choose between a soft, mixed and hard reset, tidy commits with amend and interactive rebase, push a rewritten branch with `--force-with-lease`, and tell teammates how to catch up.

**Adds to the work kit:** the [Undo card](../../kit/undo-card.md).

## Milestone: use it at work

- **At work you can now:** pick the right undo for a mistake in one minute, and show your team the rules for rewriting and force-pushing.
- **Tool:** [Undo card](../../kit/undo-card.md), filled in as section 9 of your team Git playbook.
- **Playbook section:** 9, which now holds the history shape the team wants, the command for "who changed this and why", who may revert, the rule for `git reset --hard`, which commits may be amended or rebased, and the force-push rules.
- **Done when:**
  - [ ] The "I want to undo ..." table is shared with the team, and two people other than you have read it.
  - [ ] The force-push rules are written down: never `main`, always `--force-with-lease`, only your own branch, tell the team first.
  - [ ] The repository's protection on GitHub for `main` matches those rules (force pushes blocked), or the gap has a name next to it.
  - [ ] Section 9 of the playbook has an answer for every row, each marked decided, guess (?) or open.
  - [ ] The leaked-secret steps name who rotates the secret first.

**Team session (optional, about an hour):** build the practice lab together (`m09-shared.sh`, Lesson 9.7) on one screen. One person rewrites the branch and force-pushes with the lease, another plays the colleague with a local commit and catches up with `git rebase --onto`. Then go through the [Undo card](../../kit/undo-card.md) row by row, settle what you can, and give a name and a date to each open item. Close by checking, together, that `main` is protected against force pushes.
