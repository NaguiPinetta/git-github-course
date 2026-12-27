# Lesson 2.4 · Merging basics

**Covers:** bringing one branch's work into another with `git merge <branch>`, run from the branch that receives the work; the two basic results, a fast-forward and a merge commit; recognising a merge conflict and backing out with `git merge --abort`. **Does not cover:** the full story of fast-forward and non-fast-forward merges (Lesson [4.1](../m04-merge-strategies-and-conflicts/4-1-fast-forward-and-non-fast-forward-merges.md)), resolving a conflict (Lesson [4.4](../m04-merge-strategies-and-conflicts/4-4-handling-conflicts.md)), rebase and squash as other ways to combine work (Lessons [4.2](../m04-merge-strategies-and-conflicts/4-2-rebase.md) and [4.3](../m04-merge-strategies-and-conflicts/4-3-squash.md)), or merging on GitHub with a pull request (Module [6](../m06-collaborating-on-github/README.md)).

## 1 · The idea

Think of two people writing chapters of the same book on separate copies. When both are done, someone has to combine the chapters into the master copy. That is a **merge**: taking the work of one branch and adding it to another.

In Git you always merge **into the branch you are standing on**. So the first step is to switch to the branch that should receive the work, and the second step is to name the branch that holds it:

```bash
git switch main
git merge new-menu
```

This reads: "I am on `main`; bring `new-menu` into it." The branch `new-menu` is not changed. Only `main` moves.

There are two basic results, and Git picks the right one for you.

**1. Fast-forward.** If `main` has had no new commits since `new-menu` branched off, then `new-menu` is simply ahead of `main` on the same line. Git has nothing to combine. It just moves the `main` label forward to the same commit. No new commit is created, and the history stays a straight line. In the output you see the word `Fast-forward`.

**2. Merge commit.** If both branches have new commits, the history has split into two lines. Git combines the two lines and records the result as a **merge commit**: a commit with two parents, one for each line that came together. Git writes a message for it, usually "Merge branch 'add-parking'". In a text drawing, the lines split and join again:

```
*   a1b2c3d (HEAD -> main) Merge branch 'add-parking'
|\
| * b2c3d4e (add-parking) Add parking info
* | c3d4e5f Move retro time
|/
* d4e5f6a Draft new menu
```

If your editor opens asking for a merge message, the proposed text is fine: save and close it. Adding `--no-edit` to the command skips that step.

After a merge, the other branch label is still there. It now points at a commit that is part of `main`'s history, so `git branch --merged` lists it and `git branch -d` will accept it (Lesson [2.3](2-3-renaming-and-deleting-branches.md)).

When is the choice not automatic? Lesson [4.1](../m04-merge-strategies-and-conflicts/4-1-fast-forward-and-non-fast-forward-merges.md) shows how to ask for a merge commit even when a fast-forward is possible, and why teams care.

**A merge conflict.** Usually Git combines changes by itself, because the two branches touched different files or different parts of a file. A **conflict** happens when both branches changed the same lines in different ways. Git cannot guess which version you want, so it stops halfway and asks you. You recognise it by:

- the output says `CONFLICT (content): Merge conflict in <file>` and `Automatic merge failed`;
- `git status` says `You have unmerged paths` and lists the file as `both modified`; in the short form it shows `UU`;
- the file itself now contains marker lines: `<<<<<<<`, `=======` and `>>>>>>>`, with both versions between them.

A conflict is normal and not a sign that anything is broken. How to resolve one is Lesson [4.4](../m04-merge-strategies-and-conflicts/4-4-handling-conflicts.md). For now, one command matters: `git merge --abort` returns everything to the state before you started the merge. It is always safe when a merge has stopped on a conflict.

## 2 · Why it matters

- **Merging is how separate work becomes shared work.** Everything you build on branches has to reach the main line this way, by the command or by a pull request on GitHub.
- **Knowing which branch you are on prevents backwards merges.** `git merge new-menu` on the wrong branch puts the main line's work into your feature branch instead.
- **Recognising a conflict calmly saves time.** A conflict is a question from Git, not damage. `git merge --abort` gives you a way out at any time before you finish.
- **The shape of the history depends on how you merge.** A straight line, or lines that split and join, is a team choice you will make in Module 4.

## 3 · Try it

Twenty minutes. Use the `branches` repository from Lesson [2.3](2-3-renaming-and-deleting-branches.md) in `~/git-practice/branches`. If you do not have it, or you deleted `new-menu`, build a fresh copy in another folder:

```bash
PRACTICE_ROOT=~/git-practice/round2 bash ~/git-github-course/practice/m02-branches.sh
```

Then use `~/git-practice/round2/branches` instead of `~/git-practice/branches` in step 1. If `add-retro` is still there, leave it; the steps work either way.

1. Look at the starting point. `new-menu` has a commit that `main` does not:

```bash
cd ~/git-practice/branches
git switch main
git log --oneline --graph --all
git branch --merged
```

2. Merge `new-menu` into `main`:

```bash
git merge new-menu
git log --oneline --graph --all
git branch --merged
```

3. Make a branch and a main-line commit that each add something, so the history splits:

```bash
git switch -c add-parking
echo "Parking: lot B" > parking.md
git add parking.md
git commit -m "Add parking info"
git switch main
echo "- Retro moved to 15:00" >> retro.md
git commit -am "Move retro time"
git log --oneline --graph --all
```

4. Merge the branch whose work is on a different line:

```bash
git merge --no-edit add-parking
git log --oneline --graph --all
```

5. Now cause a conflict. Both branches add a different parking line at the end of `notes.md`:

```bash
git switch -c park-a
echo "- Parking in lot A" >> notes.md
git commit -am "Park in lot A"
git switch main
echo "- Parking in lot B" >> notes.md
git commit -am "Park in lot B"
git merge --no-edit park-a
git status --short
cat notes.md
```

6. Back out:

```bash
git merge --abort
git status
cat notes.md
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 2.4`. It looks at `~/git-practice/branches` and says which steps are done. If you used another folder, add `--dir ~/git-practice/round2/branches`.

**What you should see:** (1) `* main` for `--merged`, plus `add-retro` if you still have it; `new-menu` is not listed. The graph shows `new-menu` above `(HEAD -> main)`. (2) `Updating <id>..<id>`, then `Fast-forward`, then `menu.md | 1 +` and `1 file changed, 1 insertion(+)`. In the graph, `(HEAD -> main, new-menu)` now sit on the same, top commit and the history is unchanged otherwise. `new-menu` now appears in `--merged`. (3) After the commits the graph shows two lines leaving the same commit: `(add-parking)` on one, `(HEAD -> main)` on the other. (4) `Merge made by the 'ort' strategy.` (the wording may differ in your Git), then `parking.md | 1 +`. The graph now has a merge commit at the top, `(HEAD -> main) Merge branch 'add-parking'`, with the two lines joining below it. (5) `Auto-merging notes.md`, then `CONFLICT (content): Merge conflict in notes.md`, then `Automatic merge failed; fix conflicts and then commit the result.` The short status shows `UU notes.md`. `notes.md` contains the line `<<<<<<< HEAD`, your lot B line, `=======`, the lot A line, and `>>>>>>> park-a`. (6) `git merge --abort` prints nothing. `git status` says `nothing to commit, working tree clean`, and `notes.md` no longer has markers: only the lot B line remains, because that is what `main` had before the merge.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read.

```bash
git log --oneline --graph --all -30
git log --merges --oneline -10
```

- Do you see merge commits in your history (`Merge branch ...` or `Merge pull request ...`)? Does the history look like one straight line, or like lines that split and join?
- On a recent merge commit, run `git show --stat <id>`: how many branches came together, and what changed?

Do not merge anything in the real repository to practise. If you have to merge for real, check `git status` and your current branch first, and make sure you understand what is shared with others (Module [3](../m03-remotes/README.md)).

Questions to bring to the team:

- Do we want a straight history or merge commits? (This is decided in Lesson [4.6](../m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md); note your first guess.)
- Who may merge into the main line, and does the merge need a review first?

## 5 · Check yourself

1. Which branch do you stand on when you run `git merge new-menu`? **The branch that should receive the work, for example `main`.**
2. What is a fast-forward merge? **The receiving branch has no new commits, so Git only moves its label forward; no new commit is made.**
3. What is a merge commit? **A commit with two parents that joins two lines of history, created when both branches have new commits.**
4. How do you recognise a conflict? **The output says `CONFLICT` and `Automatic merge failed`, `git status` lists the file as `both modified` (`UU`), and the file contains `<<<<<<<` markers.**
5. How do you give up a merge that stopped on a conflict? **`git merge --abort` returns to the state before the merge.**

## 6 · Playbook note

In section 2 of your team Git playbook, write one line: may anyone commit directly to the main line, or must work arrive by a merge from another branch? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-merge` manual page.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 3, "Git Branching: Basic Branching and Merging".
- roadmap.sh, "Git and GitHub": topic name "Merging" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Two people write chapters of the same book on separate copies. When both finish, somebody has to combine them into the master copy. That's a merge: taking the work of one branch and adding it to another.

In Git you always merge into the branch you're standing on. So first you switch to the branch that should receive the work. Then you name the branch that holds it. Git switch main. Git merge new-menu. That reads: I'm on main, bring new-menu into it. New-menu doesn't change. Only main moves.

[ pause ]

There are two basic results, and Git chooses for you.

The first is a fast-forward. If main has no new commits since new-menu branched off, then new-menu is just ahead on the same line. Git has nothing to combine. It moves the main label forward. No new commit. The history stays a straight line.

The second is a merge commit. If both branches have new commits, the history has split into two lines. Git joins them and records the result as a merge commit, a commit with two parents. In the graph, the lines split and join again.

Lesson four point one goes deeper on when each happens, and why teams care.

[ pause ]

Then there's the conflict. Usually Git combines changes alone, because the branches touched different files, or different parts of a file. A conflict happens when both changed the same lines in different ways. Git can't guess, so it stops and asks.

You recognise it three ways. The output says CONFLICT and automatic merge failed. Git status says both modified. And the file contains marker lines: less-than signs, equals signs, greater-than signs, with both versions in between.

It's normal. It isn't damage. How to resolve it is lesson four point four. For now, remember one command: git merge dash dash abort. It puts everything back as it was before the merge. 

One last tip: before every merge, run git status and check the branch name. Most merge mistakes are made on the wrong branch, and a quick look costs nothing.

Try it in the practice repo. Do one fast-forward, one merge commit, and then one conflict that you abort.

</details>
