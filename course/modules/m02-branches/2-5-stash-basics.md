# Lesson 2.5 · Stash basics

**Covers:** putting unfinished work on a shelf with `git stash` and `git stash push -m "..."`; `git stash list`; getting work back with `pop` and with `apply`; removing a stash with `drop`; including new files with `-u`; when to stash and when to commit to a branch instead. **Does not cover:** switching branches in general (Lesson [2.2](2-2-creating-and-switching-branches.md)), resolving a conflict (Lesson [4.4](../m04-merge-strategies-and-conflicts/4-4-handling-conflicts.md)), or getting back things Git no longer lists (Lesson [13.1](../m13-advanced-git/13-1-reflog-getting-work-back.md)).

## 1 · The idea

Imagine you are in the middle of writing a report when your manager asks for a quick fix on something else. You do not throw the report away, and you do not hand it in half-written. You put the pages in a drawer, deal with the request, then take the pages out again. That drawer is **git stash**.

`git stash` takes the uncommitted changes in your working directory and puts them on a **stash**: a shelf inside the repository. Your working directory goes back to a clean state, the same as your last commit. Now you can switch branches, pull in changes or fix something urgent. Later you take the work off the shelf and carry on.

```bash
git stash
```

Without options, `git stash` shelves your edits to **tracked** files, the files Git already knows (Lesson [1.2](../m01-repository-basics/1-2-working-directory-staging-area-and-commits.md)). Brand-new files that Git has never seen, the **untracked** files, stay where they are. To shelve those as well, add `-u` (short for `--include-untracked`):

```bash
git stash push -u
```

**Give it a name.** A plain `git stash` gets an automatic label such as `WIP on main: <id> <message>`, where WIP means "work in progress". After a few of these you cannot tell what is what. Add a message:

```bash
git stash push -m "retro idea and agenda draft"
```

`git stash` with no word after it is shorthand for `git stash push`, so both work.

**Looking at the shelf.** `git stash list` prints one line per stash, newest first: `stash@{0}` is the newest, `stash@{1}` the one before it. `git stash show` prints a short summary of what is in the newest one.

**Getting the work back** has two commands, and the difference is what happens to the shelf copy.

- **`git stash pop`** puts the changes back in your working directory and removes the stash from the shelf. Use it when you want the work back and are done with the shelf copy. This is the one you use most.
- **`git stash apply`** puts the changes back and **keeps** the stash on the shelf. Use it when you want to try the same changes in more than one place, or when you are not yet sure. You remove the shelf copy later with `git stash drop`.

Both commands take a name such as `stash@{1}` to choose an older stash. The stash is not tied to a branch, so you can pop it on a different branch from where you made it. That is a useful trick: if you started work on `main` by mistake, stash it, make a new branch with `git switch -c`, and pop it there.

If popping meets a conflict, because the files changed in the meantime, Git tells you and **keeps the stash** instead of dropping it. Your work is still on the shelf. Conflicts are Lesson [4.4](../m04-merge-strategies-and-conflicts/4-4-handling-conflicts.md).

**Stash or commit?** A stash is a quick, private, short-lived parking place. A commit on a branch is a durable part of the history. As a rule of thumb:

- **Stash** when you must interrupt for minutes or hours, the work is not worth a commit yet, and you will pick it back up very soon.
- **Commit to a branch** when the work is something you want to keep for days, share, or find again. Stashes live only on your computer, have no names unless you give them, and are easy to forget about.

One more warning: `git stash drop` deletes the shelf copy. Do it only when you are sure you no longer need the work.

## 2 · Why it matters

- **You can switch branches without losing or committing half-finished work.** This answers the refusal you met in Lesson [2.2](2-2-creating-and-switching-branches.md).
- **The urgent fix gets a clean desk.** Your fix is not mixed with a half-written idea.
- **A message makes stashes findable.** An unnamed stash is hard to recognise a week later.
- **Stashes are easy to forget.** A long list of old stashes on your computer is a list of unfinished work that nobody else can see.

## 3 · Try it

Fifteen minutes, in your practice folder.

1. Make a repository and two commits, then make a mess: a changed tracked file and a new file:

```bash
cd ~/git-practice
git init stash-lab
cd stash-lab
echo "# Team notes" > notes.md
echo "- order coffee" > todo.md
git add .
git commit -m "Add team notes and todo"
echo "- Stand-up at 9:30" >> notes.md
git commit -am "Add stand-up time"
echo "- Retro idea: start with wins" >> notes.md
echo "Sketch of the new agenda" > draft.md
git status --short
```

2. Stash, and look at your folder:

```bash
git stash
git status --short
cat notes.md
git stash list
```

3. Take it back with `pop`:

```bash
git stash pop
git stash list
```

4. Stash again, with a message and `-u` so the new file goes too:

```bash
git stash push -u -m "retro idea and agenda draft"
git status --short
ls
git stash list
git stash show
```

5. Use `apply`, which keeps the stash, then drop it:

```bash
git stash apply
git stash list
git stash drop
git stash list
```

6. Move work to a new branch: stash it, make a branch and pop it there, then commit:

```bash
git stash push -u -m "retro idea again"
git switch -c add-retro
git stash pop
git add notes.md draft.md
git commit -m "Add retro idea and agenda draft"
git log --oneline --decorate
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 2.5`. It looks at `~/git-practice/stash-lab` and says which steps are done.

**What you should see:** (1) ` M notes.md` and `?? draft.md`. (2) `Saved working directory and index state WIP on main: a1b2c3d Add stand-up time` (your ID differs). The status shows only `?? draft.md`: the tracked change is shelved, the new file was left alone. `notes.md` has two lines, without the retro idea. The list shows `stash@{0}: WIP on main: a1b2c3d Add stand-up time`. (3) The usual `git status` text with `modified: notes.md` and the untracked `draft.md`, then `Dropped refs/stash@{0} (` followed by a long ID. The second command prints nothing: the shelf is empty. (4) `Saved working directory and index state On main: retro idea and agenda draft`. `git status --short` prints nothing, because both files are shelved. `ls` shows `notes.md` and `todo.md` only. The list shows `stash@{0}: On main: retro idea and agenda draft`. `git stash show` shows `notes.md | 1 +` and `1 file changed, 1 insertion(+)`; it only counts tracked files, but `draft.md` is in the stash too. (5) `apply` prints the status text, with both files back; the list still shows the stash. `drop` prints `Dropped refs/stash@{0} (` and an ID, and the list is empty. Your edits stay in the working directory, because `apply` copied them and `drop` removed only the shelf copy. (6) `Saved working directory and index state On main: retro idea again`, then `Switched to a new branch 'add-retro'`, the status text and a `Dropped` line. The log shows `(HEAD -> add-retro) Add retro idea and agenda draft` on top of `(main) Add stand-up time`. The work moved to a branch of its own.

## 4 · In your repo

Open a terminal in your repository at work. This command only reads.

```bash
git stash list
```

- Is the list empty? If not, how old are those stashes, and do you remember what they hold? A stash can be looked at with `git stash show -p stash@{0}`, which only reads.
- When did you last switch branches with uncommitted work? What did you do?

Do not pop, apply or drop old stashes at work before you know what they are. If a stash is still needed, a branch with a commit is a safer home for it.

Questions to bring to the team:

- When do we stash, and when do we commit work in progress to a branch?
- Does anyone leave stashes for weeks? Should we agree to clear them or turn them into branches?

## 5 · Check yourself

1. What does `git stash` do? **It shelves your uncommitted changes and gives you a clean working directory.**
2. Which files does a plain `git stash` not shelve? **Untracked (new) files; add `-u` to include them.**
3. What is the difference between `pop` and `apply`? **`pop` restores the changes and removes the stash; `apply` restores them and keeps the stash.**
4. How do you give a stash a name? **`git stash push -m "message"`.**
5. When is a branch with a commit better than a stash? **When the work should be kept for days, shared or easy to find again.**

## 6 · Playbook note

In section 2 of your team Git playbook, write one line: when do we stash, and when do we commit work in progress to a branch? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-stash` manual page.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 7, "Git Tools: Stashing and Cleaning".
- roadmap.sh, "Git and GitHub": topic name "Stashing" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You're in the middle of writing a report when your manager asks for a quick fix on something else. You don't throw the report away, and you don't hand it in half-written. You put the pages in a drawer, do the fix, and take the pages out again. That drawer is git stash.

Git stash takes your uncommitted changes and puts them on a shelf inside the repository. Your working directory goes back to clean, just like your last commit. Now you can switch branches or fix the urgent thing. Later you take the work off the shelf.

[ pause ]

By default, git stash shelves changes to tracked files, the ones Git already knows. New files that Git has never seen stay on your desk. To shelve those too, add dash u.

Give your stash a name. A plain stash gets a label like WIP on main, which tells you nothing a week later. Use git stash push, dash m, and a short message.

Git stash list shows the shelf, newest first. Stash at zero is the newest.

[ pause ]

To get work back, you have two choices. Git stash pop puts the changes back and removes the stash. That's the usual one. Git stash apply puts the changes back and keeps the stash, in case you want to use them somewhere else. When you're done with it, git stash drop removes it.

A stash isn't tied to a branch. If you started on main by mistake, stash the work, switch to a new branch, and pop it there.

And if pop meets a conflict, Git keeps the stash for you. Your work stays on the shelf.

[ pause ]

So, stash or commit? Stash for a quick interruption, work you'll pick up very soon. Commit to a branch when the work should last for days, or be shared, or be easy to find. Stashes live only on your computer, and they're easy to forget.

Try it in the practice repo. Stash, pop, apply, drop, and move work to a new branch.

</details>
