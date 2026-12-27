# Lesson 10.4 · pre-commit and commit-msg hooks

**Covers:** writing a `pre-commit` hook that stops a commit holding a merge-conflict marker, a "do not commit" marker or a very large file; writing a `commit-msg` hook that enforces the Conventional Commits subject; what the hooks receive (the staged files, the name of the message file), exit codes, error messages that help, and testing a hook by hand before trusting it. **Does not cover:** what hooks are and how a team shares them (Lesson [10.3](10-3-git-hooks-what-why-client-and-server.md)), the pre-push, post-checkout and post-update hooks (Lesson [10.5](10-5-pre-push-post-checkout-and-post-update-hooks.md)), the commit message rule itself and why a team chooses it (Lesson [7.1](../m07-team-practices/7-1-commit-messages.md)), or secret scanners and the never-commit list (Lesson [1.4](../m01-repository-basics/1-4-ignoring-files-with-gitignore.md)).

## 1 · The idea

Think of the last look at a letter before you post it. You check the address, you check the stamp, and you check that you did not leave a sticky note on it saying "ask Anna before sending". Those are quick checks, done at the last moment, by the person who is about to post.

Two hooks do this for a commit.

**`pre-commit`** runs when you run `git commit`, **before** Git asks for a message. It looks at what is staged. If it exits with a non-zero status, the commit is cancelled and nothing is stored. This is the place for checks on the content:

- **A conflict marker.** After a merge conflict (Lesson [4.4](../m04-merge-strategies-and-conflicts/4-4-handling-conflicts.md)) a file can still hold lines that start with `<<<<<<<` or `>>>>>>>`. Committing them breaks the file.
- **A "do not commit" marker.** While you work you may write `DO NOT COMMIT` next to a test password, a debug switch or a half-done idea. The hook turns that note into a real stop.
- **A very large file.** One huge file added by mistake stays in the history for good, in every clone.

The hook must look at the **staged** version of a file, not the file on your desk, because only the staged version goes into the commit (Lesson [1.2](../m01-repository-basics/1-2-working-directory-staging-area-and-commits.md)). Two commands help:

- `git diff --cached --name-only --diff-filter=ACM` lists the staged files that are added, copied or modified (not deleted ones).
- `git diff --cached -U0` prints only the staged changes, with no surrounding lines. Every added line starts with `+`.

**`commit-msg`** runs after you have written the message and **before** the commit is stored. Git saves the message in a file and passes the file's name as the first argument, `$1`. The hook reads the file. If it exits with a non-zero status, the commit is cancelled and your message is kept in `.git/COMMIT_EDITMSG` so you can fix it. (Git has already dropped lines that start with `#`, the comment lines of the editor.) This is where the team's message rule from Lesson [7.1](../m07-team-practices/7-1-commit-messages.md) becomes a check. The Conventional Commits subject is `type(scope): description`, for example `feat(menu): add tea prices`. A pattern for it:

```
^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9._/-]+\))?!?: .+
```

Read it left to right: a type from the list, an optional scope in brackets, an optional `!` for a breaking change, a colon, a space and at least one character. The hook should also let through messages that Git writes itself: `Merge branch ...`, `Revert "..."`, and `fixup!` or `squash!` commits (Lesson [7.6](../m07-team-practices/7-6-a-clean-git-history.md)).

**Exit codes.** A shell script ends with the status of its last command, or with the number you give to `exit`. Status 0 means yes; 1 (or any other non-zero number) means no. Write errors to standard error with `>&2`, so they show up on your screen even when a tool captures normal output. A good message says three things: which hook said no, what was wrong, and how to fix it. "pre-commit: failed" helps nobody.

**Test before you trust.** A hook that refuses everything gets switched off by the whole team on day one; a hook that accepts everything gives false comfort. So test it with a bad input and a good one. You can run a hook by hand, and you can read its exit status with `echo $?`:

```bash
.githooks/commit-msg message.txt
echo $?
```

Two cautions. First, matching text in `sh` is easy to get wrong for odd file names; the hooks in this lesson are simple on purpose and do not handle names with line breaks. Second, hooks only look at what you ask them to: a marker spelled `do not commit` in lower case passes the check below, because it searches for the exact capital letters. Decide how strict your team wants to be. The finished, commented versions of these hooks are in the [release checklist and hooks pack](../../kit/release-checklist-and-hooks.md), and they give each failing file its own message.

## 2 · Why it matters

- **The cheapest place to fix a mistake is before it exists.** A refused commit costs seconds; a bad file in the history costs a rewrite (Lesson [9.7](../m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md)).
- **A message rule that a tool checks gets followed.** People forget a written rule; they do not forget an error on their own screen.
- **Machine-readable messages unlock tools.** Changelogs and version bumps can only read commits that follow the same shape (Lesson [10.1](10-1-tags.md)).
- **Small hooks are easy to trust.** A hook of twenty lines that you tested is better than a clever one nobody understands.

## 3 · Try it

Twenty minutes, in the hooks lab from Lesson [10.3](10-3-git-hooks-what-why-client-and-server.md): `~/git-practice/hooks-lab/work`. If you do not have it, run `bash ~/git-github-course/practice/m10-hooks-lab.sh` and then, in `work`, do steps 2 and 3 of Lesson 10.3 (create `.githooks/pre-commit` and set `core.hooksPath`).

1. Write the pre-commit hook. It replaces the tiny one from Lesson 10.3:

```bash
cd ~/git-practice/hooks-lab/work
cat > .githooks/pre-commit <<'EOF'
#!/bin/sh
# Stops a commit that has a conflict marker, a "do not commit" marker or a file over 1 MB.
marker="DO NOT"" COMMIT"
status=0
added=$(git diff --cached -U0 --diff-filter=ACM)

if printf '%s\n' "$added" | grep -Eq '^\+(<<<<<<<|>>>>>>>)( |$)'; then
  echo "pre-commit: a merge conflict marker is staged. Resolve the conflict first." >&2
  status=1
fi

if printf '%s\n' "$added" | grep -q "^+.*$marker"; then
  echo "pre-commit: a line with $marker is staged. Remove it first." >&2
  status=1
fi

big=$(git diff --cached --name-only --diff-filter=ACM | while IFS= read -r f; do
  [ "$(git cat-file -s ":$f")" -gt 1048576 ] && echo "$f"
done)
if [ -n "$big" ]; then
  echo "pre-commit: this file is over 1 MB: $big" >&2
  status=1
fi

exit $status
EOF
```

2. Write the commit-msg hook and make both executable:

```bash
cat > .githooks/commit-msg <<'EOF'
#!/bin/sh
# The subject must look like  type(scope): description  and be at most 72 characters.
# Git passes the name of the file that holds the message as $1.
subject=$(grep -v '^#' "$1" | sed -n '1p')

case "$subject" in
  "Merge "*|"Revert "*|"fixup! "*|"squash! "*) exit 0 ;;
esac

if ! printf '%s\n' "$subject" | grep -Eq '^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9._/-]+\))?!?: .+'; then
  echo "commit-msg: use  type(scope): description  (types: feat, fix, docs, ...)" >&2
  echo "  yours: $subject" >&2
  exit 1
fi

if [ "${#subject}" -gt 72 ]; then
  echo "commit-msg: the subject has ${#subject} characters; the limit is 72." >&2
  exit 1
fi
EOF
chmod +x .githooks/pre-commit .githooks/commit-msg
```

3. Test commit-msg by hand, with a bad message and a good one:

```bash
echo "updated stuff" > ../msg.txt
.githooks/commit-msg ../msg.txt
echo "exit code: $?"
echo "docs: add the retro" > ../msg.txt
.githooks/commit-msg ../msg.txt
echo "exit code: $?"
```

4. Try it for real: a bad message, then a good one:

```bash
echo "- Lunch at 12:00" >> notes.md
git add notes.md
git commit -m "updated stuff"
git commit -m "docs: add the lunch time"
```

5. Try to commit a marker, a conflict marker and a large file. Each one should be refused; unstage it each time:

```bash
echo "TODO: DO NOT COMMIT this line" > scratch.md
git add scratch.md
git commit -m "chore: add scratch"
git restore --staged scratch.md

printf '<<<<<<< HEAD\nours\n=======\ntheirs\n>>>>>>> other\n' > conflict.md
git add conflict.md
git commit -m "fix: add conflict file"
git restore --staged conflict.md

head -c 2000000 /dev/zero > big.bin
git add big.bin
git commit -m "chore: add big file"
git restore --staged big.bin
git status --short
```

6. The hooks themselves go in a commit, like any other file. This also tests that your own hook lets a clean change through:

```bash
git add .githooks
git commit -m "chore: add pre-commit and commit-msg hooks"
git log --oneline
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 10.4`. It looks at `~/git-practice/hooks-lab/work` and runs your two hooks on good and bad input, so it tells you what they actually do, not only that the files exist.

**What you should see:** (1, 2) No output. (3) The first run prints `commit-msg: use  type(scope): description  (types: feat, fix, docs, ...)` and `  yours: updated stuff`, then `exit code: 1`; the second prints only `exit code: 0`. (4) The first commit prints the same two lines and no commit is made; your message is not lost, it is kept in `.git/COMMIT_EDITMSG`. The second prints `[main a1b2c3d] docs: add the lunch time` (your ID differs). (5) Three refusals: `pre-commit: a line with DO NOT COMMIT is staged. Remove it first.`, `pre-commit: a merge conflict marker is staged. Resolve the conflict first.` and `pre-commit: this file is over 1 MB: big.bin`. After the last unstage, `git status --short` lists `?? big.bin`, `?? conflict.md` and `?? scratch.md`: still on your desk, never committed. (6) A commit with `create mode 100755 .githooks/commit-msg`, and a log whose newest line is `chore: add pre-commit and commit-msg hooks`.

## 4 · In your repo

Read-only first. Do not install anything yet.

```bash
git log --format=%s -30 | grep -vE '^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\(.+\))?!?: ' | head
git grep -n -E '^(<<<<<<<|>>>>>>>)( |$)' || echo "no conflict markers in the files"
git ls-files -z | xargs -0 ls -l 2>/dev/null | sort -k5 -n -r | head -5
```

- How many of the last thirty subjects would your commit-msg hook have refused? If it is most of them, the team has not adopted the rule yet: agree on the rule first (Lesson [7.1](../m07-team-practices/7-1-commit-messages.md)) before you automate it.
- Does your history already hold a conflict marker or a very large file? Those are exactly what the hook would have caught.
- What would your team write as a "do not commit" marker, and which other patterns deserve a stop: a private key header, a test password?

Putting a hook into a shared repository changes everyone's daily work. Agree with your team first, announce the one setup command, and keep `--no-verify` as the way out for emergencies.

Questions to bring to the team:

- What is the biggest file we allow in the repository?
- Do we enforce Conventional Commits with a hook, in CI, or only by review?
- Which messages are allowed through unchecked (merges, reverts, `fixup!`)?

## 5 · Check yourself

1. When does `pre-commit` run, and when does `commit-msg` run? **`pre-commit` runs on `git commit` before the message is asked for; `commit-msg` runs after the message is written and before the commit is stored.**
2. How does `commit-msg` get the message? **Git saves it in a file and passes the file's name as the first argument, `$1`.**
3. Why should the hook read the staged version of a file? **Only the staged version goes into the commit; the file on your desk may differ.**
4. What does `exit 1` do in a `pre-commit` hook? **It cancels the commit: nothing is stored.**
5. How do you test a hook before trusting it? **Run it by hand with a bad input and a good one and read `echo $?`: non-zero for the bad one, 0 for the good one.**

## 6 · Playbook note

In section 10 of your team Git playbook, write which checks the pre-commit hook makes (conflict markers, the marker words, the size limit in kilobytes) and which subject pattern the commit-msg hook enforces. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `githooks` (the `pre-commit` and `commit-msg` hooks), `git-diff` (`--cached`, `--diff-filter`) and `git-cat-file` manual pages.
- The Conventional Commits specification, version 1.0.0 (conventionalcommits.org), for the subject shape.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 8, the sections on client-side hooks and on an example enforcement policy.
- roadmap.sh, "Git and GitHub": topic names "Git hooks" and "pre-commit" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of the last look at a letter before you post it. Is the address right? Is there a stamp? Did I leave a sticky note on it that says "ask Anna before sending"? Quick checks, at the last moment, by the person who is about to post.

Two hooks do this for a commit.

The pre-commit hook runs when you type git commit, before Git asks for a message. It looks at what's staged. Exit with a non-zero number, and the commit is cancelled. Nothing is stored. Good things to check: a leftover conflict marker, a line that says DO NOT COMMIT, and a very large file that would stay in the history forever.

One detail. Look at the staged version of the file, not the one on your desk. Only the staged version goes into the commit.

[ pause ]

The commit-msg hook runs after you wrote the message, before the commit is stored. Git saves the message in a file and hands you its name as the first argument. The hook reads it. Does the subject match type, optional scope, colon, description? If not, exit one, and say what was wrong, and how to fix it.

Let Git's own messages through: merges, reverts, fixup commits.

[ pause ]

The exit code is the answer. Zero means yes. Anything else means no. Write your error to standard error, so it always reaches the screen. And say which hook spoke, what was wrong, and what to do.

And test. Run the hook by hand with a bad input, and with a good one. Read the exit code with echo dollar question mark. A hook that refuses everything gets switched off on day one. A hook that accepts everything is a false comfort.

Try it now. Write both hooks, break them on purpose, and commit them. Then run the check. It will run your hooks on good and bad input.

</details>
