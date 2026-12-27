# Module 13 · Advanced Git

Five tools for the days when something goes wrong or gets awkward: getting lost work back, finding the commit that broke the build, working on two branches at once, telling Git how to treat different kinds of files, and keeping large files out of the way. None of them is needed every day. Each is worth knowing before the day you need it.

| | Page | Time |
|---|---|---|
| 13.1 | [reflog: getting work back](13-1-reflog-getting-work-back.md) | 25 min |
| 13.2 | [bisect: finding the commit that broke it](13-2-bisect-finding-the-commit-that-broke-it.md) | 25 min |
| 13.3 | [worktree: two branches at once](13-3-worktree-two-branches-at-once.md) | 20 min |
| 13.4 | [Git attributes](13-4-git-attributes.md) | 25 min |
| 13.5 | [Git LFS](13-5-git-lfs.md) | 25 min |

**By the end of this module** you can find lost commits in the reflog and bring back a hard-reset branch, a deleted branch, a bad rebase and a dropped stash; find the first bad commit with `git bisect`, by hand and with `git bisect run`; keep a hotfix in its own `git worktree` while a feature stays untouched; write a `.gitattributes` file for line endings, binary files, generated files and release archives, and check it with `git check-attr`; and say when Git LFS is the right answer and when not committing the file is.

**Adds to the work kit:** the [Recovery runbook](../../kit/recovery-runbook.md).

## Milestone: use it at work

- **At work you can now:** answer "I lost something in Git" with the right first command in one minute, and give the repository one agreed rule for line endings and file types.
- **Tool:** [Recovery runbook](../../kit/recovery-runbook.md), with its [`.gitattributes`](../../kit/files/.gitattributes) copied into your repo as `.gitattributes` (after the team agrees), and the runbook's table as section 13 of your team Git playbook.
- **Playbook section:** 13, which now holds how long lost work stays recoverable and whom to ask, the bisect test command, the worktree habit, the line-ending and file-type rules, and the policy for large files.
- **Done when:**
  - [ ] The runbook's "I lost ..." table is shared with the team, and two people other than you have read it.
  - [ ] Someone other than the author has recovered a deleted branch from the reflog in a practice repository (Lesson 13.1).
  - [ ] A `.gitattributes` is committed (or the gap has a name next to it), and `git ls-files --eol` shows no text file stored with CRLF that should not be.
  - [ ] The command that tells good from bad for `git bisect run` is written down for the main repository.
  - [ ] Section 13 of the playbook has an answer for every row, each marked decided, guess (?) or open.

**Team session (optional, about an hour):** one person builds the reflog lab (`m13-reflog.sh`, Lesson 13.1) on one screen and "loses" a branch, a hard reset and a stash in secret; the others get the work back using only the runbook. Then run `git ls-files --eol` in your real repository together, decide the `.gitattributes` rules, and give a name and a date to each open item.
