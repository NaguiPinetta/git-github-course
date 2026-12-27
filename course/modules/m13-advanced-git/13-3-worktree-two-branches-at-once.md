# Lesson 13.3 · worktree: two branches at once

**Covers:** `git worktree`: giving one repository a second (or third) working folder with its own branch checked out, with `git worktree add`, `list`, `remove` and `prune`; the rule that one branch can be checked out in one worktree only; using a worktree for a hotfix while a feature is half done; worktrees next to editors and AI agents that work in parallel. **Does not cover:** stashing unfinished work (Lesson [2.5](../m02-branches/2-5-stash-basics.md)), creating and switching branches (Lessons [2.2](../m02-branches/2-2-creating-and-switching-branches.md) and [2.3](../m02-branches/2-3-renaming-and-deleting-branches.md)), a second full copy with `git clone` (Lesson [3.1](../m03-remotes/3-1-cloning-a-repository.md)), or the bisect hunt that often benefits from a worktree (Lesson [13.2](13-2-bisect-finding-the-commit-that-broke-it.md)).

## 1 · The idea

Imagine one workshop with one bench. You are halfway through building a bookshelf, with pieces and clamps everywhere. A customer rings: a chair leg broke, can you fix it now? You either clear the bench (and lose your place) or you build a second bench in the same workshop. A **worktree** is that second bench.

A repository normally has one **working directory**: the folder where you see your files (Lesson [1.2](../m01-repository-basics/1-2-working-directory-staging-area-and-commits.md)). It has exactly one branch checked out. To work on another branch you `git switch`, which swaps the files under you. If your edits are half done, Git either refuses or you must commit or stash first.

**`git worktree add`** gives the same repository another working folder, checked out at another branch, without cloning. The new folder has the files of that branch. The two folders share one `.git` history: a commit made in one is at once visible in the other, nothing has to be fetched, and no extra copy of the history is stored.

```bash
git worktree add ../hotfix -b hotfix/login main
```

This reads: "make a folder `hotfix` next to this one, create a new branch `hotfix/login` starting at `main`, and check it out there." Without `-b` you name an existing branch: `git worktree add ../review feature/search`.

**Looking and cleaning up.**

- `git worktree list` shows every working folder, the commit it is on and its branch. A folder that has gone missing is marked `prunable`.
- `git worktree remove ../hotfix` removes the folder and Git's record of it. Git refuses when the folder has uncommitted changes, and `--force` overrides that, so read the message first.
- `git worktree prune` forgets records of folders that no longer exist (for example you moved or deleted one by hand). It never touches a folder that is there.

**The one-branch rule.** A branch can be checked out in only one worktree at a time. Two folders editing the same branch would overwrite each other's state. Git stops you:

```
fatal: 'feature/search' is already used by worktree at '/path/to/worktree-lab'
```

This also means that a branch you want to merge into may be "busy" in the other folder. Switch that folder to something else first, or do the merge from the folder that has it.

**What is separate and what is shared.**

- Separate per worktree: the files, the staging area, the current branch, `HEAD`, an unfinished rebase or merge.
- Shared by all: commits, branches, tags, remotes, stashes and the settings in `.git/config`.
- Anything that is not tracked (build output, `node_modules`, a local `.env` file) exists only in the folder where you made it. A new worktree starts without it, so you may need to install dependencies there once.

**Parallel work.** A worktree is also how you give a second tool its own space. An editor window for each worktree, a long test run in one while you write code in the other, or an AI coding agent working on a task branch in its own folder: each folder has its own files and branch, so they cannot trip over each other's half-written changes. They still share one history, so integrate through branches and pull requests as usual, and remember each extra folder is another place to keep up to date and to remove when done.

**Keep the folders out of the repository.** Put worktrees beside the repository (`../hotfix`) or in one folder you choose, not inside the repository's own working directory, where Git would see them as untracked files.

## 2 · Why it matters

- **An interruption no longer costs you your place.** The hotfix gets its own clean folder; your half-finished feature stays exactly as it was, including uncommitted edits.
- **It is lighter than a second clone.** No second copy of the history and no fetch to see each other's commits.
- **It makes comparison easy.** Two folders side by side let you run old and new versions together, or review a branch while you keep working.
- **Mistakes are cheap and visible.** `git worktree list` shows what exists, and one command removes it.

## 3 · Try it

Fifteen minutes. The lab puts the second folder next to the practice repository, as `~/git-practice/hotfix`.

1. Build the lab. You are on `feature/search` with an unfinished edit. A bug sits on `main`:

```bash
bash ~/git-github-course/practice/m13-worktree.sh
cd ~/git-practice/worktree-lab
git status --short
git worktree list
```

2. A hotfix is needed now. Add a worktree on a new branch from `main`:

```bash
git worktree add ../hotfix -b hotfix/login main
git worktree list
```

3. Fix the bug in the new folder and commit. Then look back at the first folder, and try the one-branch rule:

```bash
cd ../hotfix
sed -i.bak 's|/home|/dashboard|' login.md
rm login.md.bak
git add login.md
git commit -m "Fix login redirect"
git switch feature/search
cd ../worktree-lab
git status --short
```

4. Bring the fix into `main` from the hotfix folder (nothing else has `main` checked out), and delete the finished branch:

```bash
cd ../hotfix
git switch main
git merge --ff-only hotfix/login
git branch -d hotfix/login
git log --oneline -3
```

5. Clean up from the first folder:

```bash
cd ../worktree-lab
git worktree remove ../hotfix
git worktree list
git status --short
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 13.3`. It looks at `~/git-practice/worktree-lab`: `main` ends with "Fix login redirect", your feature branch is still checked out with its unfinished edit, and any other worktree it lists is the hotfix one on `hotfix/login` (no stale entries).

**What you should see:** (1) ` M search.md` and one line from `git worktree list`: the folder, a short ID and `[feature/search]`. (2) `Preparing worktree (new branch 'hotfix/login')` and `HEAD is now at 4cb0adb Add redirect after login`; the list now has two lines, the second ending `hotfix` and `[hotfix/login]`. The IDs will differ on your computer. (3) `[hotfix/login 2f2fd43] Fix login redirect` and `1 file changed, 1 insertion(+), 1 deletion(-)`. The `git switch feature/search` fails with `fatal: 'feature/search' is already used by worktree at` and the path of the first folder. Back in the first folder `git status --short` still shows ` M search.md`: the unfinished edit was not touched. (4) `Switched to branch 'main'`, `Fast-forward`, `login.md | 2 +-`, `Deleted branch hotfix/login (was 2f2fd43).` and a log with `Fix login redirect` on top. (5) The list is back to one line, and ` M search.md` is still there.

## 4 · In your repo

Read-only first.

```bash
git worktree list
git branch --show-current
git status --short
```

- Do you already have extra worktrees (for example from a tool or an agent) that you forgot? Any line marked `prunable` is a leftover.
- The next time a colleague asks for "a quick fix on `main`" while you are mid-feature, try `git worktree add ../<repo>-hotfix -b hotfix/<topic> main`. Remove it when the pull request is merged.
- Create the folder outside the repository, and check that your editor shows it as its own project.

Questions to bring to the team:

- Where do we keep extra worktrees (a shared folder name such as `../<repo>-wt/`), and who removes them?
- May an AI agent work in a worktree of someone's repository, and who reviews what it pushes?

## 5 · Check yourself

1. What does `git worktree add ../hotfix -b hotfix/login main` do? **It creates the folder `../hotfix` with a new branch `hotfix/login` starting at `main` checked out, sharing the repository's history.**
2. Why can you not check out `feature/search` in two worktrees? **One branch can be checked out in only one worktree; two folders would overwrite each other's state.**
3. What is shared between worktrees and what is not? **Commits, branches, tags and remotes are shared; files, staging area and the checked-out branch are per worktree.**
4. How do you clean up a worktree you no longer need? **`git worktree remove <folder>`; `git worktree prune` forgets folders that were already deleted by hand.**
5. Why is a worktree better than `git stash` for an urgent hotfix? **Your unfinished work stays exactly where it is, and the hotfix gets its own clean folder.**

## 6 · Playbook note

In section 13 of your team Git playbook, write one line: do we use worktrees for hotfixes and for parallel tools or agents, where do the folders live, and who removes them? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-worktree` manual page.
- roadmap.sh, "Git and GitHub": topic name "worktree" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Imagine a workshop with one bench. You're halfway through a bookshelf, with pieces and clamps everywhere. A customer rings: a chair leg broke, fix it now. You can clear the bench and lose your place. Or you can build a second bench in the same workshop.

A Git worktree is that second bench.

A repository normally has one working directory, with one branch checked out. To work on another branch, you switch, and the files change under you. With half-finished edits, that means committing or stashing first.

Git worktree add gives the same repository another folder, with another branch checked out. No clone. The folders share one history, so a commit in one is visible in the other at once.

[ pause ]

For example: git worktree add, dot dot slash hotfix, dash b, hotfix slash login, main. A folder called hotfix next to this one, a new branch starting at main. Fix the bug there, commit, and go back to your feature, exactly as you left it, even the uncommitted edits.

Git worktree list shows all your folders. Git worktree remove deletes one. And git worktree prune forgets folders you removed by hand.

One rule: a branch can be checked out in only one worktree. Two folders on the same branch would overwrite each other. Git stops you with an error.

[ pause ]

What's separate? The files, the staging area, the branch. What's shared? Commits, branches, tags, remotes. Untracked things like node modules stay in their own folder, so a new worktree may need an install.

Worktrees also help when tools work in parallel. An editor per folder. A long test run in one while you code in the other. An AI agent on its own branch in its own folder. They share the history, so you still integrate with branches and pull requests. And every extra folder is something to remove when you're done.

Try it now. Add a hotfix worktree, fix the bug, merge it, and remove the folder. Your feature edit won't notice.

</details>
