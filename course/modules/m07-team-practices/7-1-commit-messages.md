# Lesson 7.1 · Commit messages

**Covers:** the team's written rule for commit messages: the subject line (imperative, about 50 characters, no full stop), the blank line and the body that explains why; the Conventional Commits style with types, scopes and the `!` and `BREAKING CHANGE` marks for breaking changes; trailers such as `Co-authored-by` and `Signed-off-by`; fixing the last message with `git commit --amend` while it is still unpushed. **Does not cover:** one change per commit and the first look at subject and body (Lesson [1.3](../m01-repository-basics/1-3-committing-changes-well.md)), amending and rewriting older commits in depth (Lesson [9.6](../m09-history-undo-and-rewriting/9-6-amend-and-interactive-rebase.md)), tidying a branch before it is shared (Lesson [7.6](7-6-a-clean-git-history.md)), or making Git refuse a bad message with a `commit-msg` hook (Lesson [10.4](../m10-tags-releases-and-hooks/10-4-pre-commit-and-commit-msg-hooks.md)).

## 1 · The idea

Think of the subject lines in a newspaper's table of contents. A reader scans them to decide where to look. If every title says "Update" or "Misc", the table is useless. A commit message is read the same way: most readers see only the subject, in a one-line log, and only the curious open the body.

In Lesson [1.3](../m01-repository-basics/1-3-committing-changes-well.md) you wrote a subject and a body. A team turns that habit into **a written rule**, so every message in the history looks like it came from the same hand. A common rule has these parts:

- **Subject in the imperative.** Write what the commit does, as an order: "Add parking info", "Fix lunch time". A handy test: the subject should complete the sentence "If applied, this commit will ...".
- **About 50 characters, no full stop.** Short subjects fit in one-line logs and on GitHub's lists. Many tools cut long ones. Treat 50 as a target and 72 as a hard limit.
- **A blank line, then a body.** The body says *why*: the problem, the choice you made and anything a reviewer should know. The diff already shows *what* changed. Wrap body lines at about 72 characters.

**Conventional Commits** is a popular shape for the subject. It adds a **type**, an optional **scope** in brackets and a colon before the description: `type(scope): description`. Common types are `feat` (a new feature), `fix` (a bug fix), `docs`, `refactor`, `test`, `chore` (routine work) and `ci`. The scope names the part of the project, for example `feat(menu): add tea prices`. Tools can read this shape to build a changelog or choose the next version number. If your team does not need that, plain imperative subjects are also a fine rule. It is a team choice; what matters is that it is written down.

**Breaking changes.** If the change will break people who use your project (a renamed setting, a removed option), say so in two ways: put `!` before the colon, as in `feat!: rename the notes heading`, and add a line in the footer that starts with `BREAKING CHANGE:` and explains what breaks.

**Trailers.** A **trailer** is a `Key: value` line at the very end of the message, after a blank line. Git and GitHub understand a few:

- `Co-authored-by: Name <email>` credits a second person. GitHub shows both people on the commit.
- `Signed-off-by: Name <email>` says you have the right to submit this change. Some projects require it. `git commit -s` adds it for you.

`git commit --trailer "Key: value"` adds a trailer without opening the editor.

**Fixing the last message.** `git commit --amend` replaces the most recent commit with a new one, so you can reword its message. Do this only while the commit is **unpushed**, meaning only on your computer. After you push, others may have built on that commit, and replacing it causes trouble (Lesson [9.6](../m09-history-undo-and-rewriting/9-6-amend-and-interactive-rebase.md) and Lesson [9.7](../m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md)).

## 2 · Why it matters

- **A good subject answers "what is this?" without opening the commit.** People scan `git log --oneline` far more often than they read diffs.
- **The body keeps the reason alive.** In a year nobody remembers why the price went up. The message does, if you wrote it.
- **A shared shape makes tools possible.** Changelogs, version numbers and a `commit-msg` hook (Lesson [10.4](../m10-tags-releases-and-hooks/10-4-pre-commit-and-commit-msg-hooks.md)) can only work if every message follows the same rule.
- **Credit goes where it belongs.** Trailers record pair work and sign-offs in a form tools can read.

## 3 · Try it

Fifteen minutes, in your practice folder.

1. Start a repository with one plain commit:

```bash
cd ~/git-practice
git init messages
cd messages
echo "# Team notes" > notes.md
git add notes.md
git commit -m "Add team notes"
```

2. A feature, with a body and a co-author trailer:

```bash
echo "- Stand-up at 9:30" >> notes.md
git add notes.md
git commit -m "feat(notes): add a stand-up section" -m "The team asked for one fixed place to write the stand-up time." --trailer "Co-authored-by: Sam Example <sam@example.com>"
git log -1
```

3. A fix, signed off:

```bash
echo "- Lunch at 12:00" >> notes.md
git add notes.md
git commit -s -m "fix: correct the lunch time"
git log -1 --format=%B
```

4. A breaking change:

```bash
echo "# Team notes (shared)" > notes.md
echo "- Stand-up at 9:30" >> notes.md
git add notes.md
git commit -m "feat!: rename the notes heading" -m "BREAKING CHANGE: links to the old heading no longer work."
git log -1 --format=%B
```

5. A careless message, then the repair while it is still unpushed:

```bash
echo "- Retro on Fridays" >> notes.md
git add notes.md
git commit -m "updated stuff"
git commit --amend -m "docs: add the Friday retro"
git log --oneline
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 7.1`. It reads the messages in `~/git-practice/messages` and checks the Conventional Commits shape, the body, the trailers, the breaking-change footer and that the careless message is gone.

**What you should see:** (1) one commit, `Add team notes`. (2) `[main 3c8d1e5] feat(notes): add a stand-up section` and then a `git log -1` listing with the subject, the body line and `Co-authored-by: Sam Example <sam@example.com>` at the end; your commit ID, author and date differ. (3) The message `fix: correct the lunch time`, a blank line, and `Signed-off-by: ` followed by your own name and email from Lesson 0.3. (4) `feat!: rename the notes heading`, a blank line, and the `BREAKING CHANGE:` line. (5) After the amend, `git log --oneline` shows five commits, and the newest is `docs: add the Friday retro`; "updated stuff" is gone, and so is its old ID.

## 4 · In your repo

Read your team's real habits first. These commands only read.

```bash
git log --oneline -20
git log -5 --format=%B
git shortlog -sn --since="3 months ago"
```

- Can you tell from the subjects alone what happened? Count the ones that say only "fix", "update" or "wip".
- Is there already a shape (a type, a ticket number)? Do the last twenty subjects follow it?
- Do bodies exist at all? When one does, does it say why?

Questions to bring to the team:

- Do we use Conventional Commits, or plain imperative subjects? Who decides?
- Which trailers do we require (a ticket reference, `Signed-off-by`), and which do we welcome (`Co-authored-by`)?
- When is `git commit --amend` fine, and from which moment (the first push) is it not?

## 5 · Check yourself

1. Which tense does a good subject use, and what is the test? **The imperative ("Add", "Fix"); it should complete "If applied, this commit will ...".**
2. What belongs in the body? **The reason for the change (the why), not a repeat of the diff.**
3. How do you mark a breaking change in Conventional Commits? **Put `!` before the colon and add a `BREAKING CHANGE:` footer explaining what breaks.**
4. What is `Co-authored-by` and where does it go? **A trailer line at the end of the message that credits a second author, in the form `Co-authored-by: Name <email>`.**
5. When is `git commit --amend` safe for a message? **While the commit is unpushed; after pushing, others may have built on it.**

## 6 · Playbook note

In section 7 of your team Git playbook, write the commit message rule in your own words: the subject style (imperative, maximum length, Conventional Commits or not), whether a body is required, and which trailers matter. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-commit` (including `--amend`, `--signoff` and `--trailer`) and `git-interpret-trailers` manual pages.
- The Conventional Commits specification, version 1.0.0 (conventionalcommits.org), for types, scopes and the breaking-change marks.
- GitHub Docs: "Creating a commit with multiple authors" (the `Co-authored-by` trailer).
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 5, "Distributed Git", the section on commit guidelines.
- roadmap.sh, "Git and GitHub": topic name "Commit messages" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of the table of contents of a newspaper. You scan the titles to decide where to look. If every title says "Update", the table is useless.

A commit message is read the same way. Most people see only the first line, in a one-line log. So a team writes a rule down, and every message follows it.

The rule is short. Subject in the imperative: "Add parking info", not "Added" or "Adds". Test it: the subject should finish the sentence, "If applied, this commit will". Keep it near fifty characters, with no full stop. Then a blank line. Then a body that says why. The diff already shows what changed. The message is where the reason lives.

[ pause ]

Many teams add Conventional Commits. A type, maybe a scope in brackets, a colon, then the description. Feat for a new feature. Fix for a bug fix. Docs, refactor, test, chore. Tools can read that shape to build a changelog or pick the next version number. If you don't need that, plain imperative subjects are fine too. The important part is that the rule is written down.

If a change will break the people who use your project, say so twice. Put an exclamation mark before the colon, and add a footer line that starts with "BREAKING CHANGE" and explains what breaks.

[ pause ]

At the end of a message you can add trailers. Co-authored-by credits a second person. Signed-off-by says you have the right to send this change; git commit dash s adds it. And git commit dash dash trailer adds one without opening the editor.

Last: you wrote a bad message. Git commit dash dash amend replaces the last commit, so you can reword it. But only while it is unpushed. After you push, other people may stand on that commit.

Try it now. Make five commits in your practice repo, one of each kind, then repair a careless one. Run the check, and then look at your team's real log. How many subjects say only "fix"?

</details>
