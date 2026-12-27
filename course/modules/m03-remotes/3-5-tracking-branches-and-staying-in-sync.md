# Lesson 3.5 · Tracking branches and staying in sync

**Covers:** the **upstream** of a branch (the remote branch it is paired with); reading it with `git branch -vv` and with the ahead and behind lines of `git status`; setting it with `git push -u` or `git branch -u`; a short daily routine (fetch, look, pull, push). **Does not cover:** fetching on its own (Lesson [3.4](3-4-fetch-without-merge.md)), what a rejected push means (Lesson [3.3](3-3-pushing-and-pulling.md)), resolving conflicts (Lesson [4.4](../m04-merge-strategies-and-conflicts/4-4-handling-conflicts.md)), or the team's choice of merge, rebase or fast-forward only (Lesson [4.6](../m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md)).

## 1 · The idea

Think of a pair of walkie-talkies. Each one is tuned to one other. Press the button and the right person hears you, with no need to say who you mean. A branch can be tuned in the same way to a branch on a remote.

That pairing is called the **upstream** of a branch: the remote branch your local branch normally sends to and receives from. A local branch with an upstream is also called a **tracking branch**. Your `main` has one after a clone: `origin/main`. With an upstream set, Git can answer questions without being told which remote or branch:

- `git push` and `git pull` know where to go.
- `git status` can say how far apart you are.
- `git branch -vv` shows the pairing for every branch at once.

**Reading `git branch -vv`.** Two v's mean "very verbose": each branch with its latest commit and, in square brackets, its upstream.

```
  add-parking  1f07a31 [origin/add-parking: gone] Add parking info
* main         a9345d6 [origin/main] Add tip 4
  notes-draft  a2260b1 [origin/notes-draft: ahead 1] Add agenda item
  scratch      b3c4d5e Try a layout
```

- `[origin/main]` means paired and level: same commit on both sides, as of the last fetch.
- `: ahead 1` means you have one commit the remote has not (a push would send it).
- `: behind 1` means the remote has one commit you do not (a pull would bring it).
- `: ahead 1, behind 2` means both: the two lines have split, so you must integrate before you push.
- `: gone` means the upstream branch was deleted on the remote (Lesson [3.3](3-3-pushing-and-pulling.md)).
- No brackets at all (`scratch`) means no upstream: the branch exists only here.

**Reading `git status`.** The first lines of `git status` say the same in words: `Your branch is up to date with 'origin/main'`, `is ahead of 'origin/main' by 1 commit`, `is behind ... and can be fast-forwarded`, or `Your branch and 'origin/main' have diverged`. The short form `git status --short --branch` (or `-sb`) puts it on one line: `## main...origin/main [ahead 1]`.

One thing to remember: the numbers compare with your **last fetch**, not with the live remote. If you have not fetched for a day, "up to date" may be out of date.

**Setting an upstream.** Two ways:

```bash
git push -u origin notes-draft      # push, and pair them in one step
git branch -u origin/notes-draft    # pair the current branch with an existing remote branch
```

The long form of the second is `git branch --set-upstream-to=origin/notes-draft`. To undo a pairing: `git branch --unset-upstream`. A branch you create by switching to a remote branch (`git switch spike`) gets its upstream set for you.

**A daily routine.** The commands above fit in four steps you can repeat every day:

1. **Fetch:** `git fetch --prune`. Get the news; drop stale labels.
2. **Look:** `git status --short --branch`, and `git log --oneline HEAD..origin/main` if you are behind.
3. **Pull:** `git pull` with your team's chosen mode, when you are ready to take the news.
4. **Push:** `git push` when your work is ready to share.

The [Daily sync routine](../../kit/daily-sync-routine.md) in the work kit is this list as a one-page card, with a "what to do when a push is rejected" box and a table for your team's choices.

## 2 · Why it matters

- **One glance tells you where you stand.** Ahead, behind or both is the first thing to know before you push or pull.
- **Fewer typed names, fewer mistakes.** With an upstream, `git push` cannot go to the wrong branch by a typo.
- **Small, frequent syncs keep conflicts small.** The longer two lines run apart, the harder they are to join.
- **`gone` and no-brackets branches are clean-up hints.** They show which local branches are finished or were never shared.

## 3 · Try it

Twenty minutes. Continue in `~/git-practice/remotes/me` where Lesson [3.4](3-4-fetch-without-merge.md) left you: fetched, with `main` one commit behind `origin/main`. If your `main` is already level, run `bash ~/git-github-course/practice/m03-teammate-push.sh` and `git fetch` first.

1. Read your position:

```bash
cd ~/git-practice/remotes/me
git branch -vv
git status --short --branch
```

2. Make a commit of your own while behind, so the lines split. Then see which pulls work:

```bash
echo "- Parking is full on Tuesdays" >> notes.md
git commit -am "Add parking note"
git status
git pull --ff-only
git pull --no-rebase --no-edit
git push
git status --short --branch
```

3. Start a branch that exists only here, then share it and pair it:

```bash
git switch -c notes-draft
echo "Draft agenda" > agenda.md
git add agenda.md
git commit -m "Draft agenda"
git branch -vv
git push origin notes-draft
git branch -u origin/notes-draft
git branch -vv
```

4. Commit again and push with no extra words:

```bash
echo "- Item 1" >> agenda.md
git commit -am "Add agenda item"
git status --short --branch
git push
git status --short --branch
```

5. Run the daily routine after your colleague pushes:

```bash
bash ~/git-github-course/practice/m03-teammate-push.sh
git switch main
git fetch --prune
git status --short --branch
git pull
git branch -vv
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 3.5`. It looks at `~/git-practice/remotes/me`: the upstream of `notes-draft`, what `shared.git` holds, and whether `main` and `notes-draft` are level with their partners.

**What you should see:** (1) `* main a1b2c3d [origin/main: behind 1] Add tip 3` and the status line `## main...origin/main [behind 1]` (your IDs differ). (2) `git status` says `Your branch and 'origin/main' have diverged,` and `have 1 and 1 different commits each, respectively.` `git pull --ff-only` stops with `fatal: Not possible to fast-forward, aborting.` because the lines have split. The merge pull ends with `Merge made by the 'ort' strategy.`; the status line before the push is `## main...origin/main [ahead 2]` (your commit plus the merge commit), and after the push `## main...origin/main`. If you set `pull.rebase` to true earlier, the plain pull would have rebased and `ahead` would be 1. (3) The first `git branch -vv` shows `* notes-draft ... Draft agenda` with no brackets. After the push it still has none, because a plain push does not pair. After `git branch -u` it prints `branch 'notes-draft' set up to track 'origin/notes-draft'.` and the list shows `[origin/notes-draft]`. (4) `## notes-draft...origin/notes-draft [ahead 1]`, then after the push `## notes-draft...origin/notes-draft`. A plain `git push` worked because the pairing exists. (5) `Teammate pushed to main: Add tip 4`, then `Switched to branch 'main'`. The fetch line shows `origin/main` moving. The status says `[behind 1]`, `git pull` fast-forwards (`Fast-forward`, `tips.md | 1 +`), and `git branch -vv` shows `main` and `notes-draft` each level with their partners. Older local branches in your list may show other states, such as `gone`.

## 4 · In your repo

All read-only.

```bash
git fetch --prune
git branch -vv
git status --short --branch
```

- Which of your local branches are `gone`? They were merged or deleted on the remote; delete them locally if they are finished (Lesson [2.3](../m02-branches/2-3-renaming-and-deleting-branches.md), and check `git branch -d` before `-D`).
- Which have no brackets? These were never pushed. Is that on purpose? Unpushed work lives on your computer only.
- Is any branch `ahead`? Those commits are not shared yet.

Deleting branches on the remote is a shared action: **agree with your team first**.

Questions to bring to the team:

- How often do we sync: at the start and end of each day, before each pull request, or whenever something changes?
- Who cleans up old branches, on the remote and on each computer?

## 5 · Check yourself

1. What is the upstream of a branch? **The remote branch it is paired with, such as `origin/main` for `main`; `git push`, `git pull` and `git status` use it.**
2. What does `[origin/main: ahead 1, behind 2]` in `git branch -vv` mean? **You have one commit the remote lacks and the remote has two you lack: the lines have split.**
3. What does `: gone` mean? **The upstream branch was deleted on the remote.**
4. How do you pair an existing local branch with a remote branch? **`git branch -u origin/<branch>` (or `git push -u origin <branch>` when pushing).**
5. Why can "up to date" in `git status` be wrong? **It compares with your last fetch, not with the live remote.**

## 6 · Playbook note

In section 3 of your team Git playbook, write two lines: who deletes finished branches on the remote and on each computer (and do we prune), and how often do we sync? Mark each decided, guess (?) or open, and note who to ask if it is open. Then fill the table in the [Daily sync routine](../../kit/daily-sync-routine.md).

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-branch` manual page (`-vv`, `--set-upstream-to`, `--unset-upstream`), `git-status` (`--branch`) and `git-push` (`--set-upstream`).
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 3, "Branches in a Nutshell" and "Remote Branches" (tracking branches).
- roadmap.sh, "Git and GitHub": topic name "Tracking branches" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a pair of walkie-talkies. Each is tuned to one other. Press the button and the right person hears you, with no need to say who you mean. A branch can be tuned to a branch on a remote in the same way.

That pairing is called the upstream. Your main has one after a clone: origin slash main. With an upstream set, git push and git pull know where to go, and git status can tell you how far apart you are.

[ pause ]

Git branch dash v dash v shows the pairing for every branch. Square brackets show the partner. Just the name means level. Ahead one means you have a commit the remote lacks. Behind one means the remote has one you lack. Ahead and behind together means the lines have split, so integrate before you push. Gone means the partner was deleted on the remote. And no brackets at all means the branch exists only on your computer.

Git status says the same in words, or in one line with dash s b.

One thing to remember. These numbers compare with your last fetch, not the live remote. If you haven't fetched today, up to date may be out of date.

[ pause ]

To set the pairing, git push dash u, origin, and the branch, does it while pushing. Or git branch dash u, origin slash the branch, pairs an existing branch with an existing remote branch.

[ pause ]

Put it together as a daily routine in four steps. Fetch, with prune. Look, with git status. Pull, using the mode your team chose. Push, when your work is ready to share. Do it at the start and the end of the day, and conflicts stay small.

The kit has this as a one-page card, with a box for what to do when a push is rejected, so you can pin it next to your screen.

Now try it. Read your position. Commit while you're behind and see why fast-forward only refuses. Make a branch that exists only here, share it and pair it. Then run the whole routine after your colleague pushes.

</details>
