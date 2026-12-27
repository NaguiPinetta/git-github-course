# Lesson 4.5 · Cherry-picking

**Covers:** copying one commit onto another branch with `git cherry-pick <commit>`; the `-x` option; what happens when a cherry-pick conflicts; when it is the right tool (a hotfix on a release branch) and when it is a smell. **Does not cover:** merging whole branches (Lesson [4.1](4-1-fast-forward-and-non-fast-forward-merges.md)), resolving conflicts in general (Lesson [4.4](4-4-handling-conflicts.md)), undoing a commit (Lesson [9.4](../m09-history-undo-and-rewriting/9-4-undoing-with-git-revert.md)), or releases and tags (Module [10](../m10-tags-releases-and-hooks/README.md)).

## 1 · The idea

Picture a cookbook with two editions: the printed one customers have, and the new one being written. A cook finds a typo in an ingredient list and corrects it in the new edition. The printed edition has the same typo, and it cannot take all the new recipes just to get the fix. So someone copies that one correction into the printed edition.

That is a **cherry-pick**: take one commit from anywhere in the history and apply its change as a **new commit** on the branch you are standing on.

```bash
git switch release-1.0
git cherry-pick 368767c
```

Git looks at what that commit changed, applies the same change here, and records a new commit with the same message and author but a **different ID** (it has a different parent). The original commit stays where it was, and the branches are not joined.

```
* add1f41 Fix contact email
* 8aeb02d Reword contact line
* 368767c Fix opening hours
* c870f87 Add newsletter page
| * 6e933c7 Fix opening hours        <- the copy on release-1.0
|/
* 5b5010b Add menu line
```

**`-x` records where the copy came from.** `git cherry-pick -x 368767c` adds a line to the message: `(cherry picked from commit 368767c9...)`. Later, anyone reading the release branch can find the original. Teams that cherry-pick often make `-x` a habit. (It is for commits that came from a branch other people can see, so the ID means something to them.)

**When the change does not fit.** A cherry-pick applies the change in the context of the new branch. If the lines around it differ, you get a conflict, exactly as in Lesson 4.4: `CONFLICT (content)`, markers in the file, and `git status` shows `UU`. You have three options: resolve the file, `git add` it and run **`git cherry-pick --continue`**; **`git cherry-pick --skip`** to drop it; or **`git cherry-pick --abort`** to go back to before. A conflict is often a sign that the commit depends on earlier commits the branch does not have.

**When it is the right tool.**

- **A hotfix.** A fix made on `main` must also reach the release branch that customers use, and the release branch must not get the unfinished features of `main`. This is the classic use.
- **Rescuing a commit.** A good commit ended up on the wrong branch, or on a branch you are about to abandon.

**When it is a smell.**

- **Copying instead of merging.** If you cherry-pick many commits from one branch to another, you probably want a merge, a rebase, or a better branch layout.
- **Copying commits both ways.** The same change then exists as two commits with two IDs. Git does not know they are the same. A later merge may bring the change in twice or conflict with itself.
- **Picking a commit that depends on others.** You get a conflict now, or a fix that compiles only by luck.

To see which commits on `main` have a copy on the release branch, `git log --oneline --left-right --cherry-mark main...release-1.0` marks them with `=` (the same change on both sides) instead of `<` or `>`.

## 2 · Why it matters

- **It gets a fix to customers without shipping everything.** That is often the whole reason release branches exist.
- **It creates a second commit, not a link.** Git does not remember that the two are the same change. That is why `-x` helps humans.
- **It is easy to overuse.** Many cherry-picks mean the branch layout is wrong.
- **A conflict is information.** It says the fix needs something the target branch lacks.

## 3 · Try it

Twenty minutes. Build the practice repository, with a `release-1.0` branch and four more commits on `main`:

```bash
bash ~/git-github-course/practice/m04-hotfix.sh
cd ~/git-practice/hotfix
git log --oneline --graph --all --decorate
```

1. Find the IDs of the commit "Fix opening hours" and of "Fix contact email" (the last one). Write them down; yours differ from ours.

```bash
git log --oneline main
```

2. Look at the release branch, then copy the opening-hours fix to it with `-x`. Use your own ID in place of `368767c`:

```bash
git switch release-1.0
cat site.md
git cherry-pick -x 368767c
git log -1
cat site.md
```

3. Compare the two branches. The marks `=` show a change that is on both:

```bash
git log --oneline --graph --all
git log --oneline --left-right --cherry-mark main...release-1.0
```

4. Try the contact-email fix, which builds on a commit the release branch does not have. Look at the conflict, then abort. Use your own ID in place of `add1f41`:

```bash
git cherry-pick -x add1f41
git status --short
git diff
git cherry-pick --abort
git status --short
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 4.5`. It looks at `~/git-practice/hotfix`: that `release-1.0` has the opening-hours fix with a "cherry picked from" line, that it does not have the newsletter page or the contact change, that no cherry-pick is left half-done, and that `main` is untouched.

**What you should see:** (1) The list of commits on `main`, newest first: `Fix contact email`, `Reword contact line`, `Fix opening hours`, `Add newsletter page`, `Add menu line`, `Add site page`. (2) `site.md` shows `Opening hours: 9 to 71` before. The cherry-pick prints `[release-1.0 <new id>] Fix opening hours` and `1 file changed, 1 insertion(+), 1 deletion(-)`. `git log -1` shows the message `Fix opening hours` and, below it, `(cherry picked from commit <the original's full ID>)`. The new ID differs from the original. `site.md` now says `9 to 17`. (3) In the graph, the copy hangs on its own line from `Add menu line`. The marked list shows `<` for the newsletter, contact and reword commits and `=` for both "Fix opening hours" commits. (4) `CONFLICT (content): Merge conflict in site.md` and `error: could not apply <id>... Fix contact email`. The short status is `UU site.md`. `git diff` shows markers around the contact lines. After `--abort`, `git status --short` prints nothing: you are back where you were.

## 4 · In your repo

Read-only commands first.

```bash
git branch -a
git log --oneline --grep="cherry picked" -10
```

- Does your repository have release branches, or does it release from `main`? If it releases from `main`, you may rarely need cherry-pick.
- Do any commits say `(cherry picked from commit ...)`? Where do they come from, and where did they go?
- Look for the same message on two branches: `git log --oneline --all --grep="<words of a recent fix>"`. Is a fix copied around by hand?

Cherry-picking onto a shared branch changes it for everyone. Agree first who may do it.

Questions to bring to the team:

- When a fix must reach a release branch, who cherry-picks it, and do we always use `-x`?
- Should the fix land on `main` first and be copied from there, so nothing is fixed only in the release?

## 5 · Check yourself

1. What does `git cherry-pick <commit>` do? **It applies that commit's change as a new commit on the branch you are on; the original stays where it is.**
2. Why does the copy have a different ID? **It has a different parent (and date), and an ID is calculated from all of that.**
3. What does `-x` add? **A line `(cherry picked from commit <id>)` at the end of the message, so people can find the original.**
4. What do you do when a cherry-pick conflicts? **Resolve the file, `git add` it and run `git cherry-pick --continue`; or `git cherry-pick --abort` to go back.**
5. When is cherry-pick a smell? **When you copy many commits or copy both ways instead of merging; it often means the branch layout is wrong.**

## 6 · Playbook note

In section 4 of your team Git playbook, write one line: when is cherry-pick allowed (for example "only to put a hotfix from `main` on a release branch, always with `-x`")? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-cherry-pick` manual page and `git-log` (option `--cherry-mark`).
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 5, "Rebasing and Cherry-Picking".
- roadmap.sh, "Git and GitHub": topic name "Cherry-picking" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A cookbook has two editions. The printed one that customers have, and the new one being written. A cook finds a typo in an ingredient list and fixes it in the new edition. The printed edition has the same typo. But it can't take all the new recipes just to get the fix. So someone copies that one correction across.

That's a cherry-pick. Take one commit from anywhere in the history, and apply its change as a new commit on the branch you're on.

[ pause ]

Switch to the release branch. Git cherry-pick, then the commit ID. Git applies the same change here and records a new commit. Same message, same author, but a different ID, because the parent is different. The original stays where it was. The branches aren't joined.

Add dash x, and Git writes a line at the end of the message: cherry picked from commit, and the original ID. Months later, someone can find where the fix came from.

If the surrounding lines differ, you get a conflict, just like a merge. Resolve it, git add, and git cherry-pick dash dash continue. Or dash dash abort to go back. A conflict often means the fix depends on something the release branch doesn't have.

[ pause ]

When is it right? A hotfix: the fix made on main must also reach the release branch, without the unfinished features. Or rescuing a good commit from the wrong branch.

When is it a smell? When you're copying many commits. That's what a merge is for. Or when you copy both ways: the same change now exists twice, and Git doesn't know. A later merge may bring it in twice.

Try it in the practice repo. Copy the opening-hours fix to the release branch with dash x. Then try the contact fix, see the conflict, and abort.

</details>
