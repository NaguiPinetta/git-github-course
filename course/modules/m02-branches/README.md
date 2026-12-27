# Module 2 · Branches

A branch lets you work on something without disturbing the main line. This module shows what a branch really is, how to make, switch, rename and delete them, how to bring work back together with a merge, and how to park unfinished work with the stash.

| | Page | Time |
|---|---|---|
| 2.1 | [What a branch is, and HEAD](2-1-what-a-branch-is-and-head.md) | 20 min |
| 2.2 | [Creating and switching branches](2-2-creating-and-switching-branches.md) | 20 min |
| 2.3 | [Renaming and deleting branches](2-3-renaming-and-deleting-branches.md) | 20 min |
| 2.4 | [Merging basics](2-4-merging-basics.md) | 25 min |
| 2.5 | [Stash basics](2-5-stash-basics.md) | 20 min |

**By the end of this module** you can explain a branch as a label on a commit, say where HEAD is, start work on a branch of its own, switch safely, tidy merged branches without losing work, merge one branch into another, recognise a merge conflict and abort it, and shelve unfinished work with a stash.

**Adds to the work kit:** the [branching policy](../../kit/branching-policy.md).

## Milestone: use it at work

- **At work you can now:** read your repository's branches and graph, and show your team a written agreement on how branches are used.
- **Tool:** [Branching policy](../../kit/branching-policy.md), filled in as section 2 of your team Git playbook.
- **Playbook section:** 2, which now holds the main line and who may commit to it, the kinds of branches, how long they live, who deletes merged branches, and what to stash versus commit.
- **Done when:**
  - [ ] The main line is named and everyone agrees whether direct commits to it are allowed.
  - [ ] The kinds of branches the team uses are listed, each with one line on what it is for.
  - [ ] There is an agreed limit for how long a branch may live, and an agreed owner for deleting merged branches.
  - [ ] The sheet says what to stash and what to commit to a branch.
  - [ ] Every answer is marked decided, guess (?) or open, and every open item has a name next to it.

**Team session (optional, about an hour):** sit together with `git log --oneline --graph --all` on a screen for your real repository. Go through the [branching policy](../../kit/branching-policy.md) line by line, settle what you can, and give a name and a date to each open item. Close by listing which branches in the repository could be deleted, and decide who deletes them.
