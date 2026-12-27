# Lesson 13.4 · Git attributes

**Covers:** the `.gitattributes` file, which tells Git how to treat files that match a pattern; line endings with `text=auto`, `eol=lf` and `eol=crlf`; marking `binary` files and switching off diffs with `-diff`; the `linguist-generated` and `linguist-vendored` hints that GitHub reads; `merge=ours` and why it needs a setting; `export-ignore` for `git archive`; checking with `git check-attr`; applying a new rule to old files with `git add --renormalize .`. **Does not cover:** which files to leave out of Git altogether (Lesson [1.4](../m01-repository-basics/1-4-ignoring-files-with-gitignore.md)), large files stored outside the repository (Lesson [13.5](13-5-git-lfs.md)), hooks that check files before a commit (Lesson [10.3](../m10-tags-releases-and-hooks/10-3-git-hooks-what-why-client-and-server.md)), or resolving conflicts by hand (Lesson [4.4](../m04-merge-strategies-and-conflicts/4-4-handling-conflicts.md)).

## 1 · The idea

A post office sorts parcels by what is written on them: "fragile", "keep upright", "do not open". Git treats every file the same way unless you stick labels on. **Attributes** are those labels. You write them in a plain text file called **`.gitattributes`**, usually in the top folder of the repository, and you commit it so that everyone gets the same labels. Each line is a **pattern** (like in `.gitignore`, Lesson [1.4](../m01-repository-basics/1-4-ignoring-files-with-gitignore.md)) followed by attributes:

```
*.sh text eol=lf
```

An attribute can be **set** (`text`), **unset** (`-text`), given a value (`eol=lf`) or left alone. If several lines match a file, the later line wins.

**Line endings.** Windows ends a text line with two invisible characters (CRLF); macOS and Linux use one (LF). Mixed teams then commit files where every line "changed", or ship a script that Linux cannot run because of a stray `\r`. Attributes fix this for everyone:

- `* text=auto` lets Git decide which files are text, store them with LF inside the repository and convert on checkout as the platform wants. It is a good first line for almost every repository.
- `*.sh text eol=lf` forces LF in your working folder as well, for files where the wrong ending breaks things (shell scripts, Dockerfiles).
- `*.bat text eol=crlf` forces CRLF for files that Windows needs in that form.

**Binary files.** `*.png binary` is a shortcut for "do not convert, do not diff, do not merge as text". It stops Git from damaging an image. `-diff` alone (for example `package-lock.json -diff`) keeps the file as text but hides its long, unreadable line diff.

**Hints for GitHub.** GitHub reads some attributes, written with the prefix `linguist-`, when it shows a repository. `linguist-generated` marks a file as made by a tool, so its diff can be collapsed; `linguist-vendored` marks copied third-party code, so it can be left out of the language bar. Example: `dist/** linguist-generated`. These are hints for the web page only; Git itself ignores them. GitHub's Linguist documentation describes the exact effects, which can change.

**A merge rule.** `settings.env merge=ours` says "when both sides changed this file, keep our version". But `ours` is not built in: the name points at a **merge driver** that you define in your own Git configuration, with `git config merge.ours.driver true`. That setting lives in your `.git/config`, not in the committed file, so each person who clones must run it. Without it Git ignores the line and reports a conflict as usual. Use it rarely, because it hides real differences.

**Leaving files out of an archive.** `git archive` packs a commit into a tar or zip file, for example for a release. `docs/internal.md export-ignore` leaves that file out of the archive. It is still in the repository.

**Asking Git what it will do.** `git check-attr <attribute> -- <file>` prints the value Git sees for that file, and `git check-attr -a <file>` prints all of them. `git ls-files --eol` shows, for each file, the line ending stored in the repository (`i/`) and in your folder (`w/`), and which rule applied.

**Old files and new rules.** Attributes apply when Git adds a file. Files already committed with CRLF stay that way until you tell Git to look again: `git add --renormalize .` re-adds every tracked file under the current rules. Commit that change on its own, because it can touch many files.

## 2 · Why it matters

- **It ends the line-ending noise.** No more diffs where every line changed, and scripts that run the same on every computer.
- **It protects binary files.** Git never "fixes" the line endings inside an image or a font.
- **It keeps reviews readable.** Generated and lock files are marked, so they do not bury the real change.
- **It travels with the repository.** Because `.gitattributes` is committed, a new colleague gets the same behaviour on the first clone.

## 3 · Try it

Twenty minutes. The lab repository contains a script saved with Windows line endings, a lock file, built output, a fake image and an internal page.

1. Build it and look at what Git thinks of the files now:

```bash
bash ~/git-github-course/practice/m13-attributes.sh
cd ~/git-practice/attributes-lab
git ls-files --eol deploy.sh logo.png
git check-attr -a deploy.sh
```

2. Create `.gitattributes` in the top folder with these lines (paste them into your editor, or use the shell block). The course's [ready-made file](../../kit/files/.gitattributes) has more lines and comments:

```bash
cat > .gitattributes <<'EOF'
* text=auto
*.sh text eol=lf
*.png binary
package-lock.json -diff
dist/** linguist-generated
docs/internal.md export-ignore
EOF
```

3. Ask Git what it will do with five files:

```bash
git check-attr text eol diff -- deploy.sh package-lock.json logo.png
git check-attr linguist-generated export-ignore -- dist/app.min.js docs/internal.md
```

4. Apply the rules to the files already committed, and commit:

```bash
git add .gitattributes
git status --short
git add --renormalize .
git status --short
git commit -m "Add .gitattributes and normalise line endings"
git ls-files --eol deploy.sh
```

5. Pack a release archive and list what is in it:

```bash
git archive --format=tar HEAD | tar -t
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 13.4`. It looks at `~/git-practice/attributes-lab`: `.gitattributes` is committed, `git check-attr` gives the expected values for the example files, `deploy.sh` is stored with LF and the working directory is clean.

**What you should see:** (1) `i/crlf  w/crlf  attr/` for `deploy.sh` (CRLF stored and in your folder, no rule) and `i/-text w/-text` for `logo.png` (Git sees binary data); `git check-attr -a deploy.sh` prints nothing. (3) For `deploy.sh`: `text: set`, `eol: lf`, `diff: unspecified`; for `package-lock.json`: `text: auto`, `eol: unspecified`, `diff: unset`; for `logo.png`: `text: unset`, `eol: unspecified`, `diff: unset`; then `dist/app.min.js: linguist-generated: set`, `dist/app.min.js: export-ignore: unspecified` and `docs/internal.md: export-ignore: set`. (4) After adding the file, `git status --short` shows `A  .gitattributes` and ` M deploy.sh`: Git already sees that the script no longer matches the rule. After renormalizing the second line becomes `M  deploy.sh`. After the commit, `git ls-files --eol deploy.sh` reads `i/lf    w/crlf  attr/text eol=lf`: stored with LF, while your folder keeps CRLF until the file is checked out again. (5) The archive lists `.gitattributes`, `deploy.sh`, `dist/`, `dist/app.min.js`, `docs/`, `logo.png`, `notes.txt` and `package-lock.json`, but not `docs/internal.md`.

## 4 · In your repo

Read-only first.

```bash
ls -a | grep gitattributes
git ls-files --eol | grep -v "i/lf"
git config --get core.autocrlf
```

- Is there a `.gitattributes`? The second command lists files stored with something other than LF. A few binary files are normal; a text file listed as `i/crlf` or `i/mixed` is not.
- `core.autocrlf` is an older, per-person way to do part of the same job. A committed `.gitattributes` gives everyone the same result.
- Adding a rule changes how files are stored for the whole team. Agree with your team first, then open a pull request that holds only `.gitattributes` and the renormalized files. The [Recovery runbook](../../kit/recovery-runbook.md) comes with a commented [`.gitattributes`](../../kit/files/.gitattributes) to start from.

Questions to bring to the team:

- Which files must be LF whatever the operating system (scripts, Dockerfiles), and which must be CRLF?
- Which lock files and built folders should be marked generated, so reviews can skip them?

## 5 · Check yourself

1. Where do attributes live, and why commit the file? **In `.gitattributes`; committing it gives every clone the same rules.**
2. What does `* text=auto` do? **Git decides which files are text, stores them with LF and converts on checkout for the platform.**
3. Why does `merge=ours` do nothing without a setting? **`ours` is a driver you must define with `git config merge.ours.driver true`, in each clone.**
4. A rule was added, but old files still show CRLF in the repository. What now? **`git add --renormalize .`, then commit the change on its own.**
5. Which command shows the value Git sees for one attribute of one file? **`git check-attr <attribute> -- <file>`.**

## 6 · Playbook note

In section 13 of your team Git playbook, write one line: which line-ending rule does the repository use (`text=auto`, which files forced to LF or CRLF), and which files are marked binary, generated or export-ignore? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `gitattributes`, `git-check-attr` and `git-archive` manual pages; the `merge.<driver>.driver` entry in `git help config`.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 8, "Customizing Git", "Git Attributes".
- GitHub Docs, "Customizing how changed files appear on GitHub" (for the `linguist-` hints).
- roadmap.sh, "Git and GitHub": topic name "Git attributes" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A post office sorts parcels by what's written on them: fragile, keep upright, do not open. Git treats every file the same way, unless you stick labels on. Those labels are attributes. You write them in a plain text file called dot git attributes, and you commit it, so every clone gets the same labels.

Each line is a pattern, like in dot gitignore, followed by attributes. Star dot sh, text, eol equals lf.

The famous problem is line endings. Windows ends a line with two invisible characters. Mac and Linux use one. Mixed teams then commit files where every line changed, or ship a script Linux can't run. One line fixes most of it: star, text equals auto. Git stores text with the same ending inside the repository, and converts it on checkout. For scripts that must be LF everywhere, add eol equals lf.

[ pause ]

Binary files. Star dot png, binary. Git won't convert it, diff it, or merge it as text. And minus diff, on a lock file, hides its endless line diff.

GitHub reads hints with the prefix linguist. Linguist generated marks a file made by a tool, so its diff can fold away. Linguist vendored marks copied code, so it can stay out of the language bar. Git itself ignores them.

[ pause ]

Merge equals ours means: if both sides changed this file, keep ours. But ours isn't built in. You define it with git config merge dot ours dot driver true, in your own clone. Without that, Git ignores the line.

Export ignore leaves a file out of git archive downloads.

To ask Git what it will do: git check-attr, an attribute, dash dash, a file. And git ls-files, dash dash eol, shows line endings.

Rules apply when a file is added. Old files stay as they were, until you run git add, dash dash renormalize, dot, and commit the result on its own.

Try it now. Write the file, ask Git what it sees, renormalize, and make an archive.

</details>
