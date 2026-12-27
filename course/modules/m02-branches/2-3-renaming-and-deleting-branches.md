# Lesson 2.3 · Renaming and deleting branches

**Covers:** renaming a branch with `git branch -m`; deleting a branch with `git branch -d` and `-D`, and why `-d` refuses a branch with unmerged work; why you cannot delete the branch you are standing on; listing merged and unmerged branches. **Does not cover:** what a branch is (Lesson [2.1](2-1-what-a-branch-is-and-head.md)), creating and switching (Lesson [2.2](2-2-creating-and-switching-branches.md)), what "merged" means in detail (Lesson [2.4](2-4-merging-basics.md)), deleting a branch on GitHub or another remote (Module [3](../m03-remotes/README.md)), or getting lost commits back with the reflog (Lesson [13.1](../m13-advanced-git/13-1-reflog-getting-work-back.md)).

## 1 · The idea

Think of the sticky notes on a whiteboard. A note with a typo can be rewritten. A note for a finished job can be taken down, and that is tidy: the job is done and written up elsewhere. But taking down a note for a job nobody has finished could make people forget it exists. A careful team checks first.

A Git **branch** is a label on a commit (Lesson [2.1](2-1-what-a-branch-is-and-head.md)), so renaming and deleting a branch only change the label. Two things follow from that.

**Renaming** changes the name, nothing else.

```bash
git branch -m <new-name>
git branch -m <old-name> <new-name>
```

The first form renames the branch you are on. The second renames another branch. `-m` stands for "move", because renaming is moving the label to a new name. The commits are untouched. Renaming only changes your own copy of the repository. If the branch was already shared, your teammates still know it by the old name, and renaming a shared branch is a team decision (Module [3](../m03-remotes/README.md)).

**Deleting** removes the label. There are two flags, and the difference is the safety check.

- **`git branch -d <name>`** deletes the branch only if its work is already **merged**, meaning every commit on it is also reachable from the branch you are on now (Lesson [2.4](2-4-merging-basics.md)). Then nothing is lost: the commits are still in your history under another branch.
- **`git branch -D <name>`** deletes the branch whatever its state. The capital D means "force". Use it only when you are sure that you want to give up the commits that exist nowhere else.

If `-d` finds commits that are not merged, it stops with `error: the branch '<name>' is not fully merged` and tells you the `-D` command. That error is Git asking: "Are you sure this work is not needed?" Read it as a question, not an obstacle.

**You cannot delete the branch you are standing on.** HEAD points at it, so Git refuses. Switch to another branch first (Lesson [2.2](2-2-creating-and-switching-branches.md)).

**What if you deleted it by mistake?** The commits are not erased at once. Git prints the short ID of the branch's newest commit when it deletes: `Deleted branch scratch (was 8df8149)`. If you note that ID, `git branch <name> <id>` puts the label back. If you did not note it, the reflog (Lesson [13.1](../m13-advanced-git/13-1-reflog-getting-work-back.md)) still remembers for a while.

**Which branches are safe to delete?** Ask Git:

```bash
git branch --merged
git branch --no-merged
```

The first lists branches already merged into the branch you are on, the second those that are not.

## 2 · Why it matters

- **Old branches pile up and confuse people.** Twenty leftover branches make it hard to see what is still being worked on.
- **`-d` is a safety net.** It stops you from throwing away work that no other branch contains.
- **`-D` is allowed, but should be a decision.** Anyone can type it; a team that agrees when it is fine avoids lost work.
- **Good names help, and a typo does not have to stay.** Renaming is cheap, so fix a bad name early, before others use it.

## 3 · Try it

Fifteen minutes, in your practice folder. This lesson uses a ready-made repository with a main line and two branches: `add-retro`, which is already merged, and `new-menu`, which is not. First build it.

1. Run the practice script and look at what it made (Lesson 0.4 put the course in `~/git-github-course`):

```bash
bash ~/git-github-course/practice/m02-branches.sh
cd ~/git-practice/branches
git branch
git log --oneline --graph --all
```

2. Ask which branches are merged:

```bash
git branch --merged
git branch --no-merged
```

3. Make a branch with a typo and fix its name, once from another branch and once from the branch itself:

```bash
git branch fix-tpyo
git branch -m fix-tpyo fix-typo
git switch fix-typo
git branch -m fix-typo-notes
git branch
```

4. Delete the merged branch:

```bash
git switch main
git branch -d add-retro
```

5. Try to delete the unmerged branch, then try to delete the branch you are on:

```bash
git branch -d new-menu
git switch new-menu
git branch -d new-menu
git switch main
```

6. Tidy up the renamed branch, which has no work of its own, then force-delete a throwaway branch with a real commit:

```bash
git branch -d fix-typo-notes
git switch -c scratch
echo "an idea" > idea.md
git add idea.md
git commit -m "Try an idea"
git switch main
git branch -d scratch
git branch -D scratch
git branch
```

Keep `new-menu`: Lesson [2.4](2-4-merging-basics.md) merges it.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 2.3`. It looks at `~/git-practice/branches` and says which steps are done.

**What you should see:** (1) The script prints `Ready:` and the path of the new folder. `git branch` lists `add-retro`, `* main` and `new-menu`. The graph has `new-menu` on top, then a merge commit labelled `(HEAD -> main) Merge branch 'add-retro'`, two lines that split and join again, and the older commits; the IDs differ on your computer. If the script says the folder exists, you ran it before: see the practice README for how to pick another folder. (2) `add-retro` and `* main` are merged; `new-menu` is not. (3) The list shows `fix-typo` after the first rename. After `git switch fix-typo` and the second rename the list shows `* fix-typo-notes`, and no `fix-typo`. (4) `Switched to branch 'main'` and `Deleted branch add-retro (was 847146a).` (your ID differs). No error: its work is already in `main`. (5) `error: the branch 'new-menu' is not fully merged`, plus hints naming `git branch -D new-menu`. After switching onto it, the second `-d` fails with `error: cannot delete branch 'new-menu' used by worktree at` followed by the path of your folder. Git calls your folder a worktree; it is the same thing as "the place where you are working". (6) `Deleted branch fix-typo-notes (was ...)`. Then `Switched to a new branch 'scratch'`; the plain `-d` fails with `not fully merged` because the commit exists only on `scratch`; `-D` prints `Deleted branch scratch (was 8df8149).` with your own ID. The last `git branch` shows `* main` and `new-menu`.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read.

```bash
git branch
git branch --merged
git branch --no-merged
```

- Which branches are merged into your current branch? Those are the candidates for tidying, but not yet: do you know who made them and whether anyone is still using them?
- Which branches are not merged? Each one may hold someone's work. Do not delete them with `-D` on a guess.
- Do any names look like typos or old experiments?

Deleting or renaming a branch on your own computer affects only your computer. Deleting or renaming a branch that is shared on the remote affects everybody: agree with your team first, and see Module [3](../m03-remotes/README.md) for how the remote side works.

Questions to bring to the team:

- Who deletes a branch after it is merged, the author or a lead, and how soon?
- When is `git branch -D` acceptable, and does anyone need to be asked?

## 5 · Check yourself

1. How do you rename the branch you are on? **`git branch -m <new-name>`.**
2. What is the difference between `git branch -d` and `-D`? **`-d` deletes only if the branch is merged; `-D` forces deletion even if commits would be left without a branch.**
3. Why does `git branch -d` say "not fully merged"? **The branch has commits that are not in the branch you are on, so deleting it could lose work.**
4. Why can you not delete the branch you are on? **HEAD points at it; switch to another branch first.**
5. You deleted a branch by mistake and have its short ID. How do you restore it? **`git branch <name> <id>` puts the label back on that commit.**

## 6 · Playbook note

In section 2 of your team Git playbook, write one line: who deletes merged branches, and how soon after the merge? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-branch` manual page (options `-m`, `-d`, `-D`, `--merged` and `--no-merged`).
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 3, "Git Branching: Branch Management".
- roadmap.sh, "Git and GitHub": topic names "Renaming branches" and "Deleting branches" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of the sticky notes on a whiteboard. A note with a typo can be rewritten. A note for a finished job can come down, which is tidy. But taking down a note for a job nobody finished could make people forget the job exists. A careful team checks first.

A Git branch is a label on a commit. So renaming and deleting a branch only change the label.

Renaming first. Git branch dash m and a new name renames the branch you're on. Give it two names, old and new, and it renames another branch. The commits stay exactly as they are. And it only changes your own copy. If the branch is shared, teammates still know the old name, so renaming a shared branch is a team decision.

[ pause ]

Deleting has two flags, and the difference is a safety check.

Git branch dash d, lowercase, deletes the branch only if its work is already merged. Every commit on it is also reachable from where you are. Nothing is lost.

Git branch dash D, capital, deletes whatever the state. Use it only when you're sure you're giving up commits that exist nowhere else.

If dash d says "not fully merged", it's asking you a question: are you sure this work isn't needed? Don't treat it as an obstacle. Treat it as a prompt to look.

You also can't delete the branch you're standing on. Switch away first.

[ pause ]

And if you delete by mistake? Git prints the short ID when it deletes. Note it, and git branch with a name and that ID puts the label back. Otherwise the reflog remembers, for a while.

To see what's safe, run git branch dash dash merged, and dash dash no-merged.

Keep one habit from this lesson: before you delete a branch, look at what's on it. Two commands, a few seconds, and nobody loses a day of work.

In the practice repo you'll rename a branch, delete a merged one, meet the "not fully merged" error, and then force-delete a throwaway branch on purpose. Always look first, and delete second.

</details>
