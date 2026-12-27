# Lesson 1.4 · Ignoring files with .gitignore

**Covers:** telling Git which files to leave alone with a `.gitignore` file; the pattern rules (`*`, `**`, a trailing `/`, a leading `/`, `!` and comments); `.gitignore` files in subfolders; a personal ignore file for your whole computer with `core.excludesFile`; checking a rule with `git check-ignore -v`; what to do when a file is already tracked; why secrets and `.env` files never go in a repository. **Does not cover:** removing something that was already committed from the history, including a leaked secret (Lesson [9.7](../m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md)), tracking large binary files (Module 13), or the basic `git add` and `git status` (Lesson [1.2](1-2-working-directory-staging-area-and-commits.md)).

## 1 · The idea

Imagine packing a car for a trip. You take the tent and the stove. You leave the empty boxes, the receipts and your house keys behind, and you do not want to decide that again at every stop. A list on the front door saying "never pack these" saves the trouble.

A **`.gitignore`** file is that list. It is a plain text file, usually in the top folder of the repository, with one **pattern** per line. A file whose path matches a pattern is **ignored**: Git leaves it out of `git status`, and `git add .` skips it. Typical candidates are things your tools create again whenever needed (logs, build output, folders of installed dependencies), things that belong to one person's computer (editor settings, `.DS_Store`), and anything secret.

The `.gitignore` file is itself committed, so the whole team shares the same rules.

**The pattern rules.**

- A line starting with `#` is a **comment**. Blank lines are ignored. Use comments to explain why.
- `*` matches any run of characters within one folder level: `*.log` matches `debug.log` and `src/debug.log`. `?` matches one character.
- A **trailing `/`** means "folders only": `build/` ignores a folder called `build` and everything in it, but not a file called `build`.
- A **leading `/`** anchors the pattern to the folder that holds the `.gitignore`: `/todo.txt` ignores `todo.txt` at the top but not `src/todo.txt`. A pattern without a slash in the beginning or middle matches at any depth.
- Two stars in a row, written `**`, match any number of folders: `docs/**/*.tmp` ignores `.tmp` files anywhere under `docs`.
- **`!`** at the start undoes an earlier rule: `*.log` followed by `!important.log` ignores all logs except that one. The last matching line wins. One catch: you cannot re-include a file if a rule ignores its whole folder. `logs/` then `!logs/keep.log` does not work; `logs/*` then `!logs/keep.log` does.

**Rules at different levels.**

- A `.gitignore` inside a subfolder works for that folder and everything below it.
- A **global ignore file** holds your personal rules for every repository on your computer. It is a plain text file anywhere you like, and Git is told where it is with the setting `core.excludesFile`. It is the right home for operating-system and editor files, so that the team's `.gitignore` does not need to list every tool each person uses.
- A repository can also have private rules in `.git/info/exclude`, which are not committed or shared.

**Checking a rule.** `git check-ignore -v <path>` prints the file, the line number and the pattern that ignores the path, and answers with success if the path is ignored. If a path is not ignored it prints nothing. `git status --ignored` lists the files that are being ignored.

**Already tracked is not ignored.** `.gitignore` only affects **untracked** files. If Git is already tracking a file, adding it to `.gitignore` changes nothing: edits still show up in `git status`. To stop tracking a file but keep it on disk, run `git rm --cached <file>`, then commit. When your teammates pull that commit, Git deletes the file from their working directory too, so agree it with the team first if the file matters to them. (`git check-ignore` also skips tracked files unless you add `--no-index`.)

**Secrets never go in.** A `.env` file, a private key (`*.pem`, `*.key`), a token or a password file must never be committed. Git remembers everything: a secret committed once is in the history for everyone who clones. Ignoring `.env` is the first line of defence. A common habit is to commit an `.env.example` with fake placeholder values, so a new teammate knows which variables to set.

**What `.gitignore` cannot do.** It does not remove anything already committed from the history. If a secret got in, ignoring the file now does not help: rotate (replace) the secret straight away, then see Lesson 9.7 for removing it from history.

## 2 · Why it matters

- **`git status` stays readable.** Without ignore rules, build output and editor files bury the changes you care about.
- **You stop committing junk by accident.** `git add .` and `git commit -a` take what is there; ignore rules decide what "there" means.
- **Secrets stay out of history.** History is shared and long-lived; a leak there is costly to clean up.
- **The team agrees once.** One shared file replaces everyone's private rules of thumb.

## 3 · Try it

Twenty minutes, in your practice folder from Lesson 0.4. Your commit codes will differ.

1. Make a repository with files you would not want to commit:

```bash
cd ~/git-practice
git init site
cd site
echo "# Site" > README.md
echo "debug line" > debug.log
echo "API_KEY=not-a-real-key" > .env
mkdir build docs
echo "console.log(1)" > build/app.js
echo "A guide" > docs/guide.md
echo "temp" > docs/draft.tmp
git status --short
```

2. Write a `.gitignore` and look again:

```bash
cat > .gitignore <<'EOF'
# Logs
*.log

# Secrets and local settings
.env

# Build output
build/
EOF
git status --short
```

3. Ask Git which rule ignores which file:

```bash
git check-ignore -v debug.log build/app.js .env README.md
echo $?
git check-ignore -v README.md
echo $?
```

4. Commit the shared files, then add a rule for the temporary file:

```bash
git add .gitignore README.md docs/guide.md
git commit -m "Add readme, guide and .gitignore"
git status --short
printf '\n# Temporary files\n*.tmp\n' >> .gitignore
git status --short
```

5. See that a tracked file is not ignored. Commit a settings file by mistake, then try to ignore it:

```bash
echo "theme=dark" > settings.local
git add settings.local .gitignore
git commit -m "Add local settings by mistake"
echo "settings.local" >> .gitignore
echo "theme=light" > settings.local
git status --short
git check-ignore -v settings.local
git check-ignore -v --no-index settings.local
```

6. Stop tracking it, but keep the file:

```bash
git rm --cached settings.local
git status --short
ls
git add .gitignore
git commit -m "Stop tracking settings.local"
git status --short
```

7. A rule in a subfolder:

```bash
mkdir tools
echo "*.o" > tools/.gitignore
touch tools/helper.o tools/run.sh
git status --short -uall
git check-ignore -v tools/helper.o
```

8. Optional: a personal global ignore file. First check whether you already have one:

```bash
git config --global core.excludesFile
```

If that prints a path, you already have a file: read it with `cat` and skip the next commands. If it prints nothing, create one:

```bash
printf '.DS_Store\nThumbs.db\n.idea/\n.vscode/\n*.swp\n' > ~/.gitignore_global
git config --global core.excludesFile ~/.gitignore_global
mkdir .idea
echo "x" > .idea/workspace.xml
git status --short
git check-ignore -v .idea/workspace.xml
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 1.4`. It looks at `~/git-practice/site` and says which steps are done (the optional step 8 is not checked).

**What you should see:** (1) `?? .env`, `?? README.md`, `?? build/`, `?? debug.log` and `?? docs/`. (2) Only `?? .gitignore`, `?? README.md` and `?? docs/`: the log, the `.env` file and the `build` folder have gone from the list. (3) Three lines in the form `.gitignore:2:*.log	debug.log` (file, line number, pattern, then the path), one each for `debug.log`, `build/app.js` and `.env`. `README.md` gets no line, because no rule ignores it. The first `echo $?` prints `0`: at least one path was ignored. The second check prints nothing, and its `echo $?` prints `1`: nothing was ignored. (4) A commit line such as `[main a1b2c3d] Add readme, guide and .gitignore`. Then `?? docs/draft.tmp` is the only line; after the new rule, `draft.tmp` disappears and ` M .gitignore` (modified) shows instead. (5) ` M .gitignore` and ` M settings.local`: the file is still listed as changed although it is now in `.gitignore`. The plain `check-ignore` prints nothing; with `--no-index` it shows `.gitignore:12:settings.local	settings.local`, the rule that would ignore it if it were untracked. (6) `rm 'settings.local'`, then ` M .gitignore` and `D  settings.local` (the file is removed from tracking), and `ls` still lists `settings.local`. After the commit, `git status --short` prints nothing. (7) Only `?? tools/.gitignore` and `?? tools/run.sh`; `helper.o` is ignored by the rule in the subfolder, shown as `tools/.gitignore:1:*.o	tools/helper.o`. (8) The first command prints nothing if no file is set. After the setup, `git status --short` has no `.idea` line (it still lists the `tools` files from step 7), and `check-ignore` shows a line starting with the path to your global file, such as `/Users/you/.gitignore_global:4:.idea/	.idea/workspace.xml`.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read; they change nothing.

```bash
git status --short
git status --short --ignored
git ls-files | grep -i -E '\.env|\.pem|\.key|secret|password'
```

- Compare the first two outputs. Lines starting with `!!` are ignored files. Do they look right?
- Are untracked files (`??`) still showing up that nobody should commit? Those are candidates for the `.gitignore`.
- Does the third command print anything? A tracked file that looks like a secret needs the team's attention now. Do not edit or delete it alone: tell your lead, and see the never-commit list in the [.gitignore and never-commit tool](../../kit/gitignore-and-never-commit.md).
- Compare your repository's `.gitignore` with the starting file in that tool. Do not change the shared file yet: agree changes with your team first.

Questions to bring to the team:

- Which folders and files do our tools generate that should be ignored, and who maintains the `.gitignore`?
- Where do we keep real secrets (a password manager, a secrets service) and how does a new teammate get the values?
- Do we commit an `.env.example`?

## 5 · Check yourself

1. What does the pattern `build/` ignore? **A folder called `build` and everything in it, but not a file with that name.**
2. What is the difference between `/todo.txt` and `todo.txt`? **With the leading slash only the `todo.txt` at the top of the repository is ignored; without it, a `todo.txt` at any depth is.**
3. You added a file to `.gitignore` but `git status` still shows changes to it. Why? **The file is already tracked; `.gitignore` only affects untracked files. Use `git rm --cached <file>` and commit.**
4. Which command tells you why a file is ignored? **`git check-ignore -v <path>`.**
5. A `.env` file was committed and pushed. Does adding it to `.gitignore` fix that? **No: it stays in the history. Rotate the secret first, then clean the history later (Lesson 9.7).**

## 6 · Playbook note

In section 1 of your team Git playbook, write one line: who owns the shared `.gitignore`, and where do real secrets live instead? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `gitignore`, `git-check-ignore` and `git-rm` manual pages, and the `core.excludesFile` entry in `git-config`.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, "Ignoring Files".
- roadmap.sh, "Git and GitHub": topic name ".gitignore" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Imagine packing a car for a trip. You take the tent and the stove. You leave the empty boxes and the receipts behind. And you don't want to decide that again at every stop. So you put a list on the door.

A dot gitignore file is that list. It's a plain text file, usually at the top of your repository, with one pattern per line. Any file that matches is ignored. It stays out of git status, and git add dot skips it. Think of logs, build output, folders of installed dependencies, editor settings, and above all, secrets.

[ pause ]

A few pattern rules cover most needs. A hash starts a comment. A star matches any text within one folder level, so star dot log catches every log file. A slash at the end means folders only: build slash. A slash at the start anchors the rule to the top folder. Two stars match any number of folders. And an exclamation mark undoes an earlier rule, so you can ignore all logs except one.

You can also have a dot gitignore in a subfolder, and a personal global ignore file for your whole computer, set with core dot excludes file. That's the place for operating system and editor files.

[ pause ]

To check a rule, run git check-ignore dash v and the path. It prints the line and the pattern responsible.

Now the trap. Dot gitignore only affects untracked files. If Git already tracks a file, adding it to the list changes nothing. To stop tracking it but keep it on disk, run git rm dash dash cached, and commit. Tell your team first, because on their next pull the file disappears from their folders too.

[ pause ]

And the rule that matters most. Secrets never go in. Not a dot env file, not a private key, not a token. Git remembers everything. A secret committed once is in the history for everyone who clones. Ignoring the file after the fact does not remove it. Rotate the secret first. Cleaning the history is Lesson nine point seven.

In the practice repo, make a few junk files, write a dot gitignore, and use check-ignore to see which rule catches which file.

</details>
