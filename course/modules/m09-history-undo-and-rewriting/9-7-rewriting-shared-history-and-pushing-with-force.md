# Lesson 9.7 · Rewriting shared history and pushing with force

**Covers:** why rewriting commits that others already have causes trouble; `git push --force-with-lease` (and `--force-if-includes`) against `--force`; what teammates do after a force push (`git fetch`, then `git reset --hard` or `git rebase --onto`); protected branches that refuse force pushes; what to do about a leaked secret (rotate it first, then rewrite with `git filter-repo`). **Does not cover:** how to rewrite commits in the first place (Lessons [9.5](9-5-git-reset-soft-mixed-and-hard.md) and [9.6](9-6-amend-and-interactive-rebase.md)), the safe undo for shared branches (Lesson [9.4](9-4-undoing-with-git-revert.md)), setting up branch protection on GitHub (Lesson [8.1](../m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)), or getting lost commits back (Lesson [13.1](../m13-advanced-git/13-1-reflog-getting-work-back.md)).

## 1 · The idea

Think of a group document that everyone has printed. If you quietly replace page 5 with a new page 5 and tell nobody, the others still have the old one. The next time they add page 6, their pages and yours no longer fit together.

That is a rewritten branch. Amend, rebase and reset (Lessons 9.5 and 9.6) do not change commits: they make **new commits with new IDs** and move the branch. On your own computer that is harmless. But if the old commits were already pushed, teammates have them, and their branch and yours now tell two different stories. Git calls this **diverged**.

**Why a plain push is refused.** When you push, the remote only moves a branch forward in a straight line (a fast-forward, Lesson [4.1](../m04-merge-strategies-and-conflicts/4-1-fast-forward-and-non-fast-forward-merges.md)). A rewritten branch is not in line with the old one, so the remote answers `rejected ... (non-fast-forward)`. To make the remote accept it, you must **force** the push: tell the remote "replace your branch with mine".

**Three ways to force.**

- **`git push --force`** replaces the remote branch with yours, whatever is there. If a teammate pushed a commit you have not seen, it is thrown away without a word.
- **`git push --force-with-lease`** says "replace it, but only if it is still what I last saw". If someone pushed in between, Git refuses:

```
 ! [rejected]        feature/menu -> feature/menu (stale info)
```

  This is the form the course teaches. It protects other people's work. Its limit: it trusts your last fetch. If a tool fetches in the background, Git may think you have "seen" a commit you never looked at.
- **`git push --force-with-lease --force-if-includes`** adds a second guard: the push goes through only if your local branch really contains the remote tip you fetched, which means you built on it. Use it when your editor or a tool runs `git fetch` for you.

**What teammates do afterwards.** After a force push, others see `Your branch and 'origin/<branch>' have diverged` when they fetch. Tell them first, then they pick one of two paths. Do not let them run a plain `git pull`: it would merge the old commits back in, and the squashed ones come back as duplicates.

- **They have no commits of their own on the branch.** Throw away the old copy and take the new one: `git fetch`, then `git reset --hard origin/<branch>` (Lesson 9.5; first check that `git status` shows nothing uncommitted).
- **They have commits of their own.** Replay only those on top of the new branch: `git rebase --onto origin/<branch> <old tip>`. The old tip is where `origin/<branch>` pointed before the fetch; right after the fetch you can write it as `origin/<branch>@{1}`.

**Protected branches.** A force push can also be refused by the host. On GitHub, a branch protection rule or a ruleset (Lesson 8.1) can forbid force pushes and deletions on `main`. Teams usually protect `main` and the release branches, and leave feature branches open: that is where rewriting happens. As of December 2026, the exact settings live in the repository's Settings, under Branches or Rules.

**A leaked secret.** If a password, a key or a token was committed and pushed, the first step is **not** Git. **Rotate it**: revoke the secret and issue a new one, because anyone who cloned, forked or cached the repository already has the old one. Only then clean the history, so that the secret does not stay in plain sight. The tool Git's documentation recommends is the separately installed **`git filter-repo`** (the older built-in `git filter-branch` is slow and easy to get wrong). In general you work on a **fresh clone**, on your own computer, with one command that removes a path from every commit (`--path <file> --invert-paths`) or replaces the text (`--replace-text`). The tool refuses an ordinary working repository and removes the `origin` link, so nothing is pushed by accident. Check the result, then agree with the team and the repository owner how the branches are force pushed and how everyone re-clones. Never run a rewrite directly against a repository on a network server.

## 2 · Why it matters

- **A force push is the Git command that can erase a colleague's work.** The lease form makes that much harder.
- **Everyone who has the branch must act.** Knowing the two recovery paths turns panic into two commands.
- **Protected branches are the net under your feet.** They stop an accident on `main` even when someone forgets the rule.
- **A leaked secret is a security incident, not a Git exercise.** Rotating first is what actually protects you.

## 3 · Try it

Thirty minutes. This lab uses a pretend remote on your own computer, so nothing leaves your machine. You are the person who tidies a branch; two colleagues have copies of it.

1. Build the lab and look at the branch:

```bash
bash ~/git-github-course/practice/m09-shared.sh
cd ~/git-practice/force-lab/me
git status -sb
git log --oneline main..HEAD
```

2. Rewrite the branch: fold the "wip" commit (line 2 of the list) into the one below it:

```bash
GIT_SEQUENCE_EDITOR="sed -i.bak '2s/^pick/fixup/'" git rebase -i main
git log --oneline main..HEAD
git status -sb
```

3. Try a normal push:

```bash
git push
```

4. Push the rewritten branch the careful way:

```bash
git push --force-with-lease
```

5. Be the reviewer, who has nothing of their own on the branch. Fetch, read the status, and take the new branch:

```bash
cd ../reviewer
git fetch
git status
git reset --hard origin/feature/menu
git log --oneline main..HEAD
```

6. Be the teammate, who has one unpushed commit ("Add juice to the menu"). Fetch, then replay only that commit on the new branch, and push it:

```bash
cd ../teammate
git log --oneline main..HEAD
git fetch
git status
git rebase --onto origin/feature/menu origin/feature/menu@{1}
git push
git log --oneline --graph --all
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 9.7`. It looks at `~/git-practice/force-lab`: the remote branch has no "wip" commit and ends with the teammate's juice commit, your rewritten commits are its base, `main` on the remote is untouched, and both colleagues' copies match the new branch.

**What you should see:** (1) `## feature/menu...origin/feature/menu` (nothing ahead or behind) and three commits: `Add cake to the menu`, `wip`, `Add tea to the menu`. (2) `Successfully rebased and updated refs/heads/feature/menu.`, two commits left (`Add cake to the menu` and `Add tea to the menu`), and a status line that now says `[ahead 2, behind 3]`. Your IDs will differ. (3) `! [rejected] feature/menu -> feature/menu (non-fast-forward)`, then `error: failed to push some refs to ...` and hints about pulling. Do not pull. (4) A line such as `+ 759b027...93cd9d0 feature/menu -> feature/menu (forced update)`: the `+` marks a forced update. (5) The fetch ends with `(forced update)` too, and `git status` says the branches `have diverged, and have 3 and 2 different commits each, respectively`. After the reset: `HEAD is now at ... Add cake to the menu` and two commits. (6) One commit (`Add juice to the menu`) before the fetch, the same `(forced update)` message, and `have 4 and 2 different commits each`. The rebase ends with `Successfully rebased ...` and the push prints a line like `93cd9d0..a303774  feature/menu -> feature/menu` (no `+`: a normal push now). The final graph is a straight line: juice, cake, tea, `Add menu page`.

## 4 · In your repo

Do not rewrite anything in your real repository during this lesson. Look and ask.

```bash
git branch -r
git log --oneline origin/main..main
```

- Does your repository protect `main`? On GitHub open Settings, then Branches (or Rules) and look; you may only be able to read it. Are force pushes blocked?
- Who on the team has force-pushed before, and on which branches? Did it go well?
- If a secret was ever committed, was it rotated? Does the team know the steps in this lesson?

Questions to bring to the team:

- May a person force-push their own feature branch after review has started? Must they tell the reviewer first?
- Do we all use `--force-with-lease`, and could we agree on an alias so nobody types a plain `--force`?
- Who owns the secret-leak steps: who rotates, who rewrites, who tells everyone to re-clone?

## 5 · Check yourself

1. Why is a push of a rewritten branch refused? **The rewritten commits have new IDs and are not a fast-forward of the old ones, so the remote answers non-fast-forward.**
2. What is the difference between `--force` and `--force-with-lease`? **`--force` overwrites whatever is on the remote; `--force-with-lease` refuses if the remote branch is not what you last fetched.**
3. A teammate has no local commits on a branch you force-pushed. What do they do? **`git fetch`, then `git reset --hard origin/<branch>` (after checking nothing is uncommitted).**
4. A teammate has two local commits on that branch. What do they do? **`git rebase --onto origin/<branch> <old tip>` to replay only their own commits on the new branch.**
5. A token was committed and pushed. What comes first? **Rotate it (revoke and replace it); only then clean the history, for example with `git filter-repo` on a fresh clone.**

## 6 · Playbook note

In section 9 of your team Git playbook, write the team's rules for force-pushing: which branches may be force-pushed (for example "only your own feature branch"), that the form is `--force-with-lease`, and that nobody force-pushes `main`. Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-push` manual page (the `--force-with-lease` and `--force-if-includes` options), the `git-rebase` manual page (the `--onto` option) and the `git-filter-repo` documentation.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 3, "Git Branching", the section on rebasing and "The Perils of Rebasing".
- GitHub Docs: the pages on protected branches and on removing sensitive data from a repository (check them for the steps as they are today).
- roadmap.sh, "Git and GitHub": topic names "Force push" and "Rewriting history" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a group document that everyone has printed. You quietly replace page five and tell nobody. The others still hold the old page. When they add page six, your pages and theirs no longer fit.

That's a rewritten branch. Amend, rebase and reset don't change commits. They make new commits with new IDs. On your own computer, harmless. But if the old commits were already pushed, teammates have them, and the two stories have diverged.

So a plain push is refused. Non fast forward. To make the remote accept it, you must force.

Three ways. Dash dash force replaces the remote branch with yours, whatever is there. If a teammate pushed something you haven't seen, it's gone without a word.

Dash dash force with lease says: replace it, but only if it's still what I last saw. If someone pushed in between, Git refuses with stale info. This is the form we use.

And adding dash dash force if includes checks that your branch really contains the remote tip you fetched. Good when a tool fetches for you in the background.

[ pause ]

Now the others. After you force push, a teammate fetches and sees: diverged. Tell them first. Never a plain pull. It would merge the old commits back in.

If they have no commits of their own on the branch: git fetch, then git reset dash dash hard, origin slash the branch.

If they do: git rebase dash dash onto, the new branch, then the old tip. That replays only their own commits.

[ pause ]

Two more things. Protected branches. The host can refuse force pushes, and teams usually protect main. That's the net under your feet.

And a leaked secret. First step is not Git. Rotate it. Revoke and replace it. Anyone who cloned already has the old one. Only then clean the history, with git filter repo, on a fresh clone, on your own computer. And agree with the team how everyone re-clones.

Try it now, in a pretend remote on your own machine. Rewrite, force with lease, and bring the colleagues back in line.

One last thing to remember. A force push is a team decision, not a personal one. Tell people before, give them the two commands after, and keep it to your own branches.

</details>
