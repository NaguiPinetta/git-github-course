# Merge strategy decision

**The question it answers:** how does our team bring work together, and what do we do when two changes collide? Module 4 builds it. It lands in two places: the repository's merge settings on GitHub (**Settings**, then **General**, then the **Pull Requests** area, where the allowed merge methods are chosen) and section 4 of your team Git playbook ([team-playbook.md](team-playbook.md)). It is a decision sheet; the only change in your repository is the settings page, and changing that is for the repository's owner or an administrator after the team has agreed. Lessons: [4.1](../modules/m04-merge-strategies-and-conflicts/4-1-fast-forward-and-non-fast-forward-merges.md) to [4.6](../modules/m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md).

Fill the table together, one row at a time. Mark every answer **decided**, **guess (?)** or **open**. Put a name next to every open item. Short answers are better than long ones.

## The sheet

| # | Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | Which merge methods does the repository allow on GitHub: merge commit, squash and merge, rebase and merge? Which one is the normal one? | | | |
| 2 | If more than one method is allowed, when do we use each? (For example "squash for small fixes, merge commit for big features".) | | | |
| 3 | What is the default for `git pull` on every laptop: `pull.rebase true`, `pull.ff only`, or merge? Who tells newcomers? | | | |
| 4 | Do we want a linear history (a straight line) on the main line? If yes, how do we keep it? | | | |
| 5 | Who may rebase what? (For example: your own unpushed branch yes; `main` or a branch others use, never.) | | | |
| 6 | What do we do with a branch after its pull request is squashed? (Git shows it as "not merged"; who may delete it, and what do they check?) | | | |
| 7 | When is cherry-pick allowed, and do we always use `-x`? Where must a fix land first? | | | |
| 8 | Conflict runbook, step 1: who resolves a conflict (the person merging, or the author of the other change)? | | | |
| 9 | Conflict runbook, step 2: how do we check nothing is left (no `<<<<<<<` lines, the build and tests pass) before the commit or `rebase --continue`? | | | |
| 10 | Conflict runbook, step 3: when do we abort (`git merge --abort`, `git rebase --abort`) and ask, and whom do we call? | | | |
| 11 | Do we set `merge.conflictStyle zdiff3` for everyone, or leave it to each person? | | | |

Hints for the harder rows:

- **Row 1.** Fewer allowed methods means fewer decisions. A repository that allows only squash needs no daily choice. If the repository allows all three today, ask why before you narrow it.
- **Row 3.** `git config --global pull.rebase true` is a personal setting on each laptop; the sheet is how the team makes sure it is the same. Run `git config --get pull.rebase` on a few machines.
- **Row 5.** The golden rule: do not rebase commits that other people already have. Rewriting shared history needs force and is Lesson [9.7](../modules/m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md).
- **Row 7.** Cherry-pick is for a fix that must reach a release branch without the rest of `main`. Many cherry-picks are a sign the branch layout is wrong.
- **Rows 8 to 10.** A runbook is for someone who is nervous. Keep each step to one sentence and put a real name next to it.

## Worked example (a fictional team, for illustration only)

The Riverside Team keeps a small website. This is how they might have filled the sheet. It is an example, not a recommendation, and none of it describes your repository.

| # | Question | Their answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | Allowed methods; the normal one | Squash and merge and merge commit are allowed; squash is normal. Rebase and merge is off. | decided | Sam (lead) |
| 2 | When to use each | Squash for everything. A merge commit only for the release branch coming back to `main`. | guess (?) | Sam |
| 3 | Default for `git pull` | `pull.rebase true` on every laptop; Ali shows it on the first day. | decided | Ali |
| 4 | Linear history on `main`? | Yes, in practice: one commit per pull request. | decided | Sam |
| 5 | Who may rebase what | Your own branch until a review has started; nobody rebases `main` or someone else's branch. | decided | Sam |
| 6 | Branch after a squash | The author deletes it the day the pull request is merged; they check the pull request is merged first, then use `git branch -D`. | decided | Priya |
| 7 | Cherry-pick | Only to put a fix from `main` on `release-*`, always with `-x`; the fix lands on `main` first. | guess (?) | Priya |
| 8 | Who resolves | The person who merges or rebases; they ask the other author if the right answer is not clear. | decided | Sam |
| 9 | Check before finishing | `git grep -n -E '^(<<<<<<<|>>>>>>>)'` prints nothing, and the tests pass. | decided | Ali |
| 10 | When to abort and call | After 15 minutes without a clear answer: abort, then ask Priya or Ali. | open | Sam |
| 11 | `zdiff3` | Recommended, not required. | guess (?) | Ali |

## The merge settings on GitHub

When rows 1 and 2 are decided, a repository owner or administrator opens the repository's **Settings**, then **General**, and in the **Pull Requests** area allows exactly the methods of row 1 (at least one must stay on). Take a screenshot or write the choice in section 4 of the playbook, so the next person can compare. As of December 2026, settings pages change their layout from time to time: look for the area by name, not by position.

## Done when

- [ ] The sheet names the merge methods the repository allows, and the settings page in GitHub shows the same methods.
- [ ] The default for `git pull` (`pull.rebase` or `pull.ff`) is written down, and at least two team members have checked their own machine against it.
- [ ] The sheet says who may rebase which branches, and who may not.
- [ ] The sheet says when cherry-pick is allowed and whether `-x` is required.
- [ ] The conflict runbook has the steps and a name to ask, and every answer is marked decided, guess (?) or open with a name next to every open item.
