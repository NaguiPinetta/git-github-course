# Lesson 4.3 · Squash

**Covers:** `git merge --squash` followed by a commit; what a squash keeps and what it throws away; squash-and-merge on GitHub as the same idea; why a squashed branch looks "not merged" to Git. **Does not cover:** merge commits and fast-forward (Lesson [4.1](4-1-fast-forward-and-non-fast-forward-merges.md)), rebase (Lesson [4.2](4-2-rebase.md)), merging pull requests on GitHub in full (Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md)), or squashing commits one by one with interactive rebase (Lesson [9.6](../m09-history-undo-and-rewriting/9-6-amend-and-interactive-rebase.md)).

## 1 · The idea

Think of a messy draft: ten pages of crossed-out lines, arrows and notes. Before you hand it in, you copy out a clean version of the final result. The reader gets the result in one page; your drafts stay in your drawer. That is a **squash**: the many commits of a branch are folded into **one new commit** on the target branch.

```bash
git switch main
git merge --squash parking
git commit -m "Add parking info and tip"
```

`git merge --squash parking` takes the total change that `parking` made and puts it into your working directory and staging area, as if you had made it by hand. It does **not** commit, and it does **not** record `parking` as a parent. You write the commit yourself, with your own message. Git says: `Squash commit -- not updating HEAD`.

The result in the history:

```
* 32288ab (HEAD -> main) Add parking info and tip
* 3d588a9 Add lunch time
| * 40b799a (parking) Add parking tip
| * 9b68e19 Add parking info
|/
* c317264 Add stand-up time
```

The `parking` branch is still drawn on the side, with its two original commits. `main` has one commit with the same content, and that commit has **one parent** only. There is no merge commit and no line joining the two.

**What you gain:**

- A short, clean main line: one commit per piece of work.
- The messy commits ("fix typo", "oops", "try again") never reach the main line.
- Undoing the piece of work later is one `git revert` of one commit.

**What you lose:**

- The step-by-step story of how the work was done. Someone looking for the commit that caused a bug sees a large commit, not a small one (Lesson [13.2](../m13-advanced-git/13-2-bisect-finding-the-commit-that-broke-it.md) shows why small commits help).
- Authorship detail: the squash commit has one author (the person who commits it). Good tools add the others as co-authors; plain `git merge --squash` does not.
- The link between the branch and `main`. Git does not know the branch was merged. `git branch --merged` does not list it, and `git branch -d parking` refuses with `the branch 'parking' is not fully merged`. You know it is safe; Git cannot tell. Deleting it with `-D` is your decision (Lesson [2.3](../m02-branches/2-3-renaming-and-deleting-branches.md)). Check first.

**Squash on GitHub.** A pull request on GitHub can be merged in three ways: a merge commit, a rebase, or **squash and merge**. The last one does what you just did in the terminal: GitHub folds the whole pull request into one commit on the target branch and proposes a message, which you can edit. Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md) walks through the merge buttons, and Lesson [4.6](4-6-choosing-the-teams-strategy.md) helps a team choose.

## 2 · Why it matters

- **It trades detail for a clean main line.** Whether that is a good trade is a team decision, not a rule of Git.
- **The squash message becomes the history.** A good message says what the whole change does; a copy of "wip, wip, fix" does not help anyone.
- **The branch looks unmerged afterwards.** Without knowing that, you may be afraid to delete it, or you may delete it with `-D` without checking.
- **The same idea is one click on GitHub.** Knowing what the button does helps you decide whether to press it.

## 3 · Try it

Fifteen minutes. Build a fresh practice repository:

```bash
bash ~/git-github-course/practice/m04-diverged.sh squash-practice
cd ~/git-practice/squash-practice
```

1. Look at the two commits on `parking`:

```bash
git log --oneline --graph --all
```

2. Squash the branch into `main`. Look at the status before you commit:

```bash
git switch main
git merge --squash parking
git status --short
```

3. Make the one commit:

```bash
git commit -m "Add parking info and tip"
git log --oneline --graph --all
```

4. Ask Git whether it thinks `parking` is merged:

```bash
git branch --merged
git branch -d parking
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 4.3`. It looks at `~/git-practice/squash-practice`: that `main` has the parking change in one new commit with a single parent, that there is no merge commit, and that the `parking` branch is still there with its two commits.

**What you should see:** (1) The graph shows two commits on `parking`, and `Add lunch time` on top of `main`. (2) `Automatic merge went well; stopped before committing as requested` and `Squash commit -- not updating HEAD`. The short status shows `A  parking.md`: the file is staged, nothing is committed yet. (3) A line like `[main 32288ab] Add parking info and tip`, `1 file changed, 2 insertions(+)`. In the graph, `parking` still hangs on the side with its own two commits, and `main` has one new commit on a straight line, with no join. (4) `git branch --merged` lists only `* main`. `git branch -d parking` prints `error: the branch 'parking' is not fully merged` and a hint about `-D`. Leave the branch in place for now; your IDs will differ from the ones here.

## 4 · In your repo

Read-only commands first.

```bash
git log --oneline -20
git log --oneline --merges -10
```

- Do commit messages in your history look like they were written for the main line ("Add parking info"), or like notes to oneself ("wip", "fix", "again")? Squashing hides the second kind.
- If your repository is on GitHub, open **Settings**, then **General**, and scroll to the **Pull Requests** area. Which merge methods are allowed there? This changes how pull requests are merged for everyone, so only look today.
- Pick one recent change on the main line. If you had to find the single commit that broke something, would you rather have one big commit or its small steps?

Questions to bring to the team:

- Do we want one commit per pull request, or do we want to keep the small steps?
- If we squash, who writes the final message, and what must it contain (for example a ticket number)?

## 5 · Check yourself

1. What does `git merge --squash feature` do? **It puts the total change of `feature` into your working directory and staging area without committing and without recording `feature` as a parent.**
2. What do you have to do after it? **Make the commit yourself with `git commit`, writing the message.**
3. Why does `git branch -d feature` refuse after a squash? **No commit on `main` has the branch's commits as ancestors, so Git cannot tell the work is in; `-D` forces the delete after you checked.**
4. What is lost in a squash? **The small steps and their separate messages and authors; the main line gets one commit.**
5. Which GitHub merge option does the same thing? **Squash and merge.**

## 6 · Playbook note

In section 4 of your team Git playbook, write one line: do we squash a branch into one commit when it is merged, or keep its commits? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-merge` manual page (option `--squash`).
- GitHub Docs: "About pull request merges" (merge commit, squash and merge, rebase and merge).
- roadmap.sh, "Git and GitHub": topic name "Squash" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a messy draft. Ten pages of crossed-out lines, arrows, notes in the margin. Before you hand it in, you write out a clean copy of the final result. The reader gets one clean page. Your drafts stay in the drawer.

That's a squash. All the commits of a branch are folded into one new commit on the target branch.

[ pause ]

In the terminal: git switch main. Git merge dash dash squash, then the branch name. Then git commit with your own message.

Squash takes the total change of the branch and puts it in your working directory and staging area, as if you'd typed it yourself. It does not commit. And it does not record the branch as a parent. So the new commit on main has one parent. No merge commit, no join in the graph.

What do you gain? A short main line, one commit per piece of work. No "oops" and "try again" commits. And undoing the work later is one revert.

What do you lose? The small steps. If you're hunting for the commit that broke something, you get one big commit instead of a small one. You may also lose the individual authors.

And there's a surprise. Git doesn't know the branch was merged. Git branch dash dash merged won't list it, and git branch dash small d refuses to delete it. You know the work is in. Git can't tell. Check first, then decide.

[ pause ]

On GitHub, the squash and merge button does the same thing. It folds the whole pull request into one commit and proposes a message.

Try it now in the practice repo. Squash the parking branch, look at the graph, and ask Git whether it thinks the branch is merged.

</details>
