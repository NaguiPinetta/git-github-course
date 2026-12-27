# Lesson 6.1 · Forking and cloning

**Covers:** the difference between a **fork** (your own copy of a repository on GitHub) and a **clone** (a copy on your computer); when to fork and when to be a collaborator; the two usual remote names, `origin` (your fork) and `upstream` (the original); keeping a fork in sync with `git fetch upstream` and a merge or rebase, and with GitHub's own sync control. **Does not cover:** opening a pull request from a fork (Lesson [6.5](6-5-pull-requests-from-a-fork-and-collaborators.md)), adding and renaming remotes in general (Lesson [3.2](../m03-remotes/3-2-managing-remotes.md)), merging and rebasing in depth (Lessons [4.1](../m04-merge-strategies-and-conflicts/4-1-fast-forward-and-non-fast-forward-merges.md) and [4.2](../m04-merge-strategies-and-conflicts/4-2-rebase.md)), or access and permissions at work (Module [8](../m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)).

## 1 · The idea

Picture a recipe book in a library. You may read it, but you may not write in it. So you photocopy it, take the copy home, and write in the copy as much as you like. If your changes are good, you hand a note to the librarian: "please take these pages."

On GitHub the photocopy is a **fork**: a new repository under your own account, made from someone else's repository, with all its files and history. GitHub remembers where it came from and shows "forked from" under the name. You own the fork, so you may push to it freely. You may not push to the original unless its owner gave you access.

A fork lives on GitHub. To work on it you still need a **clone**: a copy on your computer (Lesson [3.1](../m03-remotes/3-1-cloning-a-repository.md)). The two words answer different questions.

| | Fork | Clone |
|---|---|---|
| Where is the copy? | On GitHub, under your account | On your computer |
| Made with | GitHub's fork button (or `gh repo fork`, Module 12) | `git clone <address>` |
| Linked to the original? | Yes, GitHub knows | No, Git only knows the address you cloned from |
| Needs permission on the original? | Only the right to read it | Only the right to read it |

**Fork or collaborator?** If you are on the team and the repository's owner has given you write access, you do not need a fork: you clone the team repository, make a branch and open a pull request from it (Lesson [6.4](6-4-pull-requests.md)). A fork is for people who cannot push to the original: open-source contributors, people from another team or company, or anyone who should not touch the main repository directly. A fork also lets you try something large without cluttering the shared repository with branches. The cost is one more copy to keep up to date.

**Two names for two remotes.** After you clone your fork, Git knows one remote, called `origin`: your fork. The original is a second remote that you add yourself, and by convention it is called **upstream**.

```
original (GitHub)   <- upstream      the project's real home; you only read from it
   |  fork
your fork (GitHub)  <- origin        yours; you read and push here
   |  clone
your computer
```

Do not mix the word up with the "upstream branch" of Lesson [3.5](../m03-remotes/3-5-tracking-branches-and-staying-in-sync.md), which is a different thing: the remote branch a local branch follows. Here "upstream" is a remote's name.

**Keeping a fork in sync.** A fork is a snapshot. When the original moves on, your fork does not follow by itself. There are two ways to catch up.

1. **On your computer.** Add the original once with `git remote add upstream <address>`. Then, each time: `git fetch upstream` brings the original's new commits as `upstream/main` (Lesson [3.3](../m03-remotes/3-3-pushing-and-pulling.md)); on your `main`, `git merge upstream/main` (or `git rebase upstream/main`) moves your branch up to it; `git push origin main` updates your fork. If you never commit on `main` yourself, the merge is always a fast-forward and nothing can conflict.
2. **On GitHub.** On your fork's page, above the file list, GitHub shows how far your branch is behind the original and offers a control to sync it. It updates the fork on GitHub in one click; afterwards run `git pull` on your computer. If your fork has commits of its own that clash with the original, the page tells you, and you resolve it on your computer with the commands above. As of December 2026 the exact wording and position of this control change from time to time, so look for the "behind" message rather than for a button label.

Which to use? The GitHub control is quicker for a fork you only read from. The commands are the same ones you will use anywhere else, and they also work when a pull request of yours is still open.

## 2 · Why it matters

- **A fork is how strangers contribute safely.** The owner never has to hand out write access to take a good fix.
- **Two remotes mean two different questions.** `origin` is "where do I send my work?" and `upstream` is "where does the real project live?". Mixing them up pushes to the wrong place or leaves you behind for months.
- **A stale fork causes avoidable conflicts.** A branch started from an old `main` has to be reconciled with everything that happened since. Syncing first keeps your pull request small.
- **Knowing when not to fork saves effort.** For a team repository you can push to, a fork is one more copy to maintain, with no benefit.

## 3 · Try it

Twenty minutes, all on your computer. A real fork needs a project you can read on GitHub, so the practice script builds a pretend one in `~/git-practice/fork-lab`: an original project (`upstream.git`), your fork of it (`fork.git`), a maintainer who keeps working on the original, and your clone of the fork (`my-clone`). The commands are the ones you would use with real GitHub addresses.

1. Build the lab and look at your clone's remotes:

```bash
bash ~/git-github-course/practice/m06-fork.sh
cd ~/git-practice/fork-lab/my-clone
git remote -v
git log --oneline
```

2. Add the original as `upstream` and check:

```bash
git remote add upstream ../upstream.git
git remote -v
```

3. Fetch from it and list the remote branches:

```bash
git fetch upstream
git branch -r
```

4. Let the maintainer add a commit to the original, then look. Notice that your fork has not moved:

```bash
bash ~/git-github-course/practice/m06-upstream-moves.sh
git status -sb
git fetch upstream
git log --oneline main..upstream/main
```

5. Bring your `main` up to date, and update your fork too:

```bash
git switch main
git merge upstream/main
git push origin main
git status -sb
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 6.1`. It looks at `fork-lab/my-clone` only: `origin` is the fork, `upstream` is the original, `upstream/main` was fetched, `main` contains everything in `upstream/main`, and your fork is level with `main`.

**What you should see:** (1) `origin` twice, once `(fetch)` and once `(push)`, with the full path to `fork-lab/fork.git`, and three commits: `Add Tuesday menu`, `Add Monday menu`, `Add README` with their own IDs. (2) The same two lines for `origin` plus two for `upstream ../upstream.git`. (3) `From ../upstream` and ` * [new branch]      main       -> upstream/main`; the list is `origin/main` and `upstream/main` (Git may also list `origin/HEAD` and `upstream/HEAD` lines). (4) The maintainer prints `Maintainer pushed to upstream.git: Add Wednesday menu`. `git status -sb` still says `## main...origin/main` with nothing about being behind, because `origin` (your fork) has not changed. After the fetch you see `a3d90ec..` style IDs (yours differ) and the log lists one commit, `Add Wednesday menu`. (5) `Updating e4634a2..a3d90ec`, `Fast-forward`, ` menu.md | 1 +`, then the push line `main -> main`, and finally `## main...origin/main`.

If you prefer a straight history, `git rebase upstream/main` in step 5 gives the same result here, because you have no commits of your own on `main`.

## 4 · In your repo

Read only. Adding a remote changes only your own clone, but a fork is a team decision, so agree before you create one.

- Run `git remote -v` in your work repository. Do you have only `origin`? Is it the team repository or a fork?
- On GitHub, open the repository. Does it say "forked from" under the name? Does the repository's owner allow forks (it is a setting; for private repositories, as of December 2026, an organization can switch it off)?
- Can you push to the team repository, or only read it? That decides whether you need a fork at all.

Questions to bring to the team:

- Do we work in forks or on branches of one repository? Who gets write access?
- If we use forks, is the original always called `upstream`, and who explains it to newcomers?
- How do we keep forks in sync: GitHub's control or the commands?

## 5 · Check yourself

1. What is the difference between a fork and a clone? **A fork is your own copy of a repository on GitHub; a clone is a copy on your computer.**
2. Which remote is usually called `origin` after you clone your fork, and which is `upstream`? **`origin` is your fork; `upstream` is the original project, which you add yourself.**
3. Which command brings the original's new commits to your computer without changing your branches? **`git fetch upstream`.**
4. After `git fetch upstream` and a merge on `main`, why must you also run `git push origin main`? **The merge only updated your computer; the push updates your fork on GitHub.**
5. When do you not need a fork? **When you have write access to the repository: clone it and open pull requests from branches.**

## 6 · Playbook note

In section 6 of your team Git playbook, add a row "Forks or branches": do contributors work in forks of the main repository or on branches of one repository, and what is the remote called `upstream`? Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Fork a repo", "Syncing a fork" and "Configuring a remote repository for a fork" (check the current pages).
- Git documentation: `git-remote`, `git-fetch` and `git-merge` manual pages.
- roadmap.sh, "Git and GitHub": topic names for forking and cloning (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a recipe book in a library. You can read it, but you cannot write in it. So you photocopy it, take the copy home, and scribble in your copy. If your changes are good, you hand the librarian a note.

On GitHub the photocopy is called a fork. It is a new repository under your own account, made from someone else's, with all the files and all the history. You own it. You can push to it freely. You still cannot push to the original.

A fork lives on GitHub. To work on it you also need a clone, a copy on your computer. Fork is the copy on GitHub. Clone is the copy on your laptop.

[ pause ]

Do you need a fork at all? If you are on the team and you have write access, no. Clone the team repository, make a branch, open a pull request. A fork is for people who cannot push to the original: open source contributors, people from another team, or someone who should not touch the main repository directly.

Now the names. After you clone your fork, Git knows one remote, origin. That is your fork. The original you add yourself, and by convention you call it upstream.

Git remote add upstream, and the address of the original.

[ pause ]

Here is the catch. A fork is a snapshot. When the original moves on, your fork stays where it was. To catch up, you fetch upstream. That brings the new commits as upstream slash main. Then, on your main branch, merge upstream slash main, or rebase if you prefer a straight line. Then push to origin, so your fork on GitHub is updated too.

If you never commit on main yourself, this merge is always a fast-forward, and it can never conflict.

GitHub also has a sync control on your fork's page, above the file list. It shows how far behind you are and updates the fork in one click. Afterwards, git pull on your computer. If your own commits clash with the original, it tells you, and you fix it on your computer.

Try it now. The practice script builds a pretend original, your fork and your clone. Add upstream, fetch, let the maintainer push, and bring your main up to date.

[ pause ]

At work, ask one question first: do we use forks, or branches in one repository? Write the answer in your playbook.

</details>
