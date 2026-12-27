# Module 4 · Merge strategies and conflicts

Merging is not one thing. This module shows the ways to bring work together (fast-forward and merge commits, rebase, squash, cherry-pick), how to settle a conflict when two people changed the same lines, and how a team picks one way and writes it down.

| | Page | Time |
|---|---|---|
| 4.1 | [Fast-forward and non-fast-forward merges](4-1-fast-forward-and-non-fast-forward-merges.md) | 25 min |
| 4.2 | [Rebase](4-2-rebase.md) | 25 min |
| 4.3 | [Squash](4-3-squash.md) | 20 min |
| 4.4 | [Handling conflicts](4-4-handling-conflicts.md) | 35 min |
| 4.5 | [Cherry-picking](4-5-cherry-picking.md) | 25 min |
| 4.6 | [Choosing the team's strategy](4-6-choosing-the-teams-strategy.md) | 25 min |

**By the end of this module** you can ask Git for a fast-forward, a merge commit or a refusal, rebase your own branch onto the latest main line and say why not to rebase shared commits, squash a branch into one commit, resolve a conflict in a merge or a rebase, copy a single fix to a release branch with `cherry-pick -x`, and explain the three ways GitHub merges a pull request so your team can choose one.

**Adds to the work kit:** the [merge strategy decision](../../kit/merge-strategy.md).

## Milestone: use it at work

- **At work you can now:** show your team how your repository's pull requests are merged today, and bring one written, agreed answer to how work is merged, who may rebase, and what to do in a conflict.
- **Tool:** [Merge strategy decision](../../kit/merge-strategy.md), which lands as the repository's merge settings on GitHub (the allowed merge methods) plus section 4 of your team Git playbook.
- **Playbook section:** 4, which now holds the allowed merge methods, the default pull mode for everyone, who may rebase what, when cherry-pick is allowed, and the conflict runbook.
- **Done when:**
  - [ ] The sheet names the merge methods the repository allows, and the settings page in GitHub shows the same methods.
  - [ ] The default for `git pull` (`pull.rebase` or `pull.ff`) is written down, and at least two team members have checked their own machine against it.
  - [ ] The sheet says who may rebase which branches, and who may not.
  - [ ] The sheet says when cherry-pick is allowed and whether `-x` is required.
  - [ ] The conflict runbook has the steps and a name to ask, and every answer is marked decided, guess (?) or open with a name next to every open item.

**Team session (optional, about an hour):** put `git log --oneline --graph -40` of your real repository on a screen and ask: can we tell how each pull request was merged? Then go through the [merge strategy decision](../../kit/merge-strategy.md) row by row. Settle what you can, give a name and a date to each open item, and agree who will change the repository's merge settings once the team has chosen. Close with a ten-minute conflict drill: two people edit the same line in the practice repository from Lesson 4.4 and resolve it together.
