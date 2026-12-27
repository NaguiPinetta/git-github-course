# Lesson 9.1 · Linear and non-linear history

**Covers:** what a linear history and a non-linear history look like in `git log --graph --oneline`; why a merge commit has two parents; the first-parent view (`--first-parent`) and the `--merges` and `--no-merges` filters; why teams choose one shape or the other. **Does not cover:** how to merge, rebase or squash (Lessons [4.1](../m04-merge-strategies-and-conflicts/4-1-fast-forward-and-non-fast-forward-merges.md) to [4.3](../m04-merge-strategies-and-conflicts/4-3-squash.md)), how a team picks one method (Lesson [4.6](../m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md)), `HEAD` and detached `HEAD` (Lesson [9.2](9-2-head-and-detached-head.md)), or the other `git log` options (Lesson [9.3](9-3-git-log-options.md)).

## 1 · The idea

Think of a family tree and a to-do list. A to-do list has one line of items: first this, then that. A family tree branches and joins: two people each bring their own line into one new child. A Git history can look like either.

Every commit points back to the commit it was made on top of, its **parent**. Most commits have one parent. That gives you the two shapes:

- A **linear history** is a straight line. Every commit has exactly one parent and nothing joins two lines. Read from the top and you pass every commit once, in order.
- A **non-linear history** has side lines that split off and come back. The place where they come back together is a **merge commit**: a commit with **two parents**, the tip of the branch you were on (the first parent) and the tip of the branch you merged in (the second parent).

The graph of the practice repository you will build in this lesson shows both at once. The `*` marks a commit, and the lines show which commit sits on which:

```
* 3328d15 Add lunch note
* cde5261 Set coffee price to zero
*   3e498f8 Merge branch 'feature/prices'
|\
| * 32adcff Add tea price
| * 2479e66 Add price list
* | 4948ddb Add parking note
|/
* 9c105e3 Add cake to the drinks page
```

Above `Merge branch 'feature/prices'` the line splits in two: the left column is `main`, the right column is the feature branch. Two commits (`Add tea price` and `Add price list`) were made on the side while `Add parking note` was made on `main`. The merge commit joins them. Above the merge the history is a straight line again.

**Where linear history comes from.** Three things keep a history straight: a fast-forward merge (Lesson 4.1), rebasing a branch before merging it (Lesson 4.2), and squash merging (Lesson 4.3). Each one avoids a merge commit.

**The first-parent view.** A merge commit's first parent is the branch you stood on when you merged, usually `main`. If you follow only first parents, the side branches disappear and each merge shows up as one entry, like one item on a to-do list. Ask for it with `--first-parent`. Two other filters help: `--merges` lists only merge commits, and `--no-merges` leaves them out.

**Why teams choose one or the other.** Neither is "right". Each costs something.

- A linear history is easy to read, easy to bisect (Lesson [13.2](../m13-advanced-git/13-2-bisect-finding-the-commit-that-broke-it.md)) and gives one commit per change. The cost: rebase and squash create new commits, so the original steps and the real order of work are lost, and rebased branches need care once they are pushed (Lesson [9.7](9-7-rewriting-shared-history-and-pushing-with-force.md)).
- A non-linear history keeps what really happened: who worked in parallel, and exactly where a feature joined. A whole feature can be undone with one command (Lesson [9.4](9-4-undoing-with-git-revert.md)). The cost: the graph is busier, and merge commits that only say "Merge branch ..." add noise.

Many teams mix: squash small changes, keep a merge commit for big ones. Lesson 4.6 helps you pick, and this lesson helps you see the result.

## 2 · Why it matters

- **You can read a graph instead of guessing.** Knowing what a split and a join mean turns `git log --graph` from a puzzle into a map.
- **The first-parent view gives you the story of `main`.** It answers "what went into `main`, in order?" without the side trips.
- **The shape decides how you undo and rewrite.** Reverting a merge needs an extra option (Lesson 9.4), and a linear history is easier to tidy (Lesson [9.6](9-6-amend-and-interactive-rebase.md)).
- **Your team's choice should be on purpose.** If nobody chose, you get a mix, and the log shows it.

## 3 · Try it

Fifteen minutes. This lesson only reads history, so you cannot break anything.

1. Build the practice repository and look at the whole graph:

```bash
bash ~/git-github-course/practice/m09-history.sh history-lab
cd ~/git-practice/history-lab
git log --oneline --graph
```

2. Follow only the first parents:

```bash
git log --oneline --first-parent
```

3. List the merge commits, then everything except them:

```bash
git log --oneline --merges
git log --oneline --no-merges -5
```

4. Look at the parents of one merge commit. The tag `prices-merged` marks it:

```bash
git log -1 --format="%h parents: %p" prices-merged
```

5. Look at a part of the history that is a straight line. The tag `v0.1` is before any branching:

```bash
git log --oneline --graph v0.1
```

6. Count the commits in three ways:

```bash
git log --oneline | wc -l
git log --oneline --first-parent | wc -l
git log --oneline --merges | wc -l
```

Use the Check it card after this one.

**What you should see:** (1) The graph from the picture above, longer: two places where the line splits and joins (`Merge branch 'feature/tea'` and `Merge branch 'feature/prices'`), 15 commits in all. Your commit IDs will differ from the ones printed here; the shape and the messages will not. (2) A straight list of 11 lines, with no side commits: `Add tea price`, `Add price list` and the two commits of `feature/tea` are missing, and each merge shows as one line. (3) Two merge lines, then the five newest commits that are not merges. (4) A line such as `3e498f8 parents: 4948ddb 32adcff`: two IDs, the first parent (the commit on `main`) and the second (the tip of `feature/prices`). (5) A graph with only two commits and no splits: a linear history. (6) `15`, `11` and `2`. The difference between the first two numbers (4) is the commits that only exist on side branches.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read.

```bash
git log --oneline --graph -30
git log --oneline --first-parent -30
git log --oneline --merges -10
```

- Is the history of `main` a straight line, a tree, or a mix? Does it look the same since last year?
- If there are merge commits, what do they say? "Merge pull request #12 ..." (GitHub's merge button) and "Merge branch 'main' into feature" (someone pulled `main` into their branch) look the same in the graph but mean different things.
- Compare the lengths of the first-parent list and the full list. A big gap means much work happened on side branches.

Questions to bring to the team:

- Do we want a linear history on `main`, or do we keep merge commits? (Lesson 4.6 and section 4 of the playbook should already say.)
- Do we mind "Merge branch 'main' into feature" commits inside feature branches?

## 5 · Check yourself

1. How many parents does a merge commit have? **Two: the first is the branch you were on, the second is the branch you merged in.**
2. What does `git log --first-parent` show? **Only the first parent of each commit, so the side branches disappear and each merge is one entry.**
3. Name two ways to keep a history linear. **Fast-forward merges, rebasing before merging, and squash merging (any two).**
4. What is one cost of a linear history made with rebase or squash? **The commits get new IDs and the real order of the original steps is lost.**
5. What is one benefit of keeping merge commits? **The history records what really happened, and a whole feature can be reverted with one command.**

## 6 · Playbook note

In section 9 of your team Git playbook, write one line: do we want a linear history on `main`, or do we keep merge commits? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-log` (the `--graph`, `--first-parent`, `--merges` and `--no-merges` options) and `gitglossary` (the entries "parent" and "merge").
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 3, "Git Branching".
- roadmap.sh, "Git and GitHub": topic name "Linear and non-linear history" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a to-do list and a family tree. A to-do list is one line: this, then that. A family tree splits and joins: two people each bring their own line into one child.

A Git history can look like either.

Every commit points back to the commit it was made on. That is its parent. Most commits have one parent. And that gives you two shapes.

A linear history is a straight line. Every commit has exactly one parent. Nothing joins two lines.

A non-linear history has side lines that split off and come back. Where they come back together is a merge commit. A merge commit has two parents: the branch you were standing on, and the branch you merged in.

[ pause ]

In the log graph, a star is a commit. Where the line splits, somebody made a branch. Where it joins, there's a merge commit. Above it, the history is a straight line again.

Three things keep history straight. A fast-forward merge. Rebasing before you merge. And squash merging. Each one avoids a merge commit.

Now a handy view. Git log, dash dash first-parent. It follows only the first parent of each commit. The side branches disappear, and each merge becomes one line, like one item on the to-do list. It answers: what went into main, in order?

[ pause ]

So which shape is right? Neither. Each one costs something.

A linear history is easy to read and easy to bisect, with one commit per change. The cost: rebase and squash make new commits, so the real order of work is gone.

A non-linear history keeps what really happened, and lets you undo a whole feature with one command. The cost: a busier graph, and merge commits that say little.

Many teams mix both. Squash the small changes, keep a merge commit for the big ones. What matters is that the choice is on purpose.

Try it now. Build the practice repository, and read the graph, the first-parent view, and the parents of a merge commit.

So when you open a log, ask: how many parents does this have, and where do the lines rejoin? Then you know which shape your team has, and whether it chose it on purpose.

</details>
