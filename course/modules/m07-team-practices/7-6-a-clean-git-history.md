# Lesson 7.6 · A clean Git history

**Covers:** why a history is a document that people read; fixup commits made with `git commit --fixup` and folded in with `git rebase --autosquash`; squashing the last few commits with `git reset --soft`; squash on merge as the alternative; keeping "wip" commits out of `main`. **Does not cover:** interactive rebase in depth, with its reorder, reword and drop commands (Lesson [9.6](../m09-history-undo-and-rewriting/9-6-amend-and-interactive-rebase.md)), the squash merge itself and how to choose a strategy (Lessons [4.3](../m04-merge-strategies-and-conflicts/4-3-squash.md) and [4.6](../m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md)), pushing a rewritten branch (Lesson [9.7](../m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md)), or getting back a lost commit (Lesson [13.1](../m13-advanced-git/13-1-reflog-getting-work-back.md)).

## 1 · The idea

Think of a lab notebook and a pile of scribbled scrap paper. While you work, the scrap paper is useful: crossed-out numbers, half sentences, "try this?". When the experiment is done, you write a clean entry in the notebook. Nobody wants the scrap paper in the archive.

A Git history can be both. While you work on a branch, commits like "wip", "fix typo" or "oops" are your scrap paper: quick, local and useful. But the history of `main` is read by teammates, by reviewers, by whoever hunts a bug months later with `git log` and `git blame`. It should read like the notebook: **each commit one meaningful step, with a clear message** (Lesson [1.3](../m01-repository-basics/1-3-committing-changes-well.md) and Lesson [7.1](7-1-commit-messages.md)). So the rule is: commit as messily as you like on your own branch, and tidy up **before** the work goes into `main`.

Three ways to tidy up, from lightest to heaviest:

**1. Fixup commits and autosquash.** You notice a mistake in an earlier commit of your branch. Fix the file, stage it, and make a commit that names the one it belongs to:

```bash
git commit --fixup <commit>
```

Git writes a commit whose subject starts with `fixup!` and the subject of the target. Later, one command folds every fixup into its target and removes the extra commits:

```bash
git rebase -i --autosquash main
```

The `-i` makes Git show a to-do list of commits in your editor, with each fixup moved under its target. To accept the list as it is, without opening an editor, set the editor to `true` for this one command: `git -c sequence.editor=true rebase -i --autosquash main`. Recent Git versions also accept `git rebase --autosquash main` without `-i`. The word after `rebase` is the branch your work started from.

**2. Squash the last few commits into one.** If the last three commits are all "wip" for one thing, `git reset --soft HEAD~3` moves the branch label back three commits but keeps all the changes staged. One new `git commit` then writes a single, well-named commit with the combined result. (More on `reset` in Lesson [9.5](../m09-history-undo-and-rewriting/9-5-git-reset-soft-mixed-and-hard.md).)

**3. Squash on merge.** On GitHub, the team can merge a pull request with **squash**: all the branch's commits become one commit on `main`, with the pull request title as its subject (Lesson [4.3](../m04-merge-strategies-and-conflicts/4-3-squash.md)). Then nobody has to tidy the branch by hand. The cost is that the individual steps are gone from `main`.

**A warning.** Autosquash and `reset` **rewrite history**: the commits get new IDs. That is fine on a branch that only you have, before anyone else builds on it. If you already pushed the branch, rewriting means you have to push with force (Lesson [9.7](../m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md)), and that must be agreed with the team, and used as `--force-with-lease`. Never rewrite `main`.

**Rules for `main`.** Whatever you choose, write down: no "wip", "fix" or "oops" subjects on `main`; each commit builds and passes the checks; each message follows the team's rule.

## 2 · Why it matters

- **A clean history can be read.** `git log --oneline` on `main` tells the story of the project, not of everyone's afternoon.
- **It makes bugs easier to find and changes easier to undo.** One commit per meaningful step can be reverted alone (Lesson [9.4](../m09-history-undo-and-rewriting/9-4-undoing-with-git-revert.md)), and tools like `git bisect` (Lesson [13.2](../m13-advanced-git/13-2-bisect-finding-the-commit-that-broke-it.md)) work best when every commit is sound.
- **Fixups keep review honest.** The reviewer sees the finished steps, not your trial and error.
- **You may work messily without guilt.** The tidy-up step makes it safe to commit often.

## 3 · Try it

Twenty minutes. Build a branch full of untidy commits, then clean it.

1. Build the practice repository and look at the branch:

```bash
bash ~/git-github-course/practice/m07-messy-history.sh
cd ~/git-practice/messy
git log --oneline main..HEAD
```

2. The opening hours say "Mondy". Fix the typo and make a fixup for the commit that introduced it:

```bash
echo "Monday to Friday 8:00 to 18:00" > hours.md
git add hours.md
git commit --fixup :/"Add opening hours"
git log --oneline main..HEAD
```

3. Fold the fixup into its target:

```bash
git -c sequence.editor=true rebase -i --autosquash main
git log --oneline main..HEAD
cat hours.md
```

4. The last three commits (`wip`, `fix typo`, `wip`) are all about the menu. Squash them into one:

```bash
git reset --soft HEAD~3
git status --short
git commit -m "Add tea, cake and juice to the menu" -m "Prices come from the new supplier list."
git log --oneline main..HEAD
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 7.6`. It looks at `~/git-practice/messy`: the branch has no `fixup!`, `wip` or `fix typo` commits, the typo is fixed inside the "Add opening hours" commit, and the menu still holds coffee, tea, cake and juice.

**What you should see:** (1) Five commits, newest first: `wip`, `fix typo`, `wip`, `Add opening hours`, `Add menu page` (the IDs in front of each differ). (2) `fixup! Add opening hours` is now the newest of six commits. (3) A line such as `Successfully rebased and updated refs/heads/feature/12-menu-page.` Then five commits again: the fixup is gone, the IDs of `Add opening hours` and everything after it have changed, and `hours.md` reads `Monday to Friday 8:00 to 18:00`. (4) `git status --short` shows `M  menu.md` (staged), the commit prints `1 file changed, 3 insertions(+)`, and the last log shows three commits: `Add tea, cake and juice to the menu`, `Add opening hours`, `Add menu page`.

If a step goes wrong, do not panic: the old commits are still in the reflog (Lesson [13.1](../m13-advanced-git/13-1-reflog-getting-work-back.md)), and you can build the practice repo again in another folder with `PRACTICE_ROOT=~/git-practice/round2`.

## 4 · In your repo

Read your history with a reader's eyes. These commands only read.

```bash
git log --oneline -30
git log --oneline --grep="wip" --grep="fixup" --grep="oops" -i
```

- How many of the last thirty commits on the main line say only "wip", "fix", "update" or "oops"?
- If your team squashes on merge, does every squash commit have a good subject? (GitHub proposes the pull request title.)
- Which setting does your repository use for merging pull requests? Lesson [4.6](../m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md) helps you read it.

Questions to bring to the team:

- Do we tidy branches by hand, squash on merge, or both?
- Who may rewrite a branch after it has been pushed, and how do we tell the others?
- Which words are banned from subjects on `main` ("wip", "oops", "fix")?

## 5 · Check yourself

1. What does `git commit --fixup <commit>` make? **A new commit whose subject starts with `fixup!` and the subject of the target commit.**
2. How do you fold fixups into their targets? **`git rebase -i --autosquash <base>`, for example `git rebase -i --autosquash main`.**
3. What does `git reset --soft HEAD~3` do? **Moves the branch back three commits but keeps their changes staged, ready for one new commit.**
4. Why is rewriting a pushed branch risky? **Commits get new IDs, so others who have the old ones are left out of step; pushing needs force and the team's agreement.**
5. What is the alternative to tidying by hand? **Squash on merge: GitHub turns the whole pull request into one commit on `main`.**

## 6 · Playbook note

In section 7 of your team Git playbook, write how the team keeps `main` clean: squash on merge, tidy by hand with fixups, or both; and which subjects are not allowed on `main`. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-commit` (the `--fixup` option), `git-rebase` (the `--autosquash` option) and `git-reset` manual pages.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 7, "Git Tools", the section on rewriting history.
- roadmap.sh, "Git and GitHub": topic name "A clean Git history" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a lab notebook and a pile of scrap paper. While you work, the scrap paper is useful. Crossed-out numbers, half sentences. When the experiment is done, you write a clean entry in the notebook. Nobody wants the scrap paper in the archive.

Your branch is the scrap paper. Commits called wip, fix typo, oops: that's fine, they're quick, local and useful. But the history of main is read by teammates and by whoever hunts a bug months later. It should read like the notebook. Each commit, one meaningful step, with a clear message.

So the rule is: be messy on your branch, tidy before it goes into main.

Three ways to tidy.

One. Fixup. You spot a mistake in an earlier commit. Fix the file, stage it, and run git commit dash dash fixup with the commit. Later, git rebase dash i dash dash autosquash and the base branch folds every fixup into its target.

[ pause ]

Two. The last few commits are all wip for one thing. Git reset dash dash soft, head tilde three, keeps the changes staged. One new commit, with a proper message.

Three. Squash on merge. GitHub turns the whole pull request into one commit on main. Nobody tidies by hand. The cost: the small steps are gone from main.

One warning. Fixup and reset rewrite history. New IDs. Fine on a branch only you have. After you've pushed, it needs a force push, and the team must agree. And never rewrite main.

[ pause ]

Try it. Build the messy branch, make a fixup, autosquash it, and squash the last three commits. Then read the last thirty commits of your real main line. How many say just wip?

</details>
