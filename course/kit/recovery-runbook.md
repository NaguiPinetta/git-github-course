# Recovery runbook

**The question it answers:** something is lost or broken in Git. What do I do in the first ten minutes, and whom do I call? Module 13 builds it. It lands in two places in your work repository: the commented [`files/.gitattributes`](files/.gitattributes) file, copied to the top folder as `.gitattributes` once the team agrees (Lesson [13.4](../modules/m13-advanced-git/13-4-git-attributes.md)), and the fill-in table below, which is section 13 of your team Git playbook ([team-playbook.md](team-playbook.md)). Lessons: [13.1](../modules/m13-advanced-git/13-1-reflog-getting-work-back.md) to [13.5](../modules/m13-advanced-git/13-5-git-lfs.md). Print the first table and keep it near your keyboard.

**First, three rules for any "I lost X" moment.**

1. **Stop and do not run cleanup.** No `git gc`, no `git reflog expire`, no `git clean`, no second `git reset --hard` "to see". Each can remove the net you need.
2. **Look before you move.** `git status` and `git reflog -15` change nothing and tell you most of the story.
3. **Rescue with a new branch name.** `git branch rescue <ID>` costs nothing and keeps the commit alive while you decide what to do.

## "I lost ..." table

| # | I lost ... | First command (read-only) | Then | Who else may have it |
|---|---|---|---|---|
| 1 | Commits after `git reset --hard` | `git reflog -15` | `git branch rescue 'HEAD@{1}'` (or the ID of the line before the reset), look, then `git reset --hard rescue` | Nobody, unless the commits were pushed |
| 2 | A branch I deleted | Read the `Deleted branch ... (was <ID>)` line, or `git reflog` | `git branch <name> <ID>` | The host, if the branch was ever pushed (`git ls-remote --heads origin`) |
| 3 | Work after a bad rebase, merge or pull | `git reflog -10` | `git reset --hard ORIG_HEAD` right away, or the older reflog line | Nobody for unpushed work |
| 4 | A stash I dropped | `git stash drop` printed an ID; otherwise `git fsck --unreachable --no-reflogs` | `git show <ID>`, then `git stash apply <ID>` | Nobody |
| 5 | Uncommitted edits, thrown away by `git restore` or `reset --hard` | Nothing in Git can bring them back. Check the editor's local history, a backup, the operating system's file history | Redo the work; write down what hurt | Your editor, your backup |
| 6 | A commit that is not on any branch (detached `HEAD`) | `git reflog` | `git switch -c <name> <ID>` (Lesson [9.2](../modules/m09-history-undo-and-rewriting/9-2-head-and-detached-head.md)) | Nobody |
| 7 | The place where something broke ("it worked last week") | `git log --oneline` and find a good tag or commit | `git bisect start`, `bad`, `good <tag>`, then `git bisect run <test command>`, then `git bisect reset` (Lesson [13.2](../modules/m13-advanced-git/13-2-bisect-finding-the-commit-that-broke-it.md)) | Everyone: it is in the shared history |
| 8 | My place in a feature when a hotfix lands | `git status`, `git worktree list` | `git worktree add ../<repo>-hotfix -b hotfix/<topic> main`; when done `git worktree remove ../<repo>-hotfix` (Lesson [13.3](../modules/m13-advanced-git/13-3-worktree-two-branches-at-once.md)) | Nobody: nothing is lost |
| 9 | A shared branch someone force-pushed over | **Do not fetch or pull yet** on a computer that still has the old branch: `git log --oneline origin/<branch>` shows the old tip, and so does a local copy of the branch | `git branch rescue <ID>` there, tell the owner, push only after the team agrees (Lesson [9.7](../modules/m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md)) | Every teammate's clone that has not fetched since; maybe the host's activity page |
| 10 | A mess of line endings ("every line changed") | `git ls-files --eol` and `git check-attr -a <file>` | Add `.gitattributes`, `git add --renormalize .`, commit on its own | Nobody: it is a rule change |

Where a row says "nobody", the reflog on your own computer is the only copy: act the same day.

## Steps for the four common cases

**A. Hard reset, deleted branch or bad rebase (rows 1 to 3).**

1. `git status`: is anything uncommitted? Commit or stash it so it cannot be hit by the next step.
2. `git reflog -15`: find the last line where the work still existed (the commit ID at its left).
3. `git branch rescue <ID>`, then `git log --oneline rescue -5` and `git diff <branch> rescue --stat` to see you have the right one.
4. Put it where it belongs: `git reset --hard rescue` on the branch (only when the branch is yours and unpushed), or `git branch <name> rescue` for a deleted branch.
5. Tell the team if the damage touched a shared branch.

**B. Dropped stash (row 4).** Use the ID printed by `git stash drop`. If it scrolled away, run `git fsck --unreachable --no-reflogs | grep commit`, look at each ID with `git show --stat <ID>` (a stash commit says `WIP on <branch>` or `On <branch>`), then `git stash apply <ID>`.

**C. "It worked last week" (row 7).** Pick the newest good tag. Write the test as one command that exits `0` when fine, non-zero when broken and `125` when it cannot tell. Run `git bisect start <bad> <good>`, then `git bisect run <command>`. Note the first bad commit, then **always** `git bisect reset`. Revert the culprit with `git revert` (Lesson [9.4](../modules/m09-history-undo-and-rewriting/9-4-undoing-with-git-revert.md)) rather than rewriting shared history.

**D. A teammate force-pushed over a shared branch (row 9).** Do not push anything. Ask who still has the old tip: a clone that has not fetched since still shows it as `origin/<branch>`, and a colleague's local branch has it too. Make a branch from the old tip there, share it, and agree who restores the branch. GitHub's branch protection should have refused the force push in the first place (Lesson [8.1](../modules/m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)).

## Who to call

| Situation | Call | Why |
|---|---|---|
| Lost work on your own unpushed branch | Nobody yet: use the table, within the same day | The reflog is yours and expires |
| Shared branch damaged (`main`, a release branch) | The repository owner and the team channel, before any push | Only a team decision should move a shared branch |
| A secret was committed | Whoever can rotate it, first (Lesson [9.7](../modules/m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md)) | Rotate before you rewrite: assume it is public |
| The repository on GitHub is gone or locked | Your GitHub organization owner | Settings and restore options belong to the owners |
| Git LFS files missing or over quota | The person who owns the LFS budget (Lesson [13.5](../modules/m13-advanced-git/13-5-git-lfs.md)) | Quota and billing are an owner decision |

## Fill-in table for playbook section 13

Fill it together, one row at a time. Mark every answer **decided**, **guess (?)** or **open**. Put a name next to every open item.

| # | Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | How long does lost work stay recoverable on one computer, and whom does a person ask first when something is lost? (Lesson 13.1) | | | |
| 2 | Which command or script tells "good" from "bad" in our main repository, so that `git bisect run` can use it? (Lesson 13.2) | | | |
| 3 | Do we use worktrees for hotfixes and for parallel tools or agents, where do the folders live, and who removes them? (Lesson 13.3) | | | |
| 4 | Which line-ending rule does our repository use, and which files are forced to LF or CRLF, marked binary, generated or export-ignore? (Lesson 13.4) | | | |
| 5 | Which kinds of large file go to Git LFS, which stay out of Git, and who owns the LFS storage budget on GitHub? (Lesson 13.5) | | | |
| 6 | Who is called when a shared branch is damaged, and who may restore it? (this page) | | | |

Hints:

- **Row 1.** A day or two is safe to promise for work that was never pushed; do not promise more without reading your Git settings (`gc.reflogExpire`).
- **Row 2.** If there is none, writing one is the best thing this module can give you.
- **Row 4.** Paste the agreed `.gitattributes` into a pull request of its own, and run `git add --renormalize .` in that same pull request.
- **Row 5.** If nobody has decided, the default is "do not commit large binaries; ask first".

## Done when

- [ ] The "I lost ..." table is on the team's wiki, in the playbook or printed, and at least two people have read it.
- [ ] Someone other than the author has practised rows 1 and 2 in a practice repository (Lesson 13.1).
- [ ] A `.gitattributes` is committed in the repository (or the gap has a name next to it), and `git ls-files --eol` shows no text file stored with CRLF that should not be.
- [ ] The test command for `git bisect run` is written down for the main repository.
- [ ] Section 13 of the playbook has an answer for every row, marked decided, guess (?) or open, with a name next to every open item.
