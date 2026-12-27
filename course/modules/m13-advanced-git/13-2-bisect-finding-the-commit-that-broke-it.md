# Lesson 13.2 · bisect: finding the commit that broke it

**Covers:** hunting for the commit that introduced a problem with `git bisect`: `start`, `bad`, `good`, `skip`, `log` and `reset`; letting a script do the testing with `git bisect run` and its exit codes (0 good, 1 to 127 bad, 125 skip); the terms `old` and `new` when "good" and "bad" do not fit. **Does not cover:** searching the log by text or author (Lesson [9.3](../m09-history-undo-and-rewriting/9-3-git-log-options.md)), reading who wrote a line (`git blame`), undoing the culprit once found (Lesson [9.4](../m09-history-undo-and-rewriting/9-4-undoing-with-git-revert.md)), or getting lost commits back (Lesson [13.1](13-1-reflog-getting-work-back.md)).

## 1 · The idea

Think of a number-guessing game. I pick a number between 1 and 1,000. If you guess one by one, it takes up to 1,000 tries. If you always guess the middle and I answer "higher" or "lower", ten guesses are enough. Each answer throws away half of what is left.

A broken feature is the same game. Somewhere in 30 commits (or 300) a commit made the problem start. Reading them all is slow. **`git bisect`** plays the guessing game for you: it checks out the commit in the middle, you say whether the problem is there, and it halves the range again. The number of tests grows with the logarithm of the history: about five tests for 30 commits, about ten for 1,000.

**What you need.** Two commits: one where the problem is present (**bad**, usually the current one) and one from before it started (**good**, for example a release tag) and a way to tell good from bad: you looking, or better a script.

**The manual way.**

```bash
git bisect start
git bisect bad
git bisect good v1.0
```

Git moves to a commit halfway between them (the working directory now holds that old version; you are on a detached `HEAD`, Lesson [9.2](../m09-history-undo-and-rewriting/9-2-head-and-detached-head.md)) and prints how many steps are left. You test, then answer `git bisect good` or `git bisect bad`. When Git has narrowed it to one commit it prints `<ID> is the first bad commit` with its message and the files it changed.

- **`git bisect skip`** says "I cannot test this one" (the code does not build, a file is missing). Git picks a neighbour. If too many commits around the culprit are skipped, Git can only name a small group of suspects.
- **`git bisect log`** prints your answers so far; it is a replayable record, handy for a ticket.
- **`git bisect reset`** ends the hunt and puts you back on the branch you started from. **Always finish with it**: until then the repository is in the middle of an operation and `.git/BISECT_LOG` exists.

**Let a script do it.** `git bisect run <command>` runs your command on each commit and reads its **exit code** (the number a program returns when it ends):

| Exit code | Meaning to bisect |
|---|---|
| `0` | this commit is good |
| `1` to `127`, except `125` | this commit is bad |
| `125` | cannot test this commit: skip it |
| above `127` | stop: something is wrong with the script itself |

A test script in a repository might look like `./test.sh`. It must run without questions and give a clear answer. Keep the script in a place Git will not change while it moves between commits: bisect checks out old versions, so a script that is itself tracked is replaced by its old version too (fine if it has not changed; otherwise keep a copy outside the repository and run it by full path).

**Other words for good and bad.** If you hunt for "the commit that fixed it" or "when did the page become fast", good and bad are confusing. Use `git bisect start --term-old=works --term-new=broken` (or the built-in `git bisect old` and `git bisect new`) and answer with your own words.

**Not for everything.** Bisect finds a change that is reproducible and was present in a straight range of commits. A merge-heavy history works, but a problem that comes and goes (a flaky test) will mislead it.

## 2 · Why it matters

- **It turns "who broke it?" into a test.** You get the commit, not an opinion, and the commit shows its author, message and diff.
- **It is fast.** Five steps for 30 commits and ten for 1,000, with a script, in minutes while you do something else.
- **It rewards small commits.** A one-purpose commit (Lesson [1.3](../m01-repository-basics/1-3-committing-changes-well.md)) makes the culprit easy to understand. A giant commit just moves the question.
- **It pairs with revert.** Once you know the commit, Lesson [9.4](../m09-history-undo-and-rewriting/9-4-undoing-with-git-revert.md) gives the safe undo.

## 3 · Try it

Twenty minutes. The practice repository has 30 commits, a tag `v1.0` on a good one, and a test script.

1. Build it and see the test fail on the latest commit but pass on the tag:

```bash
bash ~/git-github-course/practice/m13-bisect.sh
cd ~/git-practice/bisect-lab
./test.sh
git switch --detach v1.0
./test.sh
git switch main
```

2. **By hand.** Start, name the two ends, and answer the first two questions yourself:

```bash
git bisect start
git bisect bad
git bisect good v1.0
./test.sh
git bisect good
./test.sh
git bisect bad
./test.sh
echo $?
git bisect skip
git bisect reset
```

3. **With a script.** Let Git run `./test.sh` itself, then read the record:

```bash
git bisect start HEAD v1.0
git bisect run ./test.sh
git bisect log
```

4. Write down the answer as a tag (use the ID Git printed, yours will differ from `5d1192e`), then end the hunt:

```bash
git tag first-bad 5d1192e
git show --stat first-bad
git bisect reset
git status
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 13.2`. It looks at `~/git-practice/bisect-lab`: the tag `first-bad` is on the commit that broke the prices, the commit before it passes the test, you are back on `main`, and no bisect is running.

**What you should see:** (1) `FAIL: prices add up to 5, not 9` on `main` and `ok: prices add up to 9` on `v1.0`. (2) Git says `Bisecting: 10 revisions left to test after this (roughly 4 steps)` and moves to `Add note 19`, which prints `ok`, so answer good; the next, `Add note 24`, prints `FAIL`, so answer bad; the third, `Move prices aside while reorganising`, prints nothing and `echo $?` shows `125`, so skip. Git then moves to `Put prices back`. `git bisect reset` ends with `Switched to branch 'main'`. (3) The script runs on five commits: `Add note 19` ok, `Add note 24` FAIL, the "Move prices aside" commit gives no answer (exit 125, so it is skipped), `Put prices back` ok, then the culprit FAIL. Git prints `<ID> is the first bad commit` for `Switch tea to the new supplier price`, with `prices.txt | 2 +-`. The log lists `git bisect start`, the good and bad answers, one `# skip:` line and `# first bad commit:`. (4) The commit shown by `git show --stat` changes one line of `prices.txt` (`tea=2` becomes `tea=-2`). `git status` says `On branch main` and `nothing to commit, working tree clean`.

## 4 · In your repo

Read-only first: you can learn how much work a hunt would be before you ever need it.

```bash
git tag --list
git log --oneline | wc -l
git rev-list --count v1.0..HEAD
```

(Replace `v1.0` with a real tag.) The last number is how many commits lie between a release and today; a hunt needs about as many steps as the number of times you can halve it.

- Does your project have one command that tells good from bad (a test, a build, a linter)? That is your bisect script. If it needs a database or a server, ask whether it can run on its own.
- Does your history have tags or release branches to use as the "good" end?
- If you ever bisect real code, do it in a spare clone or a worktree (Lesson [13.3](13-3-worktree-two-branches-at-once.md)), because it moves the files under your editor.

Questions to bring to the team:

- Which command should be "the" test for a hunt in our main repository?
- Do we tag releases, so that there is always a known-good starting point?

## 5 · Check yourself

1. How many tests does bisect need for 1,000 commits? **About ten: each answer halves the range.**
2. What two things must you tell Git before it can start halving? **One bad commit and one good commit.**
3. What does exit code 125 mean in `git bisect run`? **"Cannot test this commit: skip it."**
4. What must you always run when the hunt is over? **`git bisect reset`, which returns you to your branch.**
5. When are `old` and `new` better than `good` and `bad`? **When you look for the commit that fixed or changed something, not broke it.**

## 6 · Playbook note

In section 13 of your team Git playbook, write one line: which command or script tells "good" from "bad" in your main repository, so that a hunt can start with `git bisect run`? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-bisect` manual page, including "Bisect run" and the exit code rules.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 7, "Git Tools", "Debugging with Git", "Binary Search".
- roadmap.sh, "Git and GitHub": topic name "bisect" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a number guessing game. I pick a number from one to a thousand. If you guess one by one, it could take a thousand tries. If you always guess the middle, and I say higher or lower, ten guesses are enough. Every answer throws away half.

A broken feature is the same game. Somewhere in thirty commits, one of them made the problem start. Git bisect plays the guessing game for you.

[ pause ]

You tell Git two things. A commit where it's broken: usually the current one. And a commit where it still worked: say, a release tag. Git bisect start, git bisect bad, git bisect good, and the tag.

Git checks out the commit in the middle. You test. You say good, or bad. Git halves the range again. Five tests for thirty commits. Ten for a thousand. At the end, Git prints: this is the first bad commit, with its author, message and files.

If you can't test a commit, say git bisect skip. If you want to see your answers, git bisect log. And when you're done, always run git bisect reset. It puts you back on your branch.

[ pause ]

Better still, let a script do the testing. Git bisect run, and the name of a script. Git runs it on each commit and reads the exit code. Zero means good. One to one twenty-seven means bad, except one twenty-five, which means: can't test this one, skip it. Anything above one twenty-seven stops the hunt, because the script itself is broken.

One more thing. Good and bad are confusing when you look for the commit that fixed something. Use old and new, or your own words, with the term options.

Bisect needs a problem that you can reproduce, every time. A flaky test will mislead it.

Try it now. Thirty commits, one broken price. Find it by hand first, then with a script. And finish with git bisect reset.

</details>
