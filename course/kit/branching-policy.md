# Branching policy

**The question it answers:** how does our team use branches, and who is allowed to do what with them? Module 2 builds it. It lands in your team Git playbook as section 2 ([team-playbook.md](team-playbook.md)), and it is a decision sheet, not a file in your repository. Branch names are decided later, in Lesson [7.2](../modules/m07-team-practices/7-2-branch-naming.md); merge strategy in Module 4.

Fill the table together, one row at a time. Mark every answer **decided**, **guess (?)** or **open**. Put a name next to every open item. Short answers are better than long ones.

## The sheet

| # | Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | What is the main line called (for example `main`)? | | | |
| 2 | May anyone commit directly to the main line? If yes, for what? If no, how does work arrive? | | | |
| 3 | Which kinds of branches do we use? Keep only those we need (rows 4 to 7). | | | |
| 4 | Feature branch: new work. Starts from where, and ends where? | | | |
| 5 | Fix branch: a bug fix that can wait for the normal flow. Same as a feature branch, or different? | | | |
| 6 | Release branch: only if we prepare releases apart from the main line. When is one created, and when does it end? | | | |
| 7 | Hotfix branch: an urgent fix for what is live. Where does it start, and where must it land? | | | |
| 8 | How long may a branch live before we look at it again (for example days, not weeks)? | | | |
| 9 | Who deletes a branch once it is merged, and how soon? | | | |
| 10 | Who may use `git branch -D` (force delete), and what must they check first? | | | |
| 11 | What do we stash, and what do we commit to a branch? | | | |
| 12 | Branch naming: decided in Lesson [7.2](../modules/m07-team-practices/7-2-branch-naming.md). Until then, write "open" here. | open | open | |

Hints for the harder rows:

- **Row 2.** "Nobody commits to the main line directly" is a rule you can later enforce with repository protections (Module 8), but for now only write down what you want. If your answer is "anyone, for small changes", say what counts as small.
- **Row 3.** Fewer kinds is easier. A team that releases from the main line rarely needs a release branch. Do not copy a model just because it is well known. Say what the branch would be used for first.
- **Row 8.** A long-lived branch drifts away from the main line and makes the later merge harder. Write down a time that makes you look at the branch, not a deadline that forces you to delete it.
- **Row 11.** Short interruptions suit a stash. Anything you want to keep for days, share or find later belongs in a commit on a branch (Lesson [2.5](../modules/m02-branches/2-5-stash-basics.md)).

## Worked example (a fictional team, for illustration only)

The Riverside Team keeps a small website. This is how they might have filled the sheet. It is an example, not a recommendation, and none of it describes your repository.

| # | Question | Their answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | Main line name | `main` | decided | Sam (lead) |
| 2 | Direct commits to the main line? | No. Work arrives by merging a branch; the lead may commit a typo fix directly. | decided | Sam |
| 3 | Kinds of branches | Feature, fix and hotfix. No release branches: they release from `main`. | decided | Sam |
| 4 | Feature branch | Starts from `main`, ends in `main`. One branch per task. | decided | Sam |
| 5 | Fix branch | Same as a feature branch. | decided | Sam |
| 6 | Release branch | Not used. | decided | Sam |
| 7 | Hotfix branch | Starts from `main`, merged back to `main` the same day. | guess (?) | Priya |
| 8 | How long may a branch live? | About a week; after that we talk about it at stand-up. | guess (?) | Priya |
| 9 | Who deletes merged branches? | The author, the day it is merged. | decided | Sam |
| 10 | Who may use `-D`? | Only the branch's author, after checking `git log` for unmerged commits. | open | Priya |
| 11 | Stash or commit? | Stash for interruptions under a day; commit anything older to the branch. | guess (?) | Ali |
| 12 | Branch naming | Open until Lesson 7.2. | open | Ali |

## Done when

- [ ] The main line is named and everyone agrees whether direct commits to it are allowed.
- [ ] The kinds of branches the team uses are listed, each with one line on what it is for.
- [ ] There is an agreed limit for how long a branch may live, and an agreed owner for deleting merged branches.
- [ ] The sheet says what to stash and what to commit to a branch.
- [ ] Every answer is marked decided, guess (?) or open, and every open item has a name next to it.
