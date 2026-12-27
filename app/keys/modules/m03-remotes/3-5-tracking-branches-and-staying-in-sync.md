# Key points · 3.5 Tracking branches and staying in sync

## What this lesson covers
at: the **upstream** of a branch (the remote branch it is paired with)
The **upstream** pairs a branch with a remote branch. Read it with `git branch -vv` and `git status`, set it with `-u`, and follow a four-step daily routine.

## Walkie-talkies
at: Think of a pair of walkie-talkies.
Each radio is tuned to one other, so you press the button and the right person hears you. A branch can be tuned to a remote branch in the same way.

## Upstream
at: That pairing is called the **upstream** of a branch
The **upstream** is the remote branch a local branch sends to and receives from. With one set, `git push`, `git pull` and `git status` need no extra words.

## Reading branch -vv
at: Two v's mean "very verbose"
`git branch -vv` shows each branch, its latest commit and, in square brackets, its upstream.

## What the brackets say
at: means paired and level
Brackets alone: level. `ahead 1`: you have a commit to push. `behind 1`: the remote has one to pull. Both: the lines split. `gone`: upstream deleted. No brackets: never shared.

## Ahead and behind in status
at: say the same in words:
`git status` says up to date, ahead, behind or diverged. `git status --short --branch` gives one line, such as `## main...origin/main [ahead 1]`.

## Compared with the last fetch
at: One thing to remember: the numbers compare with your **last fetch**
The numbers compare with your **last fetch**, not the live remote. Without a fresh fetch, "up to date" can be stale.

## Setting an upstream
at: **Setting an upstream.** Two ways:
`git push -u origin <branch>` pushes and pairs. `git branch -u origin/<branch>` pairs an existing branch. `--unset-upstream` undoes it.

## The daily routine
at: The commands above fit in four steps you can repeat
**Fetch** with `--prune`, **look** at `git status`, **pull** in your team's mode, **push** when ready. The kit's Daily sync routine is the one-page card.

## Why it matters
at: One glance tells you where you stand.
Ahead and behind tell you what to do next, an upstream prevents typos, small frequent syncs keep conflicts small, and `gone` or bracket-less branches hint at clean-up.

## In your repo
at: Which have no brackets? These were never pushed.
Run `git fetch --prune` and `git branch -vv`. `gone` branches can be cleaned up, bracket-less ones were never pushed, `ahead` ones are not shared yet. Agree before deleting on the remote.
