# Undo card

**The question it answers:** I made a mistake in Git. What is the safest command to take it back, and may I use it now that other people have the commit? Module 9 builds it. It lands in section 9 of your team Git playbook ([team-playbook.md](team-playbook.md)); you can also print the table and keep it next to your keyboard. It is a decision sheet: nothing changes in your repository. Lessons: [9.1](../modules/m09-history-undo-and-rewriting/9-1-linear-and-non-linear-history.md) to [9.7](../modules/m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md).

Two questions decide almost everything. **First: is the commit pushed?** (`git status` says "Your branch is ahead of ..." for commits that are not.) **Second: do you need to keep the work?** If the commit is not pushed, you may rewrite freely. If it is pushed, add a new commit (`git revert`) unless the team has agreed to rewrite.

## "I want to undo ..." table

Danger levels: **low** means you can always get back; **medium** means you can get back if you act at once (`ORIG_HEAD` or the reflog, Lesson [13.1](../modules/m13-advanced-git/13-1-reflog-getting-work-back.md)); **high** means it can destroy work, yours or someone else's.

| # | I want to ... | Safe command | Is it pushed? | Danger |
|---|---|---|---|---|
| 1 | Take a file out of the staging area | `git restore --staged <file>` | Not applicable: nothing is committed | Low |
| 2 | Throw away my edits to one file | `git restore <file>` | Not applicable. The edits are gone for good: check with `git diff` first | Medium |
| 3 | Fix the last commit (message or a forgotten file) | `git commit --amend` (add `--no-edit` to keep the message) | Not pushed: fine. Pushed: make a new commit instead, or rewrite only with the team's agreement (row 11) | Low if not pushed, high if pushed |
| 4 | Uncommit but keep my changes staged | `git reset --soft HEAD~1` | Not pushed only | Low |
| 5 | Uncommit and unstage, keep the changes in my files | `git reset HEAD~1` | Not pushed only | Low |
| 6 | Throw away the last commits and all changes | `git reset --hard <commit>` (run `git status` first) | Not pushed only | High: uncommitted edits cannot be recovered |
| 7 | Undo a commit that others already have | `git revert <commit>` | Pushed: this is the command for it | Low |
| 8 | Undo a whole merged branch | `git revert -m 1 <merge commit>` (merging it again needs the revert reverted first) | Pushed: fine | Low to medium |
| 9 | Tidy messy commits before a pull request | `git rebase -i <base>` (`--abort` to stop) | Your own branch, not yet pushed (or agreed, row 11) | Medium |
| 10 | Undo a reset, merge or rebase I just made | `git reset --hard ORIG_HEAD` | Not applicable | Medium: only right after, and only committed work |
| 11 | Replace a pushed branch with my rewritten one | `git push --force-with-lease` | Pushed: only on your own feature branch and after telling the team | High |
| 12 | Look at an old version, or keep work done on a detached HEAD | `git switch --detach <tag>`; then `git switch -c <name> <commit ID>` | Not applicable | Low |
| 13 | Get a leaked secret out | **Rotate the secret first.** Then `git filter-repo` on a fresh clone, agreed with the team | Pushed or not: assume it is public | High |

If the situation is not in the table, stop and ask: do not try commands from an answer you cannot explain.

## The team's rules on force-pushing

Write the team's version of each rule. Keep the first four as they are unless you have a reason; they are the course's defaults.

1. **Never force-push `main`** or any release branch. Protect them on GitHub so the host refuses it (Lesson [8.1](../modules/m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)).
2. **Use `--force-with-lease`**, never a plain `--force`. If your tools fetch in the background, add `--force-if-includes`.
3. **Only on your own branch**, and tell everyone who has it before you push.
4. **After a force push**, everyone with the branch runs `git fetch`, then `git reset --hard origin/<branch>` (no local commits) or `git rebase --onto origin/<branch> <old tip>` (with local commits). Nobody runs a plain `git pull`.
5. Our extra rules (for example "never after a review has started"): _write them here_.
6. Who may override these rules in an emergency, and who must be told afterwards: _write a name here_.

## Fill-in table for playbook section 9

Fill it together, one row at a time. Mark every answer **decided**, **guess (?)** or **open**. Put a name next to every open item.

| # | Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | Do we want a linear history on `main`, or do we keep merge commits? | | | |
| 2 | Which `git log` command do we use to find "who changed this and why", and what do we tell someone who is in "detached HEAD" with commits? | | | |
| 3 | When a bad change reaches `main`, do we revert it, and who may push the revert? | | | |
| 4 | May anyone run `git reset --hard`, and what must they check first? | | | |
| 5 | Which commits may be amended or rebased, and what must we do first? | | | |
| 6 | What are our force-push rules (the list above), and who owns the leaked-secret steps (rotate, rewrite, tell everyone to re-clone)? | | | |

Hints:

- **Row 1.** Compare your answer with the merge method in section 4 of the playbook. A linear history needs squash or rebase there.
- **Row 3.** A fast revert is often better than a slow fix. Decide who may do it without a pull request in an emergency.
- **Row 5.** "Only commits that are not pushed yet" is the simplest rule that works.
- **Row 6.** A leaked secret is a security incident: the first name on this row should be the person who can rotate the secret.

## Done when

- [ ] The "I want to undo ..." table is on the team's wiki, in the playbook or printed, and at least two people have read it.
- [ ] The force-push rules are written down, and the repository's settings on GitHub match them (for example force pushes are blocked on `main`).
- [ ] Section 9 of the playbook has an answer for every row, marked decided, guess (?) or open, with a name next to every open item.
- [ ] Someone other than the author has practised rows 7 and 11 in a practice repository (Lessons 9.4 and 9.7).
- [ ] The leaked-secret steps name who rotates the secret first.
