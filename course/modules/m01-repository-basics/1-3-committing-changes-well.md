# Lesson 1.3 · Committing changes well

**Covers:** why one commit should hold one logical change; staging parts of a file with `git add -p`; writing a message in the editor with `git commit` (a short subject line, then a body); the risk of `git commit -a`; why committing often on your own computer is a good habit. **Does not cover:** the three places a change lives and the basic `git add` and `git commit` (Lesson [1.2](1-2-working-directory-staging-area-and-commits.md)), your team's full message conventions (Lesson [7.1](../m07-team-practices/7-1-commit-messages.md)), fixing a commit you already made (Lesson [9.6](../m09-history-undo-and-rewriting/9-6-amend-and-interactive-rebase.md)), or tidying a messy history before sharing it (Lesson [7.6](../m07-team-practices/7-6-a-clean-git-history.md)).

## 1 · The idea

Think of a lab notebook. A good entry records one experiment: what you tried and why. If one page mixes three experiments, nobody can tell which result belongs to which, and if one of them turns out to be wrong, you cannot cross it out without losing the other two.

A commit is a notebook entry. A **logical change** is one thing you can describe in a single sentence: "fix the typo in the welcome text", "add the price for tea", "rename the `total` field". A good commit holds one logical change, and only that. A quick test: if you need the word "and" to describe your commit, it is probably two commits.

Why bother? Because history is read far more often than it is written, by teammates, by reviewers, and by you in six months. One change per commit makes it easy to understand, to review, and to undo without side effects.

**Staging parts of a file: `git add -p`.** Real work is messy: in one file you may have fixed a price at the top and a different price at the bottom. `git add <file>` stages the whole file. `git add -p` (short for `--patch`) stages only the pieces you choose. Git cuts your changes in the file into **hunks**, which are blocks of changed lines, and asks about each one:

- `y` stage this hunk
- `n` do not stage this hunk
- `q` quit, leaving the rest as it is
- `s` split a big hunk into smaller ones
- `?` print help for all the letters

Whatever you did not stage stays in your working directory, ready for the next commit. (What a hunk looks like in detail is Lesson [1.6](1-6-viewing-diffs.md).)

**Writing the message in the editor.** `git commit -m "message"` is fine for one-liners. If you leave out `-m`, Git opens your text editor with a short template. You type the message, save the file and close the editor, and the commit is made. The lines that start with `#` are only help text and are ignored. If you save an empty message, the commit is cancelled. Git uses the editor you set in Lesson 0.3. If none is set, it uses a default that is often Vim. In Vim, press `i` to start typing, then `Esc` and `:wq` and Enter to save and leave, or `:q!` to cancel.

A message has two parts:

- A **subject line**: one short line, around 50 characters is a common guideline, saying what the commit does ("Raise apple price to 1.30").
- A blank line, then an optional **body**: a few sentences on why you made the change. The diff already shows what changed; the message is where you explain the reason.

The body is optional for small changes. The full conventions, and how to agree them with your team, are Lesson 7.1.

**`git commit -a` and its risk.** The `-a` option ("all") stages every change to files Git already tracks, then commits. It is quick, and it skips the box on purpose. The risk is that it takes everything: the experiment you forgot about, a debug line, a half-finished edit in another file. It does not take new, untracked files, so a commit made with `-a` can also miss a file you meant to include. Use it when you know that everything changed belongs together. Otherwise stage deliberately and read `git status` first.

**Commit often, locally.** A commit on your own computer costs almost nothing, and nobody sees it until you share it (Module 3). Small, frequent commits give you many safe points to return to. If they turn out messier than you like, there are ways to tidy them before sharing (Lessons 4.3, 7.6 and 9.6).

## 2 · Why it matters

- **A focused commit can be understood in a minute.** The same change buried in a big mixed commit takes much longer to review.
- **A focused commit can be undone alone.** If a price change was wrong, you remove that change without touching the other work (Lesson 9.4).
- **A message explains what the diff cannot.** The reason behind a change is gone once you forget it. The body keeps it.
- **`git add -p` makes you read your own work.** You see every change once more before it is saved, which catches stray debug lines and secrets.

## 3 · Try it

Twenty minutes, in your practice folder from Lesson 0.4. Your commit codes will differ from the examples.

1. Make a repository with a ten-line price list and commit it:

```bash
cd ~/git-practice
git init shop
cd shop
cat > prices.txt <<'EOF'
apple 1.20
banana 0.50
cherry 3.00
date 4.00
elder 2.50
fig 5.00
grape 2.00
honey 6.00
iris 1.00
jam 3.50
EOF
git add prices.txt
git commit -m "Add price list"
```

2. Open `prices.txt` in your editor. Change `apple 1.20` to `apple 1.30` on the first line and `jam 3.50` to `jam 3.75` on the last line. Save the file, then look at the changes:

```bash
git diff
```

3. Stage only the first change. Answer `y` for the first hunk and `n` for the second:

```bash
git add -p prices.txt
git status --short
git diff --staged
```

4. Commit without `-m`. Your editor opens: type the subject line, a blank line and a sentence of body, then save and close:

```bash
git commit
git log -1
```

For the message, type:

```
Raise apple price to 1.30

The supplier increased the wholesale price in December.
```

5. The jam change is still on your desk. Commit it with a one-line message:

```bash
git add prices.txt
git commit -m "Raise jam price to 3.75"
```

6. Now see the risk of `-a`. Make a second file, change both files, and add a third, untracked file:

```bash
echo "milk 0.90" > shopping.txt
git add shopping.txt
git commit -m "Add shopping list"
echo "bread 1.10" >> shopping.txt
echo "kiwi 2.20" >> prices.txt
echo "notes" > scratch.txt
git status --short
git commit -a -m "Update lists"
git status --short
git show --stat HEAD
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 1.3`. It looks at `~/git-practice/shop` and says which steps are done.

**What you should see:** (2) Two separate hunks: the first starts `@@ -1,4 +1,4 @@` and shows `-apple 1.20` and `+apple 1.30`; the second shows `-jam 3.50` and `+jam 3.75`. (3) Git prints the first hunk and a prompt like `(1/2) Stage this hunk [y,n,q,a,d,j,J,g,/,e,?]?` (the list of letters varies a little between Git versions), then the second hunk with `(2/2)`. Then `git status --short` shows `MM prices.txt`: the left `M` means part of the file is staged, the right `M` means part is not. `git diff --staged` shows only the apple change. (4) The editor shows an empty first line and then lines starting with `#`, such as `# Please enter the commit message for your changes.` and a list of staged and unstaged files. After you save, Git prints `[main a1b2c3d] Raise apple price to 1.30` and `1 file changed, 1 insertion(+), 1 deletion(-)`. `git log -1` shows your subject, a blank line and the body. (5) A similar `[main ...]` line for the jam commit. (6) Before the commit: ` M prices.txt`, ` M shopping.txt` and `?? scratch.txt`. The commit says `2 files changed, 2 insertions(+)`, and afterwards only `?? scratch.txt` is left: `-a` took both modified files, which are unrelated, and skipped the new file. `git show --stat HEAD` lists both files under the vague subject "Update lists", which is what a mixed commit looks like.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read; they change nothing.

```bash
git log --oneline -n 10
git log --stat -n 3
git config --get core.editor
```

- Look at the last ten commit subjects. Could you tell what each one did without opening it? Are there vague ones such as "fixes" or "update"?
- In `--stat`, do commits touch only the files you would expect for their subject, or do some change many unrelated files?
- Is an editor set? If the command prints nothing, Git falls back to a default; check that you can open and close it before your next commit.

Questions to bring to the team:

- What size should a commit be: one logical change, one task, one day's work?
- Is `git commit -a` accepted here, or do we expect staged commits?
- Do we write only a subject line, or also a body?

## 5 · Check yourself

1. What is a "logical change"? **One thing you can describe in a single sentence; a good commit holds one and only one.**
2. What does `git add -p` do? **It shows each hunk (block of changes) in turn and stages only the ones you answer `y` to.**
3. What happens if you run `git commit` without `-m`? **Git opens your editor so you can write the message; saving an empty message cancels the commit.**
4. What are the two parts of a commit message? **A short subject line, then a blank line and an optional body explaining why.**
5. What is the risk of `git commit -a`? **It stages every change to tracked files, so unrelated or half-finished edits can slip in; it also skips untracked files.**

## 6 · Playbook note

In section 1 of your team Git playbook, write one line: how big should a commit be on your team, and is `git commit -a` fine or not? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-add` (the "interactive mode" and `--patch` sections), `git-commit` and `gitcore-tutorial` manual pages.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, "Git Basics", and chapter 7, "Git Tools: Interactive Staging".
- roadmap.sh, "Git and GitHub": topic name "Committing changes" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a lab notebook. A good entry records one experiment. If a page mixes three experiments, nobody can tell which result belongs to which. And if one of them was wrong, you can't cross it out without losing the other two.

A commit is a notebook entry. And a good commit holds one logical change. That's one thing you can say in a single sentence: fix the typo in the welcome text. Add the price for tea. A quick test: if you need the word "and" to describe your commit, it's probably two commits.

[ pause ]

But real work is messy. In one file you fixed a price at the top and a different price at the bottom. Git add with dash p lets you stage only part of a file. Git cuts your changes into hunks, blocks of changed lines, and asks about each one. Y to stage it. N to leave it. Q to quit. Whatever you skip stays on your desk for the next commit.

[ pause ]

Now the message. If you run git commit without dash m, Git opens your editor. Type a short subject line, one line saying what the commit does. Then a blank line. Then, if it helps, a few sentences on why. The diff shows what changed. The message is where you explain the reason. Save and close, and the commit is made. An empty message cancels it. The full conventions come in Lesson seven point one.

[ pause ]

One shortcut deserves a warning. Git commit dash a stages every change to files Git already tracks, then commits. It's quick, because it skips the staging area. The risk is that it takes everything: the experiment you forgot, a debug line, a half-finished edit somewhere else. And it ignores new files, so it can miss one you meant to include. Use it only when everything changed truly belongs together.

Finally, commit often. A commit on your own computer costs almost nothing, and nobody sees it until you share it. Small commits give you many safe points to return to.

[ pause ]

In the practice repo, change two prices in one file, stage just one with git add dash p, and commit it in the editor. Then try commit dash a, and see what it sweeps in.

</details>
