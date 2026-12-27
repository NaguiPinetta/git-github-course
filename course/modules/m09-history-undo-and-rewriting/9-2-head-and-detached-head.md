# Lesson 9.2 · HEAD and detached HEAD

**Covers:** `HEAD` as "where you are now"; naming commits relative to it (`HEAD~1`, `HEAD~2`, `HEAD^`, `HEAD^2`, `@`); checking out a commit or a tag; what a detached HEAD is, committing while detached, and keeping that work with `git switch -c`; `git switch --detach`. **Does not cover:** what a branch is (Lesson [2.1](../m02-branches/2-1-what-a-branch-is-and-head.md)), making and moving between branches in general (Lesson [2.2](../m02-branches/2-2-creating-and-switching-branches.md)), tags in depth (Lesson [10.1](../m10-tags-releases-and-hooks/10-1-tags.md)), or finding a commit you lost track of (Lesson [13.1](../m13-advanced-git/13-1-reflog-getting-work-back.md)).

## 1 · The idea

Think of a bookmark in a long book. The book is the history. The bookmark is **`HEAD`**: it marks where you are reading now. Normally the bookmark is tucked into a chapter title (a branch name). When you add a page, the bookmark moves forward with the chapter.

Lesson 2.1 showed that `HEAD` usually points to a branch, and the branch points to a commit. You can see this in the hidden folder:

```bash
cat .git/HEAD
```

```
ref: refs/heads/main
```

That says: "I am on the branch `main`." Commit, and the branch moves forward, and `HEAD` follows because it points to the branch.

**Relative names.** You often want "the commit before this one". Git lets you write that from `HEAD`:

- `HEAD~1`, or just `HEAD~`, is the parent. `HEAD~2` is the grandparent: two steps back along first parents.
- `HEAD^` is also the parent. `HEAD^2` is different: it is the **second parent**, which only a merge commit has (Lesson [9.1](9-1-linear-and-non-linear-history.md)). So `HEAD~2` goes back two commits, and `HEAD^2` takes the other side of a merge.
- `@` on its own is a short way to write `HEAD`.
- The same works for any name: `main~3`, `v0.1^`, `prices-merged^2`.

(In some shells a `^` needs quotes: `"HEAD^2"`. In Windows `cmd`, write `HEAD^^`.) These forms work in `git log`, `git show`, `git diff`, `git reset` and `git revert`.

**Looking at an old commit.** You can check out any commit, not only a branch. A tag works too (a tag is a fixed name for one commit). Use `git switch --detach`:

```bash
git switch --detach v0.1
```

Now `HEAD` holds a commit ID instead of a branch name. This is a **detached HEAD**: the bookmark is not tucked into any chapter. `git status` says `HEAD detached at v0.1`. It is safe for looking around. The older command, `git checkout v0.1`, does the same and prints a long note; you will still see it in old guides.

**Committing while detached.** You can edit and commit. The new commit sits on top of the one you started from. But no branch moves with it. The commit is held only by `HEAD`. The moment you switch to a branch, `HEAD` leaves, and nothing names that commit any more. Git warns you:

```
Warning: you are leaving 1 commit behind, not connected to
any of your branches:

  3535eda Add bank holiday note
```

The work is not gone yet: Git keeps unreferenced commits for a while, and the reflog remembers them (Lesson 13.1). But the safe habit is to give the work a branch **before** you leave, or right after, using the ID from the warning:

```bash
git switch -c bank-holidays 3535eda
```

`git switch -c <name>` with no ID would use where `HEAD` is now. Giving the ID makes the new branch point at the commit you want.

## 2 · Why it matters

- **You can name any commit without copying its ID.** `HEAD~3` and `main^2` are shorter and still exact. They also keep working in scripts.
- **A detached HEAD is the safe way to look at the past.** You can run an old version of the project, or test whether a bug already existed in a release.
- **Work on a detached HEAD is easy to lose.** Knowing the warning means you save it in time.
- **It explains confusing messages.** "You are in 'detached HEAD' state" is not an error. It only means no branch is under you.

## 3 · Try it

Fifteen minutes in your practice folder.

1. Build the practice repository and look at where `HEAD` is:

```bash
bash ~/git-github-course/practice/m09-history.sh detached-lab
cd ~/git-practice/detached-lab
git status
cat .git/HEAD
```

2. Name commits relative to `HEAD`, and both parents of a merge. The tag `prices-merged` marks a merge commit:

```bash
git log --oneline -1 HEAD~2
git log --oneline -1 @~1
git log --oneline -1 prices-merged^
git log --oneline -1 prices-merged^2
```

3. Look at an old version by detaching onto the tag `v0.1`:

```bash
git switch --detach v0.1
git status
cat .git/HEAD
```

4. Make a commit while detached:

```bash
echo "Closed on bank holidays" >> hours.md
git add hours.md
git commit -m "Add bank holiday note"
git status
```

5. Switch back to `main` without saving the commit, and read the warning:

```bash
git switch main
```

6. Save the commit on a branch. Replace `3535eda` with the ID in your warning:

```bash
git switch -c bank-holidays 3535eda
git log --oneline -3
git status
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 9.2`. It looks at `~/git-practice/detached-lab`: a branch `bank-holidays` holds the new commit, right on top of the commit tagged `v0.1`, `main` has not changed, and `HEAD` is on a branch.

**What you should see:** (1) `On branch main`, `nothing to commit, working tree clean`, and `ref: refs/heads/main`. (2) `3e498f8 Merge branch 'feature/prices'` for `HEAD~2`, `cde5261 Set coffee price to zero` for `@~1`, then `4948ddb Add parking note` (the first parent, on `main`) and `32adcff Add tea price` (the second parent, on the side branch). Your IDs will differ. (3) `HEAD is now at 0097e98 Add opening hours`, then `HEAD detached at v0.1`, and a bare commit ID instead of `ref: ...`. (4) `[detached HEAD 3535eda] Add bank holiday note`, and the status now says `HEAD detached from v0.1`. (5) The warning shown above, with your own ID, ending in `Switched to branch 'main'`. (6) `Switched to a new branch 'bank-holidays'`, a log with `Add bank holiday note` on top of `Add opening hours` and `Add menu page`, and `On branch bank-holidays`.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read.

```bash
git status
cat .git/HEAD
git log --oneline -1 HEAD~3
git tag --list | head
```

- Are you on a branch or detached? If `git status` says `HEAD detached at ...`, did you mean to be there? Switch back with `git switch -` or `git switch main` (if nothing was committed there).
- Does your repository have tags? Detaching onto a release tag is a safe way to run what shipped.
- Has anyone on the team ever lost work after a detached HEAD? How did they get it back?

Questions to bring to the team:

- Do we tell newcomers what "detached HEAD" means before it frightens them?
- Do we use tags for releases, so that anyone can look at a release by name?

## 5 · Check yourself

1. What does `HEAD` point to when you are on a branch? **To the branch, which points to a commit.**
2. What is the difference between `HEAD~2` and `HEAD^2`? **`HEAD~2` is two commits back along first parents; `HEAD^2` is the second parent of a merge commit.**
3. What is a detached HEAD? **`HEAD` holds a commit ID directly instead of a branch name.**
4. You committed on a detached HEAD and want to keep it. What do you run? **`git switch -c <new-branch> <commit ID>` (or just `git switch -c <new-branch>` before leaving).**
5. What does `git switch --detach v0.1` do? **It checks out the commit that the tag names, without moving any branch.**

## 6 · Playbook note

In section 9 of your team Git playbook, write one line: what do we tell a person who sees "detached HEAD" and has made commits there? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `gitrevisions` (the `~`, `^` and `@` forms), `git-switch` (the `--detach` option) and `git-checkout` (the section on detached HEAD).
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 7, "Git Tools", the section on revision selection.
- roadmap.sh, "Git and GitHub": topic name "HEAD and detached HEAD" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture a bookmark in a long book. The book is your history. The bookmark is HEAD. It marks where you are reading now.

Normally, the bookmark is tucked into a chapter title. That chapter title is a branch name. When you add a page, the bookmark moves forward with the chapter.

You can see it. Cat dot git slash HEAD says: ref, refs heads main. I'm on main.

[ pause ]

Now, naming commits. HEAD tilde one is the parent. HEAD tilde two is the grandparent. HEAD caret is also the parent. But HEAD caret two is different: it's the second parent, which only a merge commit has. And an at sign alone is a short way to write HEAD.

[ pause ]

You can also look at the past. Git switch, dash dash detach, and a tag or a commit. Now HEAD holds a commit ID instead of a branch name. That's a detached HEAD. The bookmark is not tucked into any chapter.

It's not an error. It's safe for looking around, running an old version, testing whether a bug was already there.

You can even commit. The new commit sits on top of the one you started from. But no branch moves with it. Only HEAD holds it.

So when you switch away, Git warns you: you are leaving one commit behind, not connected to any of your branches. It shows you the ID.

The work isn't gone yet. The reflog remembers it. But don't count on that. Save it right away: git switch, dash c, a new name, and the ID from the warning.

[ pause ]

So: HEAD is where you are. Tilde and caret name commits relative to it. Detached just means no branch is under you. And if you commit there, give the commit a branch before you leave.

Try it now. Detach onto a tag, make a commit, leave, and bring it back with a branch.

Remember it like this. Where am I? HEAD. How do I name the one before? Tilde one. And if I commit with no branch under me, I save it before I leave.

</details>
