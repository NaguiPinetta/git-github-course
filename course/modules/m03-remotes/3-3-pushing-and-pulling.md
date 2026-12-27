# Lesson 3.3 · Pushing and pulling

**Covers:** sending your commits with `git push` and `git push -u origin <branch>`; receiving a colleague's commits with `git pull`; why a push is rejected when you are behind and what to do about it; what `pull` is made of (a fetch plus a merge or a rebase), with `pull.rebase` and `--ff-only` mentioned; deleting a branch on the remote with `git push origin --delete <branch>`. **Does not cover:** looking at the remote's news before you accept it (Lesson [3.4](3-4-fetch-without-merge.md)), upstream settings and ahead/behind counts in depth (Lesson [3.5](3-5-tracking-branches-and-staying-in-sync.md)), the full story of merge and rebase (Module [4](../m04-merge-strategies-and-conflicts/README.md)) or the team's choice between them (Lesson [4.6](../m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md)), and forcing a push over someone else's work (Module [9](../m09-history-undo-and-rewriting/README.md)).

## 1 · The idea

Back to the shared recipe book in the office kitchen (Lesson [3.1](3-1-cloning-a-repository.md)). Your commits so far are pages in your own photocopy. Two moves keep the copies in step:

- **Push** means taking your new pages to the kitchen and adding them to the master copy.
- **Pull** means going to the kitchen, collecting the pages other cooks added, and adding them to your copy.

In Git:

```bash
git push        # send my new commits to the remote
git pull        # bring the remote's new commits into my branch
```

On a real team the kitchen is GitHub (Module [5](../m05-github-essentials/README.md)). Here it is the folder `shared.git`. The commands are the same.

**Push needs to know where.** A full push names the remote and the branch: `git push origin main`. After a clone, your `main` already **tracks** `origin/main`, so a bare `git push` and `git pull` know what to do. A **new** branch has no partner on the remote yet, so the first push needs `-u` (short for `--set-upstream`):

```bash
git push -u origin add-parking
```

It sends the branch, creates it on the remote, and remembers the link, so later a plain `git push` is enough on that branch (Lesson [3.5](3-5-tracking-branches-and-staying-in-sync.md)).

**A push can be rejected.** Git only lets you add to the end of a branch on the remote. If a colleague pushed first, the remote now has commits you do not have. Your push would hide them, so Git refuses:

```
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '...'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally.
```

This is not an error in your work. It means "you are behind: collect the new pages first". The fix is to pull, then push again. Do not reach for a forced push: it would throw away your colleague's commits (Lesson [9.7](../m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md) shows the safe form for the rare cases where it is right).

**What a pull is made of.** `git pull` is two steps in one:

1. **fetch**: download the remote's new commits and update the `origin/...` labels (Lesson [3.4](3-4-fetch-without-merge.md) does this step alone);
2. **integrate**: bring them into your branch, by a **merge** or by a **rebase** (Module [4](../m04-merge-strategies-and-conflicts/README.md)).

If your branch has no new commits of its own, the second step is a plain fast-forward and nothing can go wrong. If both sides have new commits, Git needs to know which way you want. Modern Git then stops and asks you to choose:

```bash
git pull --no-rebase    # merge: join the two lines with a merge commit
git pull --rebase       # rebase: replay my commits on top of theirs
git pull --ff-only      # only move forward; refuse if the lines have split
```

You can set a default so you do not repeat it: `git config pull.rebase false` (merge), `git config pull.rebase true` (rebase) or `git config pull.ff only`. Which one your team uses is a team decision, made in Lesson [4.6](../m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md). Until then, this module uses the merge form.

**Deleting a branch on the remote.** When a branch is finished and merged, remove it from the remote too:

```bash
git push origin --delete add-parking
```

This deletes only the remote branch. Your local branch stays until you delete it yourself (Lesson [2.3](../m02-branches/2-3-renaming-and-deleting-branches.md)). Deleting on a shared remote affects everyone, so agree on who does it.

## 2 · Why it matters

- **Push is how your work becomes the team's work.** Commits that were never pushed exist on one computer only.
- **A rejected push is a safety net.** It stops you from overwriting a colleague's commits, and it is fixed in one step.
- **Knowing what `pull` does removes the mystery.** It is a fetch followed by a merge or rebase, so you can do each part by hand when you want to look first.
- **Old remote branches pile up.** Deleting finished ones keeps the branch list readable for everyone.

## 3 · Try it

Twenty minutes, in your clone `~/git-practice/remotes/me` (Lessons [3.1](3-1-cloning-a-repository.md) and [3.2](3-2-managing-remotes.md)). A script plays your colleague: `m03-teammate-push.sh` makes a commit in the `teammate` folder and pushes it to `shared.git`.

1. Commit on `main` and push:

```bash
cd ~/git-practice/remotes/me
echo "- Retro on Friday at 16:00" >> notes.md
git commit -am "Add retro time"
git push
```

2. Make a new branch. A plain push fails; `-u` works:

```bash
git switch -c add-parking
echo "Parking: yard behind the office" > parking.md
git add parking.md
git commit -m "Add parking info"
git push
git push -u origin add-parking
```

3. Your colleague pushes first:

```bash
bash ~/git-github-course/practice/m03-teammate-push.sh
```

4. Back on `main`, make a commit of your own and try to push:

```bash
git switch main
echo "- Demo on Monday" >> notes.md
git commit -am "Add demo day"
git push
```

5. Collect the colleague's commit, then push again:

```bash
git pull
git pull --no-rebase --no-edit
git push
```

6. Merge the finished branch, then delete it on the remote and here:

```bash
git merge --no-edit add-parking
git push
git push origin --delete add-parking
git branch -vv
git branch -d add-parking
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 3.3`. It looks at `~/git-practice/remotes/me` and at what `shared.git` now holds.

**What you should see:** (1) `[main a1b2c3d] Add retro time`, then `To .../remotes/shared.git` and a line like `c3d4e5f..a1b2c3d  main -> main` (your IDs differ). (2) The plain `git push` stops with `fatal: The current branch add-parking has no upstream branch.` and prints the command to use. The `-u` push says `* [new branch]      add-parking -> add-parking` and `branch 'add-parking' set up to track 'origin/add-parking'.` (3) `Teammate pushed to main: Add tip 1`. (4) The push prints `! [rejected]        main -> main (fetch first)`, `error: failed to push some refs to ...` and the hints. Nothing was lost; your commit is safe locally. (5) The first `git pull` downloads the new commit (`origin/main` moves) and then stops with `hint: You have divergent branches and need to specify how to reconcile them.` and `fatal: Need to specify how to reconcile divergent branches.` Both sides have a new commit, so Git wants you to choose. `git pull --no-rebase --no-edit` ends with `Merge made by the 'ort' strategy.` and `tips.md | 1 +`, and the push now succeeds. If you set `pull.rebase` earlier, your first `git pull` may simply work; the second command then says `Already up to date.` (6) `Merge made by the 'ort' strategy.` and `parking.md | 1 +`, a push, then `- [deleted]         add-parking`. `git branch -vv` shows `add-parking ... [origin/add-parking: gone]`: its partner on the remote no longer exists. The last command says `Deleted branch add-parking (was a1b2c3d).`

## 4 · In your repo

These commands only read, so they are safe at work.

```bash
git status
git log --oneline origin/main..HEAD
git config --get pull.rebase
git config --get pull.ff
```

- `git status` says whether you are ahead of or behind the remote. Are you?
- The `git log` line lists the commits you have that `origin/main` does not: the ones a push would send. Use your main branch name if it is not `main`. Is that list what you expected?
- The two `config` lines print nothing if you never set a pull mode. If they print `true`, `false` or `only`, you already have a default.

Pushing and deleting remote branches change shared state: **agree with your team first** about which branches you may push to, whether the main line takes direct pushes (see your [branching policy](../../kit/branching-policy.md)), and who deletes finished branches.

Questions to bring to the team:

- When we pull, do we merge or rebase? Do we already have a default, or does everyone choose alone?
- How often should we push: after every commit, once a day, when a piece of work is finished?

## 5 · Check yourself

1. What does the first push of a new branch need that later pushes do not? **`-u` (`--set-upstream`), as in `git push -u origin <branch>`, to create the branch on the remote and remember the link.**
2. Why does Git reject a push with "fetch first"? **The remote has commits you do not have; pushing would hide them, so Git makes you collect them first.**
3. What is `git pull` made of? **A fetch, then a merge or a rebase of the new commits into your branch.**
4. Which pull option refuses to do anything but move forward? **`--ff-only`.**
5. How do you delete a branch on the remote? **`git push origin --delete <branch>`; your local branch stays until you delete it.**

## 6 · Playbook note

In section 3 of your team Git playbook, write two lines: when we pull, do we merge, rebase or only fast-forward, and how often do we push? Mark each decided, guess (?) or open, and note who to ask if it is open. The pull mode is settled for good in Lesson [4.6](../m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md); write your first guess now.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-push`, `git-pull` and `git-config` manual pages (`pull.rebase`, `pull.ff`).
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, "Working with Remotes", and chapter 3, "Remote Branches".
- roadmap.sh, "Git and GitHub": topic names "Pushing and pulling" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Back to the shared recipe book in the office kitchen. Your commits are pages in your own photocopy. Two moves keep every copy in step.

Push means taking your new pages to the kitchen and adding them to the master copy. Pull means collecting the pages other cooks added, and adding them to yours.

After a clone, your main branch already knows its partner on the remote, so a plain git push and git pull just work. A brand new branch has no partner yet. The first push needs dash u, as in git push dash u origin, then the branch name. It creates the branch on the remote and remembers the link.

[ pause ]

Sometimes Git refuses your push. It says rejected, fetch first. That's not an error in your work. It means a colleague pushed before you, and the remote has commits you don't have. Pushing now would hide them, so Git makes you collect them first. Pull, then push again. Don't force it. A forced push would throw your colleague's work away.

[ pause ]

What is a pull? Two steps in one. First a fetch: download the new commits. Then an integration: a merge, or a rebase, into your branch. If you have no new commits of your own, that's a simple fast-forward. If both sides have new commits, modern Git stops and asks you to choose. Dash dash no rebase merges. Dash dash rebase replays your commits on top of theirs. Dash dash ff only refuses anything but moving forward. You can set a default with git config pull dot rebase. Which one your team uses is a decision for Lesson 4.6.

[ pause ]

When a branch is finished and merged, delete it on the remote too. Git push origin dash dash delete, then the name. Your local branch stays until you delete it yourself.

Now try it. Commit and push. Make a new branch and push it with dash u. Run the teammate script, let your push be rejected, then pull, push again, and finish by deleting the branch on the remote.

</details>
