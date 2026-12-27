# Daily sync routine

**The question it answers:** how do we keep our computers in step with the team's remote every day, and what do we do when Git says no? Module 3 builds it. Print or pin the command card, and keep the fill-in table as section 3 of your team Git playbook ([team-playbook.md](team-playbook.md)). It is a card and a decision sheet, not a file in your repository. The choice between merge, rebase and fast-forward only is settled in Lesson [4.6](../modules/m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md); until then write your first guess.

Replace `main` with your team's main line if it has another name, and `<mode>` with the team's way of pulling.

## Start of day

```bash
git switch main
git fetch --prune
git status --short --branch
git log --oneline HEAD..origin/main
git pull <mode>
git switch <your-branch>
```

- `git fetch --prune` downloads the news and drops labels of branches deleted on the remote.
- `git status --short --branch` shows `[ahead N]`, `[behind N]` or both.
- `git log --oneline HEAD..origin/main` lists what you are about to receive. Read it.
- `git pull <mode>` is one of: `git pull --ff-only` (refuse if the lines have split), `git pull --rebase`, or `git pull --no-rebase`.
- If you have unfinished changes you cannot commit yet, shelve them first with `git stash` (Lesson [2.5](../modules/m02-branches/2-5-stash-basics.md)).

## End of day

```bash
git status
git push                          # a branch with an upstream
git push -u origin <your-branch>  # the first push of a new branch
git branch -vv
```

- `git status` should show nothing you meant to commit and forgot.
- `git branch -vv` should show no `ahead` on branches you want your team to see, and `gone` on branches you can delete locally.
- Before you leave for several days, push your branch. Commits that were never pushed exist on one computer only.

## Clean-up (weekly, or after a merge)

```bash
git fetch --prune
git branch -vv                    # look for [gone]
git branch -d <finished-branch>   # local; refuses if not merged
git push origin --delete <finished-branch>   # remote; agree who does this
```

## When a push is rejected

The message says `! [rejected] ... (fetch first)` or `(non-fast-forward)`. It means the remote has commits you do not have. Nothing is lost.

1. Do not force the push. Do not use `--force`.
2. `git fetch`, then `git log --oneline HEAD..origin/<branch>` to see what arrived.
3. Bring it in with the team's mode: `git pull <mode>` (or `git merge origin/<branch>` or `git rebase origin/<branch>`).
4. If Git stops on a conflict, stay calm: Lesson [4.4](../modules/m04-merge-strategies-and-conflicts/4-4-handling-conflicts.md). `git merge --abort` or `git rebase --abort` takes you back to before.
5. Run the tests or look at the result, then `git push` again.

If `git pull` says `Need to specify how to reconcile divergent branches`, it is asking you to choose a mode. Use the one in the table below.

## Fill in together

Mark every answer **decided**, **guess (?)** or **open**. Put a name next to every open item.

| # | Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | Which address do we clone with, HTTPS or SSH, and who helps a new person set up the login? | | | |
| 2 | Which remote names do we use (`origin` only, or also `upstream`)? Who may add another remote? | | | |
| 3 | When we pull, do we merge, rebase or fast-forward only? (First guess here; settled in Lesson 4.6.) | | | |
| 4 | Do we set that as a default (`pull.rebase`, `pull.ff`) or does each person pass the option? | | | |
| 5 | How often do we push (after each commit, daily, when a piece is finished)? | | | |
| 6 | Do we fetch and look before we pull, and does everyone prune (`fetch.prune`)? | | | |
| 7 | Who deletes finished branches on the remote, and how soon? And on each computer? | | | |
| 8 | What do we do after a rejected push? Who do we ask if a conflict appears? | | | |

Hints:

- **Row 3.** Fast-forward only is the most cautious: it refuses anything that would create a merge or rewrite. Rebase gives a straight history but changes your own commits (Module 4). Merge is the default behaviour and keeps history as it happened. Write the one you lean towards and why.
- **Row 5.** Pushing more often means more safety and less surprise for colleagues; it can also mean unfinished work is visible, so check what your team expects of pushed branches.
- **Row 7.** Deleting on the remote affects everybody. A rule such as "the author, right after the merge" is easy to follow.

## Worked example (a fictional team, for illustration only)

The Riverside Team has four people. This is how they might fill the table. It is an example, not a recommendation, and none of it describes your repository.

| # | Question | Their answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | Clone address | SSH. Priya helps new people with the key. | decided | Priya |
| 2 | Remote names | Only `origin`. | decided | Sam |
| 3 | Pull mode | Fast-forward only on `main`; rebase on your own branch. | guess (?) | Sam |
| 4 | Default or option | Everyone sets `pull.ff only` once. | guess (?) | Ali |
| 5 | How often to push | At the end of every working day, and when a piece is finished. | decided | Sam |
| 6 | Fetch and prune | Fetch with `--prune` at the start of the day; `fetch.prune` is optional. | guess (?) | Ali |
| 7 | Who deletes branches | The author, right after the merge; Priya checks the list on Fridays. | decided | Priya |
| 8 | After a rejected push | Pull in the team's mode; ask in the team chat if a conflict appears. | open | Sam |

## Done when

- [ ] Your own clone shows `origin` pointing at the team's repository, and you know whether it uses HTTPS or SSH.
- [ ] You ran the start-of-day card (fetch, status, pull) on your real repository and understood each line it printed.
- [ ] The team has written down how it pulls, and how often it pushes.
- [ ] The team has agreed who deletes finished branches on the remote, and whether everyone prunes.
- [ ] Every answer in the table is marked decided, guess (?) or open, and every open item has a name next to it.
