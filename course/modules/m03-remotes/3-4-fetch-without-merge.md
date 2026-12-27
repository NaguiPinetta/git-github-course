# Lesson 3.4 · Fetch without merge

**Covers:** `git fetch`, which downloads the remote's news without touching your own branches; **remote-tracking branches** such as `origin/main`; looking at the news with `git log main..origin/main` and `git diff main origin/main`; deciding what to do next (merge it, or leave it); `git fetch --prune` to drop labels of branches that were deleted on the remote. **Does not cover:** `git pull`, which is a fetch plus an integration (Lesson [3.3](3-3-pushing-and-pulling.md)), upstream settings and ahead/behind counts (Lesson [3.5](3-5-tracking-branches-and-staying-in-sync.md)), the details of merge and rebase (Module [4](../m04-merge-strategies-and-conflicts/README.md)), or reading history in depth (Lesson [1.5](../m01-repository-basics/1-5-viewing-history.md)).

## 1 · The idea

Imagine checking the notice board in the office before you decide what to do today. You read the board. You do not rewrite your own plan yet. First you look, then you choose.

`git fetch` is reading the notice board. It contacts the remote, downloads any commits you do not have, and updates your picture of the remote. It does **not** change your working files, your current branch or your own commits. That makes it safe to run at any time.

```bash
git fetch
```

**Remote-tracking branches.** Where does Git keep the downloaded news? In read-only labels called **remote-tracking branches**, written `<remote>/<branch>`: `origin/main`, `origin/add-parking`. Each one is a bookmark that says "this is where `main` was on `origin` the last time I looked". You cannot commit on them; Git moves them only when you fetch, pull or push. Your own `main` is separate. After a fetch the two can differ:

```
* c3d4e5f (origin/main) Add tip 2
* b2c3d4e (HEAD -> main) Merge branch 'add-parking'
* a1b2c3d Add parking info
```

Here the remote is one commit ahead of your `main`. Nothing of yours is lost, and nothing has been merged.

**Look before you decide.** Because the news is now local, you can study it with the commands you know, using the remote-tracking name like any branch:

- `git log main..origin/main` lists the commits that `origin/main` has and your `main` does not. Read it as "everything reachable from `origin/main` but not from `main`". Add `--oneline` for one line each.
- `git log origin/main..main` is the same question the other way round: your commits that have not been pushed.
- `git diff main origin/main` shows the line-by-line change between the two tips (Lesson [1.6](../m01-repository-basics/1-6-viewing-diffs.md)). `--stat` shows only the files.
- `git log --oneline --graph --all` draws every branch, including the `origin/...` ones.

**Then decide.** Three honest options: do nothing for now (the news can wait), merge it into your branch (`git merge origin/main`, or `git merge --ff-only origin/main` to accept only a simple forward move), or ask a question first. `git pull` is the shortcut for "fetch, then merge now". Fetching first and merging second gives you a chance to see what is coming, which matters most when you have unfinished work, when the remote has a lot of new commits, or when you are about to push.

**Branches that disappeared.** When someone deletes a branch on the remote, your `origin/<branch>` label stays behind, pointing at a branch that no longer exists. `git fetch --prune` removes such stale labels as it fetches. It touches only the `origin/...` labels, never your own branches or commits. Many people make it a habit (a setting, `fetch.prune`, can do it automatically).

**New branches** work the other way: a plain `git fetch` brings in every branch a colleague pushed, as new `origin/...` labels. To work on one, create a local branch from it: `git switch <name>` does this for you when only one remote has a branch of that name.

## 2 · Why it matters

- **Fetch never surprises you.** It cannot cause a conflict or change the file you are editing, so it is safe even in the middle of work.
- **You see the news before you take it.** `git log main..origin/main` answers "what did the others do?" in seconds.
- **Your picture of the remote stays fresh.** `git status` and `git branch -vv` compare with the last fetch; without one they are out of date.
- **Stale labels get cleaned up.** `--prune` keeps the branch list free of branches that were deleted long ago.

## 3 · Try it

Twenty minutes, in `~/git-practice/remotes/me` after Lesson [3.3](3-3-pushing-and-pulling.md). If your `main` is not in sync with `origin/main` (see `git status`), run `git pull --no-rebase --no-edit` first. The teammate script plays your colleague.

1. Your colleague pushes; you fetch and look at the status:

```bash
cd ~/git-practice/remotes/me
bash ~/git-github-course/practice/m03-teammate-push.sh
git fetch
git status
```

2. Look at the news without taking it:

```bash
git log main..origin/main --oneline
git log origin/main..main --oneline
git diff main origin/main
git log --oneline --graph --all
```

3. Decide to take it, with the safest kind of merge:

```bash
git merge --ff-only origin/main
git status --short --branch
```

4. A new branch appears on the remote:

```bash
bash ~/git-github-course/practice/m03-teammate-push.sh --branch spike
git fetch
git branch -r
```

5. Your colleague deletes that branch. Notice that your label stays until you prune:

```bash
cd ../teammate
git push origin --delete spike
cd ../me
git fetch
git branch -r
git fetch --prune
git branch -r
```

6. One more push from your colleague. This time fetch and leave it unmerged; Lesson [3.5](3-5-tracking-branches-and-staying-in-sync.md) starts from here:

```bash
bash ~/git-github-course/practice/m03-teammate-push.sh
git fetch
git status --short --branch
git log main..origin/main --oneline
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 3.4`. It looks at `~/git-practice/remotes/me`: whether `origin/main` is fetched and ahead of `main`, and whether the stale `origin/spike` label is gone.

**What you should see:** (1) `Teammate pushed to main: Add tip 2`. `git fetch` prints `From .../remotes/shared` and a line `a1b2c3d..b2c3d4e  main       -> origin/main` (your IDs differ). `git status` says `Your branch is behind 'origin/main' by 1 commit, and can be fast-forwarded.` Nothing was merged; `tips.md` in your folder is still the old one. (2) The first log prints one line, `Add tip 2`. The second prints nothing: you have nothing unpushed. The diff shows `tips.md` with one added line, `+- Tip 2 from your teammate`. The graph shows `(origin/main, origin/HEAD)` one commit above `(HEAD -> main)`. (3) `Updating ...`, `Fast-forward`, `tips.md | 1 +`; the status line is `## main...origin/main`, with no `behind`. (4) `Teammate pushed a new branch: spike`, then `* [new branch]      spike      -> origin/spike`, and `git branch -r` lists `origin/HEAD -> origin/main`, `origin/main` and `origin/spike`. (5) The delete prints `- [deleted]         spike`. Your plain `git fetch` prints nothing, and `origin/spike` is still listed. `git fetch --prune` prints `- [deleted]         (none)     -> origin/spike`, and the list no longer has it. (6) `Teammate pushed to main: Add tip 3`, a fetch line for `origin/main`, the status line `## main...origin/main [behind 1]`, and one log line, `Add tip 3`.

## 4 · In your repo

Fetching is safe at work: it changes only the `origin/...` labels. Run it, then read.

```bash
git fetch
git status --short --branch
git log --oneline HEAD..origin/main
git branch -r
```

(Use your main branch's name if it is not `main`.)

- Does `git status` say you are behind? How far, and who made the commits?
- Does `git branch -r` list branches you do not recognise, or old ones that look finished? Those are candidates for clean-up, but deleting them on the remote is a team decision.
- Try `git fetch --prune` once. Did any `origin/...` labels disappear?

Setting `fetch.prune` for your own account is a private convenience (`git config --global fetch.prune true`). It changes only your own clones.

Questions to bring to the team:

- Do we want everyone to fetch first and look, or is a plain `git pull` fine for us?
- Who may delete finished branches on the remote, and do we all prune?

## 5 · Check yourself

1. What does `git fetch` change in your repository? **Only the remote-tracking labels such as `origin/main` and the commits behind them; not your working files, your branches or your commits.**
2. What is `origin/main`? **A read-only bookmark for where `main` was on `origin` the last time you fetched.**
3. How do you list the commits the remote has that your `main` lacks? **`git log main..origin/main`.**
4. What does `git pull` add to a fetch? **An integration step: a merge or a rebase of the new commits into your branch.**
5. What does `git fetch --prune` do? **Removes `origin/...` labels for branches that were deleted on the remote.**

## 6 · Playbook note

In section 3 of your team Git playbook, write one line: do we fetch and look before we pull, and do we prune stale branches when we fetch? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-fetch` manual page (`--prune`, `fetch.prune`) and `gitrevisions` (the `A..B` notation).
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, "Fetching and Pulling from Your Remotes", and chapter 3, "Remote Branches".
- roadmap.sh, "Git and GitHub": topic names "Fetching" and "Remote branches" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Imagine reading the notice board in the office before you decide what to do today. You read it. You don't rewrite your plan yet. First you look, then you choose.

Git fetch is reading the notice board. It contacts the remote, downloads the commits you don't have, and updates your picture of the remote. It does not touch your files, your current branch or your own commits. So it is safe to run at any time, even in the middle of work.

[ pause ]

Where does Git keep the news? In read-only labels called remote-tracking branches. Origin slash main. Origin slash add-parking. Each one says: this is where that branch was on the remote, the last time I looked. You can't commit on them. Git moves them only when you fetch, pull or push. After a fetch, your main and origin slash main can differ.

[ pause ]

Now you can look, with commands you already know. Git log, main, two dots, origin slash main, lists what the remote has and you don't. Swap the two names and you get the commits you haven't pushed. Git diff main origin slash main shows the change line by line. And git log dash dash graph dash dash all draws everything.

Then you decide. Leave it for now. Merge it, with git merge dash dash ff dash only if you only want a simple move forward. Or ask a question first. Git pull is the shortcut for fetch, then merge right away. Looking first matters most when you have unfinished work, or the remote has a lot of news.

A good habit is to fetch first thing in the morning and again before you push. It costs a second, and it means you never act on a stale picture of the team's work.

[ pause ]

One more thing. When a colleague deletes a branch on the remote, your label stays behind. Git fetch dash dash prune removes those stale labels as it fetches. It touches only the origin labels, never your own branches.

Now try it. Let your colleague push, fetch, read the news with git log and git diff, then take it. Then watch a branch appear, disappear, and get pruned.

</details>
