# Lesson 2.1 · What a branch is, and HEAD

**Covers:** what a branch really is in Git (a movable label on one commit); what **HEAD** is and how it shows "where you are"; listing branches with `git branch`; drawing the history with `git log --oneline --graph --all`; where Git keeps branches inside `.git`. **Does not cover:** creating and switching branches (Lesson [2.2](2-2-creating-and-switching-branches.md)), renaming and deleting them (Lesson [2.3](2-3-renaming-and-deleting-branches.md)), bringing two branches together (Lesson [2.4](2-4-merging-basics.md)), or the detached HEAD state (Lesson [9.2](../m09-history-undo-and-rewriting/9-2-head-and-detached-head.md)).

## 1 · The idea

Think of a hiking trail with a sticky note on the signpost. The note says "main trail, we are here". When the group walks one step further, you move the sticky note forward. The trail itself, every step already walked, does not change. A second group can put its own note on the same signpost and walk off in another direction.

A Git **branch** is that sticky note. It is a **movable label** that points at one commit. Nothing more. It is not a copy of your files and not a separate folder. Making a branch costs almost nothing, because Git only writes a short label.

Every commit remembers the commit before it (Lesson [1.2](../m01-repository-basics/1-2-working-directory-staging-area-and-commits.md)). A branch name points at the newest commit of a line of work, and the older commits are found by following those links backwards. When you make a new commit on a branch, the label moves forward to it automatically.

**HEAD** is Git's name for "where you are right now". Usually HEAD does not point at a commit directly. It points at a branch name, and the branch name points at a commit. So the chain is: HEAD, then the branch, then the commit. The commit you make next will be added on top of that commit, and the branch that HEAD points to will move.

You can list your branches with:

```bash
git branch
```

The branch with a `*` in front is the one HEAD points to: the **current branch**.

To see how branches sit in the history, use:

```bash
git log --oneline --graph --all
```

`--oneline` shows one line per commit, `--graph` draws the links as lines, and `--all` includes every branch, not only the one you are on. In a terminal Git also prints the labels in brackets, which is the part that explains branches:

```
* b2c3d4e (HEAD -> ideas) Add retro
* a1b2c3d (main) Add stand-up time
* 9f8e7d6 Add team notes
```

Read it from the top. The newest commit is first. `ideas` points at it, and `HEAD -> ideas` says you are standing on `ideas`. `main` is one step behind, still on the older commit.

**Where is a branch stored?** Open the hidden `.git` folder (Lesson [1.1](../m01-repository-basics/1-1-what-a-repository-is.md)). Inside it, the folder `refs/heads` holds one tiny text file per branch. The file is named after the branch, and its content is just the full ID of the commit the branch points to. The file `.git/HEAD` holds one line saying which branch you are on, for example `ref: refs/heads/main`. That is the whole machinery: a few small text files. You should never edit them by hand, but looking at them removes the mystery.

## 2 · Why it matters

- **Branches are cheap, so you can use them freely.** Trying an idea on its own branch does not risk the main line of work.
- **A branch is only a pointer, so most mistakes are easy to fix.** Moving or deleting the label does not destroy the commits it pointed at (Lesson [13.1](../m13-advanced-git/13-1-reflog-getting-work-back.md) shows how to get them back).
- **Reading the graph tells you where everybody is.** Before you merge, push or delete anything, one look at `git log --oneline --graph --all` shows which branch is ahead of which.
- **HEAD explains the next commit.** The commit you make lands on the branch HEAD points to. Many surprises, such as "I committed on the wrong branch", come from not looking first.

## 3 · Try it

Fifteen minutes, in your practice folder from Lesson 0.4. We make a small repository with two commits.

1. Make the repository and two commits:

```bash
cd ~/git-practice
git init first-branches
cd first-branches
echo "# Team notes" > notes.md
git add notes.md
git commit -m "Add team notes"
echo "- Stand-up at 9:30" >> notes.md
git commit -am "Add stand-up time"
```

2. List the branches and draw the history:

```bash
git branch
git log --oneline --graph --all
```

3. Look inside `.git`:

```bash
cat .git/HEAD
ls .git/refs/heads
cat .git/refs/heads/main
```

4. Make a second label on the same commit (you do not move to it yet), and look again:

```bash
git branch ideas
git branch
git log --oneline --graph --all
```

5. Move HEAD to the new branch and add one commit there:

```bash
git switch ideas
cat .git/HEAD
echo "- Retro on Friday" >> notes.md
git commit -am "Add retro"
git log --oneline --graph --all
```

6. Go back to `main` and see what happened to the file:

```bash
git switch main
cat notes.md
git log --oneline --graph --all
git branch -v
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 2.1`. It looks at `~/git-practice/first-branches` and says which steps are done.

**What you should see:** (1) Git may print a hint about the default branch name when you run `git init`, and one line such as `[main (root-commit) 9f8e7d6] Add team notes`. Your commit IDs will differ from the placeholders in this lesson. (2) `* main`, then the two commits, newest first: `a1b2c3d (HEAD -> main) Add stand-up time` and `9f8e7d6 Add team notes`. If your Git is set up with a different default name, you see that name instead of `main`. (3) `ref: refs/heads/main`, then `main` as the only file name, then a 40-character ID that starts with the same letters as the newest commit. (4) `ideas` and `* main` in the branch list. In the graph both labels sit on the same commit: `(HEAD -> main, ideas)`. (5) `Switched to branch 'ideas'`, and `ref: refs/heads/ideas`. After the commit the graph shows `b2c3d4e (HEAD -> ideas) Add retro` on top and `(main)` one commit below. (6) `Switched to branch 'main'`. `notes.md` has only two lines: the retro line is gone from your folder because it lives on `ideas`. The graph still shows `ideas` one commit ahead, now with `(HEAD -> main)` further down. `git branch -v` lists each branch with its newest commit.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read; they change nothing.

```bash
git branch
git branch --show-current
git log --oneline --graph --all -20
```

- Which branch are you on? Is that where you expected to be?
- How many branches exist on your computer? Do you recognise all of them, or are some old leftovers?
- Does the graph show one straight line, or lines that split and join again? That is the shape of your team's way of working.

Questions to bring to the team:

- What is our main line called, and does everyone agree it is the branch to build on?
- Do we know which branches on our computers are still in use?

## 5 · Check yourself

1. What is a branch in Git? **A movable label that points at one commit; it is not a copy of the files.**
2. What does HEAD tell you? **Where you are: normally it points at the current branch, and that branch points at a commit.**
3. In `git branch`, what does the `*` mean? **The branch you are on, the one HEAD points to.**
4. What happens to a branch label when you make a new commit on it? **It moves forward to the new commit.**
5. Where does Git store the commit a branch points to? **In a small text file under `.git/refs/heads`, named after the branch.**

## 6 · Playbook note

In section 2 of your team Git playbook, write one line: what is the name of your main line (the branch everyone builds on)? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-branch`, `git-log` and `gitglossary` manual pages (entries "branch", "HEAD" and "ref").
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 3, "Git Branching: Branches in a Nutshell".
- roadmap.sh, "Git and GitHub": topic names "Branches" and "HEAD" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture a hiking trail with a sticky note on the signpost. The note says: main trail, we are here. When the group walks one step further, you move the note forward. The trail itself doesn't change. And a second group can put its own note on the same signpost and walk off in another direction.

A branch in Git is that sticky note.

It's a movable label that points at one commit. That's all. It's not a copy of your files. It's not a folder. Making a branch costs almost nothing, because Git only writes a short label.

Every commit remembers the commit before it. A branch points at the newest commit of a line of work, and Git finds the older ones by following the links backwards. When you commit, the label moves forward to your new commit.

[ pause ]

Now, HEAD. HEAD is Git's name for where you are right now. Usually it points at a branch, and the branch points at a commit. HEAD, then the branch, then the commit. Your next commit lands on top of that commit, and the branch HEAD points to moves forward.

To see your branches, run git branch. The star marks the one you're on.

To see the shape of history, run git log, dash dash oneline, dash dash graph, dash dash all. One line per commit, the links drawn as lines, every branch included. Look at the labels in brackets. HEAD arrow ideas means you're standing on ideas. Main, one step behind, is still on the older commit.

[ pause ]

And where does Git keep all this? In the hidden dot-git folder. In refs slash heads there's one tiny text file per branch, and its content is just a commit ID. The file called HEAD holds one line: which branch you're on. That's the whole machinery. A few small text files.

Remember: a branch is just a pointer, so you can't break much by looking around. Run git branch and the graph command as often as you like. They only read.

Try it in your practice folder. Make two commits, add a second label, switch to it, commit, and switch back. Run the graph command after every step, and watch the labels move.

</details>
