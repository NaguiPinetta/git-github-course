# Lesson 13.1 · reflog: getting work back

**Covers:** the reflog, Git's private diary of where `HEAD` and each branch have pointed; reading it with `git reflog` and `git reflog show <branch>`; the `HEAD@{n}` and `main@{yesterday}` names; getting work back after `git reset --hard`, after deleting a branch and after a bad rebase (`ORIG_HEAD`); finding a dropped stash with `git stash drop`'s output and `git fsck`; why the reflog is local and why it expires. **Does not cover:** what `git reset` does in its three modes (Lesson [9.5](../m09-history-undo-and-rewriting/9-5-git-reset-soft-mixed-and-hard.md)), the safe undo for pushed work (Lesson [9.4](../m09-history-undo-and-rewriting/9-4-undoing-with-git-revert.md)), what `HEAD` is (Lesson [9.2](../m09-history-undo-and-rewriting/9-2-head-and-detached-head.md)), the stash itself (Lesson [2.5](../m02-branches/2-5-stash-basics.md)), or finding a commit that broke something (Lesson [13.2](13-2-bisect-finding-the-commit-that-broke-it.md)).

## 1 · The idea

Picture a ship's logbook. The map shows where the ship is now. The logbook records every place it has been, in order, even places it has left. If you took a wrong turn, you read the logbook and sail back.

Git keeps a logbook like that. It is called the **reflog** (short for "reference log"). A **reference** is a name that points at a commit: a branch, a tag or `HEAD`. Every time one of them moves (you commit, switch branch, reset, merge, rebase, pull) Git writes one line saying where it pointed before and why it moved.

**What it holds.** `git reflog` shows the log for `HEAD`, newest line first. Here is a short one:

```
aee4c31 HEAD@{0}: reset: moving to HEAD@{1}
8e42ff5 HEAD@{1}: reset: moving to HEAD~1
aee4c31 HEAD@{2}: commit: Add lunch note
8e42ff5 HEAD@{3}: checkout: moving from feature/dessert to main
```

Each line has the commit ID that `HEAD` pointed to, a name for that moment (`HEAD@{2}` means "where `HEAD` was two moves ago"), the kind of move and a short note. Read upwards and you see what you did.

**Every branch has a diary too.** `git reflog show feature/dessert` lists only that branch's moves. Besides `@{2}` you can use a time: `main@{yesterday}` means "where `main` pointed yesterday, in this repository". Git warns if the log does not reach back that far.

**Getting work back takes two steps.** Find the line in `git reflog` where the work was still there. Then point something at that commit: `git branch rescue <ID>` makes a new branch there, `git reset --hard <ID>` moves the current branch there. A new branch is the safest first step, because a branch keeps the commit alive.

**The three usual rescues.**

- **After `git reset --hard`.** The commits are not deleted; the branch just left them. The line before the reset is where you were, so `git reset --hard 'HEAD@{1}'` goes back.
- **After deleting a branch.** `git branch -D` prints `Deleted branch name (was 68249e1)`. That ID is the tip. If you missed it, `git reflog` still lists the commits. `git branch name <ID>` brings the branch back.
- **After a bad rebase, merge or pull.** Git writes `ORIG_HEAD` right before such a move, so `git reset --hard ORIG_HEAD` goes straight back. If a later command has overwritten it, the reflog still has the older line.

**A dropped stash.** The stash keeps work in commits too. `git stash drop` prints the ID of the commit it dropped, and `git stash apply <ID>` brings the work back. If you lost the ID, `git fsck --unreachable --no-reflogs` lists commits that no name reaches, and `git fsck --lost-found` also writes their IDs into `.git/lost-found/`. Look at each with `git show <ID>`.

**Limits you must know.**

- **Only committed work comes back.** Edits you never committed or stashed are not in any commit. `git reset --hard` or `git restore` on them cannot be undone.
- **The reflog is local.** It lives in your `.git` folder and is never pushed. A teammate cannot read it, and a fresh clone starts with none.
- **It expires.** Git removes old lines during cleanup (`git gc`). How long it keeps them is set by `gc.reflogExpire` (lines whose commits are still on a branch) and `gc.reflogExpireUnreachable` (the others); `git help config` gives the defaults. Treat it as a safety net for days or weeks, not an archive.
- **Quotes.** `HEAD@{1}` contains characters some shells treat specially (PowerShell reads `@{` as a hash table). Writing it in single quotes, `'HEAD@{1}'`, works in every shell, so this course does.

## 2 · Why it matters

- **A "lost" commit is usually only unreachable.** Knowing the reflog turns a panic into a two-minute search, and most mistakes in Module 9 become undoable.
- **It makes experiments cheap.** You can try a rebase or a hard reset knowing that the committed state before it can be found again.
- **It has a time limit and one owner.** Recover work soon, and on your own computer. For a damaged shared branch, the [Recovery runbook](../../kit/recovery-runbook.md) also uses teammates' clones and the host.

## 3 · Try it

Twenty minutes. Everything happens in a practice repository.

1. Build the lab and read both kinds of reflog:

```bash
bash ~/git-github-course/practice/m13-reflog.sh
cd ~/git-practice/reflog-lab
git log --oneline
git reflog
git reflog show feature/dessert
```

2. **A hard reset by mistake.** Make a commit on `main`, throw it away, and bring it back:

```bash
git switch main
echo "Lunch: 12:00 to 14:00" > lunch.md
git add lunch.md
git commit -m "Add lunch note"
git reset --hard HEAD~1
git log --oneline -3
git reflog -4
git reset --hard 'HEAD@{1}'
git log --oneline -3
```

3. **A deleted branch.** Delete `feature/dessert`, then recreate it. Use the ID in the `Deleted branch` message (yours will differ from `68249e1`):

```bash
git branch -D feature/dessert
git reflog -8
git branch feature/dessert 68249e1
git log --oneline feature/dessert -4
```

4. **A bad rebase.** Rebase the branch onto `main`, decide that was a mistake, and go back:

```bash
git switch feature/dessert
git rebase main
git log --oneline -5
git reset --hard ORIG_HEAD
git log --oneline -4
```

5. **A dropped stash.** Stash an edit, drop it, then bring it back with the ID `git stash drop` prints (use your own ID in the last command):

```bash
echo "- Sorbet" >> dessert.md
git stash
git stash drop
git fsck --unreachable --no-reflogs
git stash apply 2c664eb
git status --short
git restore dessert.md
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 13.1`. It looks at `~/git-practice/reflog-lab`: `feature/dessert` exists again with its three dessert commits, `main` still ends with "Add lunch note", the rebase was undone, and the working directory is clean.

**What you should see:** (1) Six commits in the log, then a `HEAD` reflog of seven lines (newest `commit: Add dessert prices`, oldest `commit (initial): Add menu page`), and a branch reflog of four lines for `feature/dessert`, the oldest `branch: Created from HEAD`. (2) `HEAD is now at 8e42ff5 Add opening hours` after the reset, the log without the lunch note, a reflog whose second line is `commit: Add lunch note`, and after the last reset `HEAD is now at aee4c31 Add lunch note`. The IDs will differ on your computer. (3) `Deleted branch feature/dessert (was 68249e1).` The reflog still lists `commit: Add dessert prices`, `Add ice cream` and `Add cake`. After the new branch, the log shows the three dessert commits on top of `Add opening hours`. (4) `Successfully rebased and updated refs/heads/feature/dessert.` and a log that has `Add lunch note` under the three dessert commits, which now have new IDs. After `ORIG_HEAD` the log reads `Add dessert prices`, `Add ice cream`, `Add cake`, `Add opening hours` again, with the original IDs. (5) `Dropped refs/stash@{0} (2c664eb...)` with a long ID, then a list of lines starting `unreachable` (commits, trees and blobs, more than one kind; the stash commit is among them), then ` M dessert.md` while the work is back, then a clean status.

## 4 · In your repo

Read-only first. These commands only look.

```bash
git reflog -10
git reflog show main -5
git config --get gc.reflogExpire
git config --get gc.reflogExpireUnreachable
```

- Read your last ten moves. Can you tell what each line was? You are looking at what the safety net looks like on your machine.
- The two `git config --get` lines print nothing when your repository uses Git's defaults; that is normal.
- Do not run `git reflog expire` or `git gc --prune=now`: they remove the net.

Questions to bring to the team:

- If someone loses a commit that was never pushed, who do they ask first, and within how many days?
- Do we push work-in-progress branches every day, so that the host also holds a copy?

## 5 · Check yourself

1. What does the reflog record? **Each move of `HEAD` and of every branch: where it pointed before and why it moved.**
2. You ran `git reset --hard HEAD~3` by mistake. How do you get back? **Find the line before the reset in `git reflog`, then `git reset --hard 'HEAD@{1}'` (or `ORIG_HEAD` right away).**
3. You deleted a branch with `git branch -D`. Where is its tip? **In the `Deleted branch ... (was <ID>)` message and in the reflog; `git branch <name> <ID>` recreates it.**
4. Why can the reflog not save edits you never committed? **It only records commits and moves of names; uncommitted edits were never saved by Git.**
5. Why can a teammate not use your reflog? **It is local to your `.git` folder, is never pushed, and old lines expire.**

## 6 · Playbook note

In section 13 of your team Git playbook, write one line: how long does a lost commit stay recoverable on one person's computer, and whom does a person ask first when something is lost? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-reflog`, `git-fsck`, `git-stash` and `gitrevisions` manual pages (the `@{...}` names), and the `gc.reflogExpire` entries in `git help config`.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 10, "Git Internals", "Maintenance and Data Recovery".
- roadmap.sh, "Git and GitHub": topic name "reflog" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture a ship's logbook. The map shows where the ship is now. The logbook lists every place it has been, in order. If you took a wrong turn, you read the logbook, and sail back.

Git keeps a logbook like that. It's called the reflog. Every time HEAD or a branch moves, because you committed, switched, reset, merged or rebased, Git writes one line: where it pointed, and why it moved.

[ pause ]

Type git reflog. Newest first. Each line has a commit ID, a name like HEAD at one, which means where HEAD was one move ago, and a note, like commit, or reset. Every branch has its own diary too. And you can ask for a time: main at yesterday.

Getting work back is always the same two steps. Find the line where the work still existed. Then point something at that commit. The safest way is a new branch: git branch rescue, and the ID. A branch keeps the commit alive.

[ pause ]

Three common rescues. You ran git reset, hard, and lost commits: the line just before the reset is where you were. Git reset, hard, HEAD at one, goes back.

You deleted a branch. Git printed the ID of its tip when you did. If you missed it, the reflog still has the commits. Make the branch again, from that ID.

A rebase went wrong. Git wrote ORIG HEAD just before. Git reset, hard, ORIG HEAD, and you're back.

A dropped stash has the same trick. Git stash drop prints an ID. Git stash apply, with that ID, gets the work back. If you lost it, git fsck lists commits nothing points to.

[ pause ]

Now the limits. Only committed work comes back. Edits you never saved with Git are gone. The reflog is local: it's never pushed, and a clone starts empty. And it expires. Git cleans old lines on a schedule, so a rescue is a same-week job.

One tip about quotes. Write HEAD at one with single quotes, so every shell reads it as plain text.

Try it now. Lose a commit on purpose, and find it again.

</details>
