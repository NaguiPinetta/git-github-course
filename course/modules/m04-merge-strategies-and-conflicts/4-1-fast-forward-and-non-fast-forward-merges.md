# Lesson 4.1 · Fast-forward and non-fast-forward merges

**Covers:** the three ways to ask Git for a merge (`--ff`, `--no-ff` and `--ff-only`); what each one leaves in `git log --graph`; why a team picks one; making the choice permanent with the `merge.ff` setting. **Does not cover:** the first look at merging and at conflicts (Lesson [2.4](../m02-branches/2-4-merging-basics.md)), replaying commits with rebase (Lesson [4.2](4-2-rebase.md)), squashing (Lesson [4.3](4-3-squash.md)), resolving a conflict (Lesson [4.4](4-4-handling-conflicts.md)), or the team decision (Lesson [4.6](4-6-choosing-the-teams-strategy.md)).

## 1 · The idea

Think of a railway siding. A side track leaves the main line, a train runs on it for a while, and then the side track has to rejoin. If the main line has not moved on in the meantime, you can simply extend the main line along the siding: one track, no junction. If the main line has moved on, you need a junction where the two tracks meet.

Lesson 2.4 showed both results. This lesson is about **who decides** which one you get.

**Fast-forward** (written **ff**) is the no-junction case. It is possible only when the branch you stand on has nothing the other branch lacks. Git then moves your branch label forward to the other branch's last commit. No new commit is made, so the history stays a straight line.

**A non-fast-forward merge** makes a **merge commit**, a commit with two parents. It is needed when both branches have new work. Git can also be told to make one when a fast-forward would have been possible.

You steer this with three options:

- **`git merge <branch>`** (the same as `--ff`) is the default. Fast-forward if possible, otherwise a merge commit.
- **`git merge --no-ff <branch>`** always makes a merge commit, even when a fast-forward was possible.
- **`git merge --ff-only <branch>`** fast-forwards or refuses. It never makes a merge commit. When the branches have diverged, Git stops with `fatal: Not possible to fast-forward, aborting.` and changes nothing.

What the history looks like afterwards. With a fast-forward, the work of the branch is just more commits on the line:

```
* d4e5f6a Add wifi note
* c3d4e5f Add door sign
* b2c3d4e Add lunch time
```

With `--no-ff`, the same work keeps a visible bump, and the merge commit marks where the branch came back:

```
*   a1b2c3d Merge branch 'second-fix'
|\
| * d4e5f6a Add wifi note
|/
* c3d4e5f Add door sign
```

**Why would anyone ask for the bump?** A merge commit is a label for "this group of commits belonged together". Looking only at the main line with `git log --first-parent` shows one line per merged branch, and reverting the whole group later means reverting one commit. The price is a busier graph. **Why would anyone refuse it?** A straight line is the easiest to read and to bisect. The price: without a merge commit, nothing records that three commits were one piece of work.

**`--ff-only` is a safety net.** It is common on shared branches and in automation: "bring this in only if nothing else has happened; otherwise stop and let a person decide". `git pull --ff-only` uses the same idea (pulling is Lesson [3.3](../m03-remotes/3-3-pushing-and-pulling.md)).

**Making it permanent.** The `merge.ff` setting changes the default of `git merge`. `git config merge.ff false` means "always make a merge commit" (the same as `--no-ff`), and `git config merge.ff only` means "fast-forward or refuse". Without `--global` it applies to the current repository only. An option typed on the command line still wins over the setting.

## 2 · Why it matters

- **The shape of history is chosen at merge time.** Nobody can tidy it up afterwards without rewriting it (Module [9](../m09-history-undo-and-rewriting/README.md)).
- **Merge commits make a group of commits easy to find and to undo.** A single `git revert -m 1` on the merge commit takes the whole branch out again (Lesson [9.4](../m09-history-undo-and-rewriting/9-4-undoing-with-git-revert.md)).
- **A straight line is easier to read.** Many teams value that more than the group marker.
- **`--ff-only` refuses to guess.** When the history has moved on, you learn it at once instead of finding a surprise merge commit later.

## 3 · Try it

Twenty minutes. Build the practice repository, then do the steps in it:

```bash
bash ~/git-github-course/practice/m04-diverged.sh merge-ff
cd ~/git-practice/merge-ff
```

The repository has `main` with three commits and a branch `parking` with two commits of its own. Both have moved on since they split.

1. Look at the starting point, then ask for a fast-forward-only merge of `parking`:

```bash
git log --oneline --graph --all
git merge --ff-only parking
```

2. Make a branch that is ahead of `main` and fast-forward it in:

```bash
git switch -c quick-fix
echo "Fix the door sign" > quickfix.md
git add quickfix.md
git commit -m "Add door sign"
git switch main
git merge --ff-only quick-fix
git log --oneline --graph
```

3. Make a second branch the same way, but merge it with `--no-ff`:

```bash
git switch -c second-fix
echo "Fix the wifi note" > wifi.md
git add wifi.md
git commit -m "Add wifi note"
git switch main
git merge --no-ff --no-edit second-fix
git log --oneline --graph --all
```

4. Merge the diverged branch with the default command, and compare the full graph with the main line only:

```bash
git merge --no-edit parking
git log --oneline --graph --all
git log --oneline --first-parent
```

5. Read the setting (it prints nothing when it is not set):

```bash
git config --get merge.ff
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 4.1`. It looks at `~/git-practice/merge-ff`: that `quick-fix` came in without a merge commit, that `second-fix` came in with one although a fast-forward was possible, and that `parking` is merged.

**What you should see:** (1) The graph shows `parking` leaving `Add stand-up time` while `main` has `Add lunch time` on top. The merge stops with `hint:` lines and `fatal: Not possible to fast-forward, aborting.`; nothing changed. (2) `Updating <id>..<id>`, `Fast-forward`, `quickfix.md | 1 +`. The graph is a straight line with `Add door sign` on top. (3) `Merge made by the 'ort' strategy.` (wording may differ in your Git) and `wifi.md | 1 +`. The graph shows `Merge branch 'second-fix'` with the two lines below it, although a fast-forward was possible. (4) Another `Merge made by the 'ort' strategy.`, `parking.md | 2 ++`. The full graph now shows two merge commits. The `--first-parent` list shows only the commits on the main line: both merge commits, `Add door sign`, `Add lunch time`, and the two commits before the split. The commits of `parking` and `second-fix` are not listed. (5) No output. Your IDs will differ from the ones in this lesson; the shapes will not.

## 4 · In your repo

Read-only commands first.

```bash
git config --get merge.ff
git config --get-all merge.ff
git log --oneline --graph --all -30
git log --first-parent --oneline -20
```

- Is `merge.ff` set anywhere? (`git config --show-origin --get merge.ff` also tells you in which file.)
- Compare the full graph with the `--first-parent` list. Does the main line read like a list of finished pieces of work, or like a pile of small commits?
- On GitHub, a pull request can be merged in more than one way (Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md)). Which way does your repository use today?

Changing `merge.ff` for everyone is a team decision. Agree it first (Lesson [4.6](4-6-choosing-the-teams-strategy.md)); do not change shared settings alone.

Questions to bring to the team:

- Do we want to see "this group of commits came together" in the main line, or a straight line?
- Should anyone who merges locally use `--ff-only` first, so a surprise merge commit never appears?

## 5 · Check yourself

1. When is a fast-forward possible? **When the branch you stand on has no commits the other branch lacks, so Git can just move its label forward.**
2. What does `git merge --no-ff feature` do when a fast-forward is possible? **It makes a merge commit anyway, so the branch stays visible in the history.**
3. What does `git merge --ff-only feature` do when the branches have diverged? **It stops with `fatal: Not possible to fast-forward, aborting.` and changes nothing.**
4. How do you list only the main line of a history with merges? **`git log --first-parent --oneline`.**
5. How do you make `--no-ff` the default in one repository? **`git config merge.ff false`.**

## 6 · Playbook note

In section 4 of your team Git playbook, write one line: when work is merged, do we want a merge commit even if a fast-forward is possible, or a straight line? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-merge` manual page (options `--ff`, `--no-ff`, `--ff-only`) and `git-config` (`merge.ff`).
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 3, "Git Branching: Basic Branching and Merging".
- roadmap.sh, "Git and GitHub": topic names "Fast-forward" and "Non-fast-forward" merges (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture a railway siding. A side track leaves the main line, a train runs on it, and then the side track has to rejoin. If the main line hasn't moved, you just extend it along the siding. One track, no junction. If the main line did move, you need a junction.

In Git, the first case is a fast-forward. The branch you're standing on has nothing the other branch lacks, so Git moves your label forward. No new commit. A straight line.

The second case is a merge commit, a commit with two parents. And you can ask for one even when a fast-forward was possible.

[ pause ]

Three options steer this. Plain git merge is the default: fast-forward if you can, merge commit if you must. Dash dash no-ff always makes a merge commit. Dash dash ff-only fast-forwards or refuses. If the branches have diverged, it stops and says it's not possible to fast-forward. Nothing changes.

Why would a team want the merge commit? Because it marks a group of commits as one piece of work. Git log with dash dash first-parent then shows one line per merged branch, and undoing the whole group means undoing one commit. The cost is a busier graph.

Why would a team refuse it? A straight line is the easiest to read and to bisect. The cost is that nothing records which commits belonged together.

[ pause ]

Ff-only is a safety net. It says: bring this in only if nothing else happened. Otherwise stop, and let a person decide.

And if you want a choice to stick, there's a setting. Git config merge dot ff false means always make a merge commit. Merge dot ff only means fast-forward or refuse. Without dash dash global, it applies to this repository only.

Try it in the practice repo. Run ff-only on a diverged branch and watch it refuse. Fast-forward one branch, no-ff another, and compare the graph with the first-parent view.

</details>
