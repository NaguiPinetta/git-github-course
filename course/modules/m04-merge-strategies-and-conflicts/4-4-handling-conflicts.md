# Lesson 4.4 · Handling conflicts

**Covers:** reading conflict markers; what `git status` and `git diff` show during a conflict; resolving by editing, then `git add` and `git commit` (merge) or `git rebase --continue` (rebase); taking a whole file from one side; the `merge.conflictStyle` setting; a mention of `git mergetool`. **Does not cover:** what a conflict is and `git merge --abort` (Lesson [2.4](../m02-branches/2-4-merging-basics.md)), the rebase itself (Lesson [4.2](4-2-rebase.md)), or resolving conflicts in GitHub's web editor (Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md)).

## 1 · The idea

Two editors fix the same sentence in different ways. A third person, the managing editor, must decide what the sentence says. The two editors cannot help by changing the page again: only a person who understands the text can choose. A **conflict** is exactly this moment. Git combined everything it could, left the lines that both sides changed alone, and handed you the question.

**Reading the markers.** Git writes both versions into the file, between marker lines:

```
<<<<<<< HEAD
- Stand-up at 10:00
=======
- Stand-up at 9:00
>>>>>>> new-times
```

- Between `<<<<<<< HEAD` and `=======` is **our side**: what the branch you are standing on has. In a merge, `HEAD` is the branch that receives the work.
- Between `=======` and `>>>>>>> new-times` is **their side**: what the other branch has.

Your job is to make the file say what it should say, and to **delete the three marker lines**. The result might be one of the two versions, both, or something new ("Stand-up at 9:45"). Only a person who knows the team can decide.

**What Git shows you during a conflict.**

- `git status` lists the files under `Unmerged paths` as `both modified`; the short form shows `UU`. It also tells you how to continue or abort.
- `git diff` shows a combined diff of only the conflicted parts, with the markers. Lines are marked in two columns, one for each side.
- Every file with no conflict is already merged and staged.

**The steps, for a merge.**

1. Open each file listed as unmerged and edit it until it is right and no marker is left.
2. `git add <file>` for each one. Adding is how you say "this file is resolved".
3. `git commit` to finish. Git has already written a message ("Merge branch 'new-times'"); `--no-edit` accepts it. Or run `git merge --abort` at any time to go back.

**The steps, for a rebase.** The same, except the last step: after `git add`, run **`git rebase --continue`**. A rebase replays commits one at a time, so it may stop more than once, once for each commit that conflicts. A trap here: during a rebase **the two sides are swapped**. "Ours" (`HEAD`) is the branch you are rebasing onto, for example `main`, and "theirs" is **your own commit** being replayed. The marker after `>>>>>>>` shows the commit's ID and message. `git rebase --abort` goes back to before the rebase.

**Taking a whole file from one side.** Sometimes you want one version of a whole file, such as a generated file or a file one side rewrote on purpose:

```bash
git restore --theirs menu.md
git restore --ours menu.md
```

The older form is `git checkout --theirs menu.md` (and `--ours`). Both replace the file with that side's **complete** version, not just its conflicting lines. Any other change the other side made in that file is lost, so use it only when you mean the whole file. Then `git add` the file as usual. To start again on a file you edited badly, `git checkout -m notes.md` rebuilds its markers.

**Making the markers more helpful.** The setting `merge.conflictStyle` changes how Git draws a conflict. With **`zdiff3`** (set with `git config merge.conflictStyle zdiff3`) Git also shows the original lines both sides started from, between `|||||||` and `=======`:

```
<<<<<<< HEAD
- Stand-up at 10:00
||||||| 8cdadfa
- Stand-up at 9:30
=======
- Stand-up at 9:00
>>>>>>> new-times
```

Seeing the original often makes the right answer obvious ("one side moved it later, the other earlier, from 9:30"). It is optional; many people turn it on and never go back.

**Tools.** `git mergetool` opens a graphical program of your choice with the three versions side by side. Editors such as VS Code have their own conflict view. They all do the same job: they produce the final file. You still run `git add` and `git commit` or `git rebase --continue`.

## 2 · Why it matters

- **A conflict is a question, not damage.** Reading the markers calmly and finishing the job is a normal part of team work.
- **You must remove the markers.** A committed `<<<<<<<` line breaks the file, and the build, for everyone after you.
- **In a rebase the sides are swapped.** Knowing that stops you taking the wrong version.
- **`git status` tells you where you are.** It says whether you are merging or rebasing, and what is left to do.

## 3 · Try it

Thirty minutes. Build the practice repository:

```bash
bash ~/git-github-course/practice/m04-conflict.sh
cd ~/git-practice/conflict
git log --oneline --graph --all
```

1. Start a merge that conflicts, and look at it three ways:

```bash
git switch main
git merge new-times
git status --short
cat notes.md
git diff
```

2. Resolve `notes.md` by hand. Write a file that has one stand-up line (we use 9:45), no markers, and keeps the lunch time `main` has. Open it in your editor, or replace it in one go:

```bash
cat > notes.md <<'TEXT'
# Team notes

- Stand-up at 9:45
- Coffee machine is on floor 2

- Lunch at 12:30
- Retro on Friday
TEXT
```

3. For `menu.md` take the other branch's whole file, then mark both files resolved and finish the merge:

```bash
git restore --theirs menu.md
git add notes.md menu.md
git status
git commit --no-edit
git log --oneline --graph --all
```

4. Now a conflict during a rebase. Move `late-lunch` onto the new `main`:

```bash
git switch late-lunch
git rebase main
git status --short
cat notes.md
```

5. Resolve it (we use a lunch at 12:45), then continue the rebase:

```bash
cat > notes.md <<'TEXT'
# Team notes

- Stand-up at 9:45
- Coffee machine is on floor 2

- Lunch at 12:45
- Retro on Friday
TEXT
git add notes.md
git rebase --continue
git log --oneline --graph --all
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 4.4`. It looks at `~/git-practice/conflict`: that no conflict markers are left, that no merge or rebase is still in progress, that `main` has a merge commit with `new-times` in it, and that `late-lunch` now sits on top of `main`.

**What you should see:** (1) Git prints `CONFLICT (content): Merge conflict in menu.md` and the same for `notes.md`, then `Automatic merge failed; fix conflicts and then commit the result.` The short status is `UU menu.md` and `UU notes.md`. `notes.md` shows the marker lines around the 10:00 and 9:00 lines. `git diff` shows the combined view. (2) The file is saved with no marker lines. (3) `git restore --theirs menu.md` prints nothing; `git status` says `All conflicts fixed but you are still merging.` The commit prints `[main <id>] Merge branch 'new-times'`. The graph shows the merge commit joining two lines. (4) `CONFLICT (content): Merge conflict in notes.md`, `error: could not apply <id>... Move lunch to 13:00`, plus hints. The status is `UU notes.md`. In the file the `HEAD` side, the lines after `<<<<<<< HEAD`, is the lunch time from `main` (12:30); the side after the `=======` line is your commit's 13:00. (5) `[detached HEAD <id>] Move lunch to 13:00`, then `Successfully rebased and updated refs/heads/late-lunch.` The graph shows `Add fruit basket` and `Move lunch to 13:00` on top of the merge commit. The second commit replayed with no conflict. Your IDs will differ.

## 4 · In your repo

Read-only commands first. Do not start a merge at work just to look.

```bash
git config --get merge.conflictStyle
git log --oneline --merges -10
git status
```

- Is `merge.conflictStyle` set? If not, consider `zdiff3` for yourself: `git config --global merge.conflictStyle zdiff3` changes your own settings only.
- Which editor or tool do you and your team use for conflicts? Does `git config --get merge.tool` say?
- A search for leftover markers in a clean checkout is a useful safety check: `git grep -n -E '^(<<<<<<<|>>>>>>>)'` prints nothing when there are none.

Questions to bring to the team:

- Who resolves a conflict: the person who is merging, or the person who wrote the other change? When should they ask the other author?
- Is there a file where conflicts happen again and again (a lock file, a changelog)? Does the team have a rule for it?

## 5 · Check yourself

1. What do the lines `<<<<<<<`, `=======` and `>>>>>>>` mean? **They fence the two versions: ours (the branch you are on) above `=======`, theirs below it; all three lines must be removed.**
2. How do you tell Git a file is resolved? **`git add <file>`.**
3. How do you finish a conflicted merge, and how a conflicted rebase? **`git commit` for a merge; `git rebase --continue` for a rebase.**
4. During a rebase, what is "theirs"? **Your own commit being replayed; "ours" is the branch you are rebasing onto.**
5. What does `git restore --theirs menu.md` do? **It replaces the file with the other side's whole version; you still `git add` it.**

## 6 · Playbook note

In section 4 of your team Git playbook, write the conflict runbook in three or four short steps: who resolves, whom to ask when unsure, how to check that no markers are left, and when to abort and ask for help. Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-merge` ("How conflicts are presented"), `git-rebase`, `git-restore`, `git-mergetool` and `git-config` (`merge.conflictStyle`) manual pages.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 3, "Basic Merge Conflicts", and chapter 7, "Advanced Merging".
- roadmap.sh, "Git and GitHub": topic name "Merge conflicts" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Two editors fix the same sentence in different ways. A third person has to decide what it says. Nobody can do it by changing the page again. It takes a person who understands the text.

A conflict is that moment. Git merged everything it could, left the lines both sides changed, and handed you the question.

[ pause ]

Open the file and you'll see markers. A line of less-than signs and HEAD. Our version. A line of equals signs. Their version. A line of greater-than signs with the branch name. Our side is the branch you're on. Their side is the branch you're bringing in.

Your job: make the file say what it should, and delete all three marker lines. You can keep one side, keep both, or write something new.

Git status helps all the way. It lists the unmerged files, and it tells you whether you're merging or rebasing, and what's left to do. Git diff shows only the conflicted parts.

[ pause ]

When a file is right, git add it. That's how you tell Git it's resolved. When every file is resolved: for a merge, git commit. For a rebase, git rebase dash dash continue. And at any point, abort puts everything back.

One trap. In a rebase, the sides are swapped. Ours is the branch you're rebasing onto. Theirs is your own commit being replayed.

Need a whole file from one side? Git restore dash dash theirs, or dash dash ours, then the file name. But it takes the complete file from that side, not just the conflicting lines.

And a tip: set merge dot conflictStyle to zdiff3. Git then also shows the original lines both sides started from. Often that makes the answer obvious.

[ pause ]

Now try it. The practice script gives you a merge conflict in two files, and a second conflict that waits for you in a rebase.

</details>
