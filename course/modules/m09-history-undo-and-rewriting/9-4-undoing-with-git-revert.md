# Lesson 9.4 · Undoing with git revert

**Covers:** undoing a commit by adding a new commit that cancels it (`git revert`); reverting several commits and collecting them into one with `--no-commit`; reverting a merge commit with `-m 1`, and why the branch cannot simply be merged again afterwards; why revert is the safe undo on a branch other people use. **Does not cover:** moving a branch back with `git reset` (Lesson [9.5](9-5-git-reset-soft-mixed-and-hard.md)), rewriting history (Lessons [9.6](9-6-amend-and-interactive-rebase.md) and [9.7](9-7-rewriting-shared-history-and-pushing-with-force.md)), getting back lost commits (Lesson [13.1](../m13-advanced-git/13-1-reflog-getting-work-back.md)), or the merge methods themselves (Module 4).

## 1 · The idea

Think of a bank statement. If a payment was wrong, the bank does not erase the line. It adds a new line that cancels it. Both lines stay, and anyone reading the statement can follow what happened and when.

**`git revert <commit>`** does the same. It looks at what the chosen commit changed and makes a **new commit that changes it back**. The old commit stays in the history, exactly as it was. Nothing is rewritten, so no one else's copy is put out of step.

```bash
git revert --no-edit :/"Set coffee price to zero"
```

The new commit's message starts with `Revert` and the original subject, and records the full ID of the commit it undoes:

```
Revert "Set coffee price to zero"

This reverts commit cde5261e504a1983e005c2c66b896947944d485b.
```

Without `--no-edit`, Git opens your editor so you can add a reason ("why are we undoing this?"). Write one: the next reader will want it.

**Why it is the safe undo.** Other tools move a branch backwards and drop commits (Lessons 9.5 to 9.7). On a branch that teammates already have, that causes trouble. A revert only adds. You can push it like any commit, and everyone's next `git pull` just receives it.

**Several commits.** Name them all, newest first is safest: `git revert <c> <b> <a>`. A range `A..B` (Lesson 9.3) reverts every commit in it, newest first. By default each one gets its own revert commit. If you want them as one commit, add `--no-commit` (`-n`): Git applies the undoing to your working directory and staging area and stops, so you can check it and write one commit yourself.

```bash
git revert --no-commit :/"Add lunch note" :/"Add parking note"
git commit -m "Revert the lunch and parking notes"
```

**Reverting a merge.** A merge commit has two parents (Lesson 9.1), so "change it back" is ambiguous: back to which side? You must say, with `-m` and a number. `-m 1` means "keep the first parent's side": undo everything the merged branch brought in, and keep `main` as it was. That is almost always what you want.

```bash
git revert -m 1 prices-merged
```

Without `-m`, Git stops with `error: commit ... is a merge but no -m option was given.`

**The catch with re-merging.** Revert undoes the *changes*, but the branch's commits are still in the history, and Git remembers that they were merged. If you merge the same branch again, Git says "Already up to date" and brings in nothing. If you first add a fix to the branch, Git merges only the new commit: the old changes still stay out. Two ways out:

- **Revert the revert.** `git revert <the revert commit>` puts the changes back (recent Git titles the new commit `Reapply "..."`). Then add your fixes on the branch and merge again.
- **Make a new branch** with the fixed work, so the merge contains commits Git has not seen.

If a revert hits a conflict, fix the files and `git revert --continue`, or give up with `git revert --abort`.

## 2 · Why it matters

- **It is safe on shared branches.** Nobody has to repair their copy. This is the undo to use on `main`.
- **The history stays honest.** A reader can see the mistake, the fix and the reason.
- **One commit per change makes it easy.** Small, focused commits (Lesson [1.3](../m01-repository-basics/1-3-committing-changes-well.md)) can be reverted alone. A big mixed commit cannot.
- **Merge reverts surprise people.** Knowing the `-m 1` rule and the re-merge catch saves an afternoon.

## 3 · Try it

Twenty minutes in your practice folder. In this history the commit "Set coffee price to zero" is a mistake, and the merge of `feature/prices` has to come out too.

1. Build the practice repository and look at the newest commits:

```bash
bash ~/git-github-course/practice/m09-history.sh revert-lab
cd ~/git-practice/revert-lab
git log --oneline -4
cat prices.md
```

2. Revert the bad commit:

```bash
git revert --no-edit :/"Set coffee price to zero"
git log -1
cat prices.md
```

3. Try to revert the merge commit, then do it properly. The tag `prices-merged` marks it:

```bash
git revert --no-edit prices-merged
git revert -m 1 --no-edit prices-merged
ls
```

4. Merge the branch again and see what Git says:

```bash
git merge feature/prices
```

5. Revert two small commits as one:

```bash
git revert --no-commit :/"Add lunch note" :/"Add parking note"
git status --short
git commit -m "Revert the lunch and parking notes"
git log --oneline -4
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 9.4`. It looks at `~/git-practice/revert-lab`: the bad commit and the merge are reverted by revert commits that name them, the lunch and parking notes are gone through one commit, and exactly three new commits were added.

**What you should see:** (1) The commits `Add lunch note`, `Set coffee price to zero`, `Merge branch 'feature/prices'` and `Add parking note`; `prices.md` says `Coffee: 0.00` and `Tea: 3.00`. (2) A line such as `[main a407f08] Revert "Set coffee price to zero"`; the log entry shows the `This reverts commit` line with the full ID; `prices.md` says `Coffee: 3.50` again. Your IDs will differ. (3) The first command prints `error: commit ... is a merge but no -m option was given.` and `fatal: revert failed`. The second prints `Revert "Merge branch 'feature/prices'"` and `delete mode 100644 prices.md`; `ls` no longer lists `prices.md`. (4) `Already up to date.` (5) No output from the first command, then `D  lunch.md` and `D  parking.md` (the staged deletions) and a commit with `2 files changed, 2 deletions(-)`. The last log shows your new commit on top of `Revert "Merge branch 'feature/prices'"` and `Revert "Set coffee price to zero"`; the two original commits are still below them.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read.

```bash
git log --oneline --grep="^Revert" -10
git log --oneline --merges -10
```

- Has your team reverted anything before? Does the message say why?
- Look at the last merge commits. If you had to undo one, would `-m 1` be the right side? (The first parent is the branch you merged into.)
- Revert commits on a shared branch are normal. Agree with your team who may make one, and whether it needs a pull request.

Questions to bring to the team:

- When something bad lands on `main`, do we revert first and fix later, or fix forward?
- Who may push a revert straight to `main`, and who must open a pull request for it?

## 5 · Check yourself

1. What does `git revert <commit>` do? **It adds a new commit that undoes the changes of that commit; the original stays in the history.**
2. Why is revert safe on a shared branch? **It only adds a commit, so nobody's copy of the history is put out of step.**
3. What do you add to revert a merge commit, and what does it mean? **`-m 1`: keep the first parent's side and undo what the merged branch brought in.**
4. What happens if you merge a branch again after its merge was reverted? **Git says "Already up to date": the old commits count as merged. Revert the revert, or use a new branch.**
5. How do you undo several commits with one new commit? **`git revert --no-commit` on each, then one `git commit`.**

## 6 · Playbook note

In section 9 of your team Git playbook, write one line: when a bad change reaches `main`, do we revert it, and who is allowed to push the revert? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-revert` manual page, and the "How to revert a faulty merge" howto in the Git documentation.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 7, "Git Tools", the section on undoing things.
- roadmap.sh, "Git and GitHub": topic name "Undoing with git revert" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a bank statement. If a payment was wrong, the bank doesn't erase the line. It adds a new line that cancels it. Both lines stay. Anyone can follow what happened.

Git revert does the same thing. You name a commit. Git makes a new commit that changes it back. The old commit stays in the history, exactly as it was.

The message starts with Revert, then the old subject, and it records the full ID of the commit it undoes. Add a reason. The next reader will want to know why.

[ pause ]

Why is this the safe undo? Because nothing is rewritten. On a branch your teammates already have, moving history backwards causes trouble. A revert only adds. You push it like any commit, and everyone's next pull simply receives it.

You can revert several commits. Name them, or use a range. Each gets its own revert commit. If you want one commit for all of them, add dash dash no commit. Git does the work, stops, and lets you write the single commit yourself.

[ pause ]

Now a merge commit. It has two parents. So change it back to what? You must say. Dash m, one. It means: keep the first parent's side. Undo everything the merged branch brought in, and keep main as it was. Without it, Git says: this is a merge but no dash m option was given.

And here is the catch. Revert undoes the changes. But Git still remembers the branch's commits were merged. Merge the branch again, and Git says: already up to date. Nothing comes in.

Two ways out. Revert the revert, which puts the changes back. Or start a new branch with the fixed work.

So: revert adds an undo. It is safe on shared branches. For merges, say dash m one. And if you plan to bring the feature back, remember the catch.

Try it now. Revert a bad commit, then a merge, and see what Git says when you merge again.

In short: on a shared branch, add, don't erase. Revert is the undo you can always push.

</details>
