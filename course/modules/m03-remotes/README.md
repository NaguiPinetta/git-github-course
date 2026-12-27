# Module 3 · Remotes

A remote is a copy of your repository that lives somewhere else, usually on GitHub, and that the team shares. This module shows how to clone one, manage the list of remotes, send and receive commits, look at the news before you take it, and keep every branch in step with its partner. Everything is practised offline, against a pretend GitHub that a script builds on your own computer.

| | Page | Time |
|---|---|---|
| 3.1 | [Cloning a repository](3-1-cloning-a-repository.md) | 15 min |
| 3.2 | [Managing remotes](3-2-managing-remotes.md) | 15 min |
| 3.3 | [Pushing and pulling](3-3-pushing-and-pulling.md) | 20 min |
| 3.4 | [Fetch without merge](3-4-fetch-without-merge.md) | 20 min |
| 3.5 | [Tracking branches and staying in sync](3-5-tracking-branches-and-staying-in-sync.md) | 20 min |

**By the end of this module** you can clone a repository, read and change the list of remotes, push and pull, understand why a push is rejected and what to do, fetch and inspect the news before merging it, delete a remote branch, read ahead and behind counts, and run a daily sync routine with your team's chosen way of pulling.

**Adds to the work kit:** the [daily sync routine](../../kit/daily-sync-routine.md).

## Milestone: use it at work

- **At work you can now:** keep your clone in step with the team's remote every day, and handle a rejected push calmly.
- **Tool:** [Daily sync routine](../../kit/daily-sync-routine.md), a one-page command card, with its fill-in table kept as section 3 of your team Git playbook.
- **Playbook section:** 3, which now holds how we pull (merge, rebase or fast-forward only), how often we push, how we clean up branches, and which remote names and address type we use.
- **Done when:**
  - [ ] Your own clone shows `origin` pointing at the team's repository, and you know whether it uses HTTPS or SSH.
  - [ ] You ran the start-of-day card (fetch, status, pull) on your real repository and understood each line it printed.
  - [ ] The team has written down how it pulls, and how often it pushes.
  - [ ] The team has agreed who deletes finished branches on the remote, and whether everyone prunes.
  - [ ] Every answer in the table is marked decided, guess (?) or open, and every open item has a name next to it.

**Team session (optional, about an hour):** each person runs `git fetch --prune` and `git branch -vv` in the real repository and reads out one thing they did not expect (a stale branch, a branch ahead, a second remote). Then go through the table in the [daily sync routine](../../kit/daily-sync-routine.md) together and settle what you can. Give a name and a date to each open item, and agree on a time of day when everyone syncs.
