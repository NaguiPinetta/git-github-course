# Lesson 2.2 · Creating and switching branches

**Covers:** making a branch with `git switch -c` and with `git branch <name>`; moving between branches with `git switch`; the older commands `git checkout` and `git checkout -b`; what happens to your uncommitted changes when you switch, and when Git refuses. **Does not cover:** what a branch is (Lesson [2.1](2-1-what-a-branch-is-and-head.md)), renaming and deleting branches (Lesson [2.3](2-3-renaming-and-deleting-branches.md)), merging (Lesson [2.4](2-4-merging-basics.md)), parking unfinished work with `git stash` (Lesson [2.5](2-5-stash-basics.md)), or branch naming rules for the team (Lesson [7.2](../m07-team-practices/7-2-branch-naming.md)).

## 1 · The idea

Think of a shared recipe book. You want to try a new soup, but the book in the kitchen must stay correct. So you take a copy of the page, write your soup on it, and put it back only when it works. In Git, a **branch** is the safe place for that experiment, and **switching** is walking from one page to another.

Remember from Lesson [2.1](2-1-what-a-branch-is-and-head.md): a branch is a label on a commit, and HEAD says which branch you are on. Creating a branch writes a new label on the commit you are standing on. Switching moves HEAD to a different label and changes the files in your working directory to match that branch's newest commit.

There are two ways to create a branch.

- **`git switch -c <name>`** creates the branch and moves you onto it in one step. The `-c` stands for "create". This is what you use most of the time: "I am starting new work, give me a branch for it."
- **`git branch <name>`** creates the label but leaves you where you are. Use it when you want a marker on the current commit without moving, for example to mark a point you may come back to.

To move to a branch that already exists:

```bash
git switch <name>
```

`git switch -` jumps back to the branch you were on before, like the back button.

**The new branch starts where you stand.** It points at the same commit as your current branch, so both begin with identical files. The branches only drift apart when one of them gets a new commit. If you want the new branch to start somewhere else, switch there first.

**Older commands you will still meet.** Before `git switch` existed, one command did the work of several: `git checkout`. `git checkout <name>` does what `git switch <name>` does, and `git checkout -b <name>` does what `git switch -c <name>` does. They still work and you will see them in older guides, scripts and answers online. The reason Git added `switch` is that `checkout` also does something else, restoring files, which made it easy to use by mistake. This course uses `switch` and `restore`.

**What happens to changes you have not committed?** Your uncommitted edits live in the working directory, not on a branch. Two cases:

- If the files you changed are the **same on both branches**, Git carries your edits along to the new branch. They are still uncommitted, and now they sit on the branch you switched to.
- If switching would change a file you have edited, so that your edit and the other branch's version would collide, Git **refuses** and says your local changes would be overwritten. Nothing is lost and nothing has moved. You have three honest options: commit the work first, throw it away on purpose, or park it with a stash (Lesson [2.5](2-5-stash-basics.md)).

Git protects you here. It would rather stop than overwrite work you have not saved.

## 2 · Why it matters

- **One branch per piece of work keeps changes apart.** A half-finished idea on one branch does not block an urgent fix on another.
- **Creating a branch before you start is safer than after.** If you notice you are on the wrong branch before your first commit, you can still switch with your edits carried along.
- **Knowing what Git does with uncommitted changes removes the fear of switching.** Either it carries them or it refuses; it does not silently delete.
- **You will see both `switch` and `checkout`.** Knowing they match saves you from copying a command you do not understand.

## 3 · Try it

Fifteen minutes, in your practice folder from Lesson 0.4.

1. Make a repository with two files, then create a branch and commit on it:

```bash
cd ~/git-practice
git init switching
cd switching
echo "# Team notes" > notes.md
echo "- order coffee" > todo.md
git add .
git commit -m "Add team notes and todo"
echo "- Stand-up at 9:30" >> notes.md
git commit -am "Add stand-up time"
git switch -c add-retro
echo "- Retro on Friday" >> notes.md
git commit -am "Add retro"
git branch
```

2. Go back to `main`, and create a branch without moving onto it:

```bash
git switch main
git branch fix-typo
git branch
git branch --show-current
```

3. Edit a file that `add-retro` did not change, and switch with the edit still uncommitted:

```bash
echo "- order milk" >> todo.md
git status --short
git switch fix-typo
git status --short
git branch --show-current
git commit -am "Add milk to todo"
```

4. Now collide on purpose. Edit `notes.md` on `main`, which `add-retro` also changed, and try to switch:

```bash
git switch main
echo "- Planning on Monday" >> notes.md
git switch add-retro
git status --short
git branch --show-current
```

5. Drop that experiment with `git restore` (this throws away the edit, which is fine in the practice repo), then try the older commands:

```bash
git restore notes.md
git checkout add-retro
git checkout -b old-style
git branch
```

6. Jump back with `-`, and meet two error messages:

```bash
git switch -
git switch main
git switch missing
git switch -c main
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 2.2`. It looks at `~/git-practice/switching` and says which steps are done.

**What you should see:** (1) `Switched to a new branch 'add-retro'`, then the list `* add-retro` and `  main`. (2) `Switched to branch 'main'`; the list shows `add-retro`, `fix-typo` and `* main`; `git branch --show-current` prints `main`. The new branch `fix-typo` exists but you did not move. (3) ` M todo.md` before the switch. `git switch fix-typo` prints a line `M	todo.md` (the edit that came with you) and `Switched to branch 'fix-typo'`; the status is still ` M todo.md`; the branch is `fix-typo`; the commit succeeds. The milk line now belongs to `fix-typo` only. (4) `git switch main` works, and your edit shows as ` M notes.md`. The switch to `add-retro` then fails with `error: Your local changes to the following files would be overwritten by checkout:`, the file name `notes.md`, and `Please commit your changes or stash them before you switch branches.` followed by `Aborting`. The status still shows ` M notes.md` and the branch is still `main`: nothing moved. (5) `git restore notes.md` prints nothing. `git checkout add-retro` prints `Switched to branch 'add-retro'`, and `git checkout -b old-style` prints `Switched to a new branch 'old-style'`. The list now has four branches, with `* old-style`. (6) `git switch -` goes back to `add-retro`, `git switch main` goes to `main`, `git switch missing` ends with `fatal: invalid reference: missing`, and `git switch -c main` ends with `fatal: a branch named 'main' already exists`. Text around these lines may differ a little between Git versions.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read.

```bash
git status
git branch --show-current
git branch -v
```

- Is your working directory clean? A clean directory means switching is always safe.
- Which branch are you on, and is there uncommitted work you had forgotten?
- Look at the commit next to each branch name in `git branch -v`. Which branches are at the same commit as your main line, and which are ahead?

Creating a branch in your own copy changes nothing for your colleagues, so it is safe to practise. Whether the team wants branches for every change is a team rule: agree it first.

Questions to bring to the team:

- Do we start every piece of work on its own branch, or do some changes go straight to the main line?
- What do we do when we find out we started work on the wrong branch?

## 5 · Check yourself

1. Which command creates a branch and switches to it in one step? **`git switch -c <name>`. The older form is `git checkout -b <name>`.**
2. What does `git branch <name>` do that `git switch -c <name>` does not? **It creates the branch but leaves you on the branch you were on.**
3. Where does a new branch start? **On the commit you are standing on; it points at the same commit as your current branch.**
4. You have uncommitted changes and switch to another branch. What can happen? **Git carries the changes along if no changed file collides, or refuses if switching would overwrite your edits; nothing is lost.**
5. What are your options when Git refuses to switch? **Commit the work, discard it on purpose, or stash it (Lesson 2.5).**

## 6 · Playbook note

In section 2 of your team Git playbook, write one line: does every change start on its own branch, or may small changes go straight to the main line? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-switch`, `git-branch`, `git-checkout` and `git-restore` manual pages.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 3, "Git Branching: Basic Branching and Merging".
- roadmap.sh, "Git and GitHub": topic names "Creating a branch" and "Switching branches" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture a shared recipe book. You want to try a new soup, but the book in the kitchen has to stay correct. So you copy the page, write your soup on it, and only put it back when it works.

In Git, a branch is that safe place. And switching is walking from one page to another.

A branch is a label on a commit, and HEAD says which branch you're on. Creating a branch writes a new label where you stand. Switching moves HEAD to another label and updates your files to match.

There are two ways to create one. Git switch, dash c, creates the branch and moves you onto it. That's the one you'll use most. Git branch, with a name, creates the label but leaves you where you are. Handy when you just want a marker.

To move to a branch that exists, git switch and its name. And git switch dash is the back button.

[ pause ]

A new branch starts exactly where you stand. Both branches begin with the same files. They only drift apart when one gets a new commit.

You'll also meet an older command, git checkout. Git checkout and a name does the same as git switch. Git checkout dash b does the same as switch dash c. They still work, and you'll see them in older guides. Git added switch because checkout also restores files, and that made it easy to use by mistake.

[ pause ]

The big question: what happens to changes you haven't committed? They live in your working directory, not on a branch. If the files you changed are the same on both branches, Git carries your edits along. If switching would collide with your edits, Git refuses. It says your local changes would be overwritten. Nothing is lost, nothing moved. You can commit first, throw the work away on purpose, or stash it, which is the next lesson but two.

Git would rather stop than overwrite work you haven't saved.

Try it now. Make a branch, commit on it, switch back, and cause that error on purpose, so you recognise it at work.

</details>
