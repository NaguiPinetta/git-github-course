# Lesson 9.3 · git log options

**Covers:** the `git log` options a team uses to find things: layout (`--oneline`, `--graph`, `--all`, `-n`, `--stat`, `-p`, `--format`), filters (`--author`, `--since`, `--until`, `--grep`, a path after `--`, `--follow`), searching by content with `-S` and `-G`, ranges `a..b` and `a...b`, counting people with `git shortlog -sn`, and a first look at `git blame -L`. **Does not cover:** the basics of `git log` and `git show` (Lesson [1.5](../m01-repository-basics/1-5-viewing-history.md)), how to read a diff (Lesson [1.6](../m01-repository-basics/1-6-viewing-diffs.md)), what the graph shapes mean (Lesson [9.1](9-1-linear-and-non-linear-history.md)), or finding the commit that broke a test with `git bisect` (Lesson [13.2](../m13-advanced-git/13-2-bisect-finding-the-commit-that-broke-it.md)).

## 1 · The idea

Think of a library catalogue. You can walk along every shelf in order, or you can ask a question: "everything by this author", "everything from last spring", "every book that mentions a lighthouse". `git log` is the catalogue of your project, and its options are the questions.

**Layout options** change how each commit is shown:

- `--oneline` gives one line per commit: short ID and subject.
- `--graph` draws the branches and merges next to the list (Lesson 9.1). `--all` adds every branch and tag, not only the one you are on.
- `-n 5`, or just `-5`, stops after five commits.
- `--stat` lists the files each commit changed. `-p` (or `--patch`) adds the full change.
- `--format="%h %an %ad %s"` writes your own layout: `%h` short ID, `%an` author name, `%ad` author date (add `--date=short` for `2026-03-18`), `%s` subject.

**Filters** keep only the commits that match:

- `--author=Sam` matches the author's name or email.
- `--since` and `--until` take dates. Write them with a time, such as `--since="2026-03-12 00:00"`. A bare date gets the current time of day added, which can surprise you at the edges. Words such as `"2 weeks ago"` work too.
- `--grep=price` matches the commit message. Add `-i` to ignore capitals.
- A path after `--` shows only commits that touched it: `git log -- hours.md`. The `--` stops Git from mistaking a file name for a branch.
- `--follow` goes further for **one file**: it keeps following the file across renames. Without it, the history of `drinks.md` stops at the commit that renamed it.

**Searching what the code said.** `--grep` reads messages. To find when a *line of code* appeared or disappeared, search the changes themselves. This is called the **pickaxe**:

- `-S Espresso` lists commits where the **number** of times "Espresso" appears changed: it was added, or removed.
- `-G "Coffee: [0-9]"` lists commits whose change **matches a pattern** (a regular expression) on any added or removed line.

Use `-S` for "when did this word arrive or leave?" and `-G` for "when did a line like this change?".

**Ranges.** Two dots and three dots ask different questions:

- `a..b` means "reachable from `b` but not from `a`": what `b` has that `a` does not. `main..feature/prices` shows what a branch would bring into `main`.
- `a...b` means "reachable from either but not from both": what each side has that the other lacks. Add `--left-right` to mark each commit with `<` (only in `a`) or `>` (only in `b`).

**People and lines.** `git shortlog -sn HEAD` counts commits per author (`-s` summary, `-n` biggest first). `git blame -L 3,5 drinks.md` shows, for lines 3 to 5 of a file, the commit and the author that last changed each line. Use it to find who to ask, not to blame: the commit message explains the why.

## 2 · Why it matters

- **You find answers in seconds instead of scrolling.** "Who changed the opening hours, and why?" is one command.
- **Pickaxe finds what a message cannot.** A line of code can vanish in a commit called "cleanup". `-S` still finds it.
- **Ranges tell you what a merge or a push will contain.** Run `main..my-branch` before opening a pull request.
- **A good format can be pasted into a report.** `--format` and `shortlog` build release notes and standup summaries.

## 3 · Try it

Fifteen minutes. These commands only read. If you still have `~/git-practice/history-lab` from Lesson 9.1, use it. If not, build it first with `bash ~/git-github-course/practice/m09-history.sh history-lab`.

1. Limit and decorate:

```bash
cd ~/git-practice/history-lab
git log --oneline -n 3
git log --oneline --graph --all -n 6
```

2. Filter by person, date and message:

```bash
git log --oneline --author=Sam
git log --oneline --since="2026-03-12 00:00" --until="2026-03-13 23:59"
git log --oneline --grep=price
```

3. Search the content:

```bash
git log --oneline -S Espresso
git log --oneline -G "Coffee: [0-9]"
```

4. Follow a file:

```bash
git log --oneline -- drinks.md
git log --oneline --follow -- drinks.md
```

5. Change the layout:

```bash
git log --stat -1 prices-merged^2
git log --format="%h %an: %s" --date=short -3
```

6. Compare branches with ranges:

```bash
git log --oneline main..feature/prices
git log --oneline feature/prices..main
git log --left-right --oneline feature/tea...feature/prices
```

7. Count people and look at lines:

```bash
git shortlog -sn HEAD
git blame -L 3,5 drinks.md
```

Use the Check it card after this one.

**What you should see:** (1) The three newest commits, then six lines of graph that include commits of the side branches. (2) Four commits by Sam (`Add lunch note`, `Add parking note`, `Remove espresso special` and `Add contact page`); three commits made on 12 and 13 March (`Add tea price`, `Add parking note`, `Add price list`); then four commits with "price" in the message, one of them the merge, whose message says "prices". (3) `Remove espresso special` and `Add espresso special`; then `Set coffee price to zero` and `Add price list`. (4) Three commits for the plain path, six with `--follow`: the older commits of the same file under its old name, `menu.md`. (5) One line `prices.md | 1 +`, and three lines of the form `3328d15 Sam Example: Add lunch note`. (6) Empty output for the first range (nothing on `feature/prices` is missing from `main`), four commits for the second (the merge and later), and for the three-dot form the commits of both branches, each starting with `<` or `>`. (7) `11 Practice Person` and `4 Sam Example`, then three lines like `^346492c menu.md   (Practice Person 2026-03-02 10:00:00 +0100 3) - Coffee`; the IDs and the time zone will differ for you. The `^` in front of the oldest ID means the line goes back to the first commit.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read.

```bash
git log --oneline --author="<a teammate's name>" -10
git log --oneline --since="1 week ago"
git shortlog -sn --no-merges HEAD
git log --oneline -S "<a function or word you know>"
```

- How many commits did the team make in the last week? Who made them?
- Pick a setting or a word in your code. Which commit introduced it? Does the message explain why?
- Run `git log --oneline --all --graph -20`. Are there branches nobody remembers?

Questions to bring to the team:

- Do we put ticket numbers in commit messages so `--grep` can find them?
- Which `git log` command would we like in the playbook for "who changed this and why"?

## 5 · Check yourself

1. How do you stop `git log` after five commits? **`git log -n 5` or `git log -5`.**
2. What is the difference between `--grep` and `-S`? **`--grep` searches commit messages; `-S` searches the changes, for commits where the number of occurrences of a string changed.**
3. Which option follows a file across a rename? **`--follow`, used with one file: `git log --follow -- <file>`.**
4. What does `main..feature` show? **The commits that are on `feature` but not on `main`.**
5. What does `git shortlog -sn` show? **How many commits each author made, biggest first.**

## 6 · Playbook note

In section 9 of your team Git playbook, write one line: which `git log` command do we use to find "who changed this line, and why"? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-log`, `git-shortlog`, `git-blame` and `gitrevisions` (the `..` and `...` forms) manual pages.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, "Viewing the Commit History", and chapter 7, "Git Tools".
- roadmap.sh, "Git and GitHub": topic names "git log" and "git blame" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a library catalogue. You can walk every shelf in order. Or you can ask a question. Everything by this author. Everything from last spring. Every book that mentions a lighthouse.

Git log is the catalogue of your project. Its options are the questions.

First, layout. Dash dash oneline gives one line per commit. Dash dash graph draws the branches. Dash dash all adds every branch and tag. Dash n and a number stops after that many. Dash dash stat lists the files each commit touched. And dash p shows the full change.

[ pause ]

Then filters. Dash dash author. Dash dash since and dash dash until, with dates. Write them with a time, because a bare date gets the current time of day added. Dash dash grep searches the commit message. A path after two dashes shows only commits that touched that file. And dash dash follow keeps following one file across a rename.

[ pause ]

Now the clever one. Dash capital S, then a word. This is the pickaxe. It finds the commits where the number of times that word appears changed. So it finds when a word was added, or removed. Dash capital G takes a pattern, and finds commits whose change matches it. Grep reads messages. The pickaxe reads the code.

[ pause ]

Ranges. A, two dots, B, means: what B has that A does not. Main, two dots, feature, is what a branch would bring to main. Three dots means: what each side has that the other lacks.

And two quick helpers. Git shortlog, dash s n, counts commits per person. Git blame with dash capital L and two numbers shows who last changed each of those lines. Use it to know who to ask. The commit message tells you why.

Try it now. Ask the practice repo five questions, and read the answers.

A good habit: before you scroll, ask a question. Who? Author. When? Since and until. Why? Grep. What changed? The pickaxe. Which file? A path, and follow. The log answers all of them.

</details>
