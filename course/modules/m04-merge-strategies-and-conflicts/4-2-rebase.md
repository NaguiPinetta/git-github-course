# Lesson 4.2 · Rebase

**Covers:** what rebase does (replaying your commits on top of a new base); `git rebase main` from a feature branch; why the replayed commits get new IDs; the golden rule about commits other people already have; `--continue` and `--abort`. **Does not cover:** merging without rewriting (Lesson [4.1](4-1-fast-forward-and-non-fast-forward-merges.md)), squashing (Lesson [4.3](4-3-squash.md)), resolving the conflicts a rebase can stop on (Lesson [4.4](4-4-handling-conflicts.md)), interactive rebase (Lesson [9.6](../m09-history-undo-and-rewriting/9-6-amend-and-interactive-rebase.md)), or pushing rewritten history (Lesson [9.7](../m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md)).

## 1 · The idea

Imagine you wrote a chapter based on page 10 of a shared manuscript. While you were writing, the editor changed page 10. You have two choices. You can staple your chapter to the new page and add a note saying "these two were joined". That is a merge. Or you can retype your chapter on top of the new page, so it looks as if you had started after the editor finished. That is a **rebase**: it takes the commits of your branch and replays them on top of a different **base**, the commit your branch grows from.

Here is a branch `parking` that split from `main`, which then moved on:

```
* 2b1e3a8 (main) Add lunch time
| * ed58054 (parking) Add parking tip
| * cbefc41 Add parking info
|/
* f39ab54 Add stand-up time
```

You stand on the feature branch and name the new base:

```bash
git switch parking
git rebase main
```

This reads: "take my commits that `main` does not have, and replay them on top of `main`". Git sets them aside, moves the branch to the tip of `main`, and applies them one by one:

```
* e9e858b (parking) Add parking tip
* 7128e40 Add parking info
* 2b1e3a8 (main) Add lunch time
* f39ab54 Add stand-up time
```

Two things to notice.

**The history is a straight line.** Nothing marks that there was ever a split. A later `git merge parking` into `main` is a fast-forward (Lesson 4.1): no merge commit.

**The commits have new IDs.** A commit's ID is calculated from its content, its message, its date and **its parent**. Replaying "Add parking info" on a different parent produces a different commit, with another ID, even though the change is the same. The old commits are not erased at once: they stay in Git's safety net, the reflog (Lesson [13.1](../m13-advanced-git/13-1-reflog-getting-work-back.md)), for a while. Rebase is therefore a **rewrite of history**, in a small and local way.

**The golden rule: do not rebase commits that other people already have.** If a colleague has based work on your old commits and you replace them with new ones, their history and yours no longer agree. Cleaning that up costs time and sometimes lost work. Rebasing your own branch that nobody else has pulled is fine. Rebasing `main`, or a branch someone else works on, is not. This rule matters most once commits are pushed: pushing rewritten history needs force and is the subject of Lesson 9.7.

**When the replay stops.** If one of your commits changes the same lines as a commit on the new base, Git cannot replay it by itself and stops in the middle of the rebase. Git is waiting for you. You have three options:

- fix the files, `git add` them and run **`git rebase --continue`** (Lesson 4.4 shows how);
- **`git rebase --skip`** drops the commit being replayed;
- **`git rebase --abort`** puts the branch back exactly as it was before you started. It is always safe.

## 2 · Why it matters

- **It gives a straight history.** No merge commits, no crossing lines: `git log` reads like a story told in order.
- **It keeps a branch up to date.** Rebasing onto the latest `main` before you finish makes your branch behave as if you had started today.
- **It changes commit IDs.** Anything that points to the old IDs (a pull request discussion, a note in a ticket) may lose its anchor.
- **It can hurt a team if misused.** Knowing the golden rule is what separates a useful tool from a source of confusion.

## 3 · Try it

Twenty minutes. Build a fresh practice repository:

```bash
bash ~/git-github-course/practice/m04-diverged.sh rebase-practice
cd ~/git-practice/rebase-practice
```

1. Look at the split, and write down the two IDs of the `parking` commits:

```bash
git switch parking
git log --oneline --graph --all
```

2. Rebase `parking` onto `main`, then look again:

```bash
git rebase main
git log --oneline --graph --all
```

3. Compare the IDs with step 1. Then bring the branch into `main`:

```bash
git switch main
git merge parking
git log --oneline --graph
```

4. Check that no rebase is left half-done:

```bash
git status
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 4.2`. It looks at `~/git-practice/rebase-practice`: that `parking` now sits on top of `main`'s commit, that the history has no merge commit, and that `main` contains the parking commits.

**What you should see:** (1) The graph shows two lines leaving `Add stand-up time`: `Add lunch time` on `main` and the two parking commits. (2) `Successfully rebased and updated refs/heads/parking.` (the line `Rebasing (1/2)` is drawn over itself while it runs). The graph is now one straight line: `Add parking tip`, `Add parking info`, `Add lunch time`, `Add stand-up time`, `Add team notes`. (3) The two parking commits have different IDs from step 1, although their messages are the same. `git merge parking` prints `Updating <id>..<id>` and `Fast-forward`; the graph is still a straight line and `main` and `parking` point at the same commit. (4) `On branch main` and `nothing to commit, working tree clean`; there is no "rebase in progress" message.

## 4 · In your repo

Read-only commands first.

```bash
git log --oneline --graph --all -30
git branch -vv
git config --get pull.rebase
```

- Which of your branches have a remote copy (the `[origin/...]` part in `git branch -vv`)? Those commits may be on other people's machines. The golden rule applies to them.
- Does your history show merge commits only to bring `main` into feature branches ("Merge branch 'main' into ...")? That is the noise a rebase onto `main` avoids.

Do not rebase a shared branch to try it out. Practise on the repository of this lesson. Rebasing your own, unpushed branch at work is fine once you have done it here.

Questions to bring to the team:

- Is it acceptable to rebase your own branch before a pull request? After it has been pushed?
- Who may rebase `main` or a shared branch? (A common answer: nobody.)

## 5 · Check yourself

1. What does `git rebase main` do from a feature branch? **It replays the branch's commits on top of the latest `main`, so the branch looks as if it started from there.**
2. Why do the commits get new IDs? **An ID depends on the commit's parent as well as its content; the replayed commits have a new parent.**
3. What is the golden rule of rebase? **Do not rebase commits that other people already have.**
4. How do you give up a rebase that stopped halfway? **`git rebase --abort` returns the branch to how it was before.**
5. After a rebase, what does merging the branch into `main` do? **It fast-forwards, because the branch is already on top of `main`: no merge commit.**

## 6 · Playbook note

In section 4 of your team Git playbook, write one line: who may rebase what? For example "anyone may rebase their own unpushed branch; nobody rebases `main` or a branch others work on". Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-rebase` manual page.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 3, "Git Branching: Rebasing".
- roadmap.sh, "Git and GitHub": topic name "Rebase" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You wrote a chapter based on page ten of a shared manuscript. While you were writing, the editor changed page ten. You can staple your chapter to the new page with a note: these two were joined. That's a merge. Or you can retype your chapter on top of the new page, so it looks as if you started after the editor finished. That's a rebase.

A rebase takes the commits of your branch and replays them on top of a different base.

[ pause ]

You stand on the feature branch and type: git rebase main. Read it as: take my commits that main doesn't have, and replay them on top of main. Git sets them aside, moves your branch to the tip of main, and applies them one by one.

Two things change. First, the history becomes a straight line. Nothing shows that there was ever a split. A later merge into main is a fast-forward.

Second, the commits get new IDs. An ID is calculated from the content, the message, the date and the parent. Same change, different parent, different commit. That's why rebase is a rewrite of history, even if a small one.

[ pause ]

Which brings us to the golden rule. Don't rebase commits that other people already have. If a colleague built on your old commits and you replace them, your histories no longer agree, and untangling that costs time. Your own branch, that nobody has pulled? Fine. Main, or someone else's branch? No.

And if the replay stops, because one of your commits touches the same lines as the new base, you're not stuck. Fix the files, git add, and git rebase dash dash continue. Or git rebase dash dash abort, which puts everything back as it was. Abort is always safe.

Pushing rewritten history is its own lesson, later in the course. For now, practise on the practice repo. Rebase the parking branch onto main, compare the IDs, and merge it as a fast-forward.

</details>
