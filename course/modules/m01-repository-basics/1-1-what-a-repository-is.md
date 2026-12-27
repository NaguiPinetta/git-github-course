# Lesson 1.1 · What a repository is

**Covers:** what a repository is (a project folder plus its saved history); what `git init` creates and what lives inside the hidden `.git` folder, in plain words; tracked and untracked files; running `git init` in a folder that already has files. **Does not cover:** how a change gets saved into the history (Lesson [1.2](1-2-working-directory-staging-area-and-commits.md)), files Git should never track (Lesson [1.4](1-4-ignoring-files-with-gitignore.md)), reading the history (Lesson [1.5](1-5-viewing-history.md)), or copying a repository that lives somewhere else (Lesson [3.1](../m03-remotes/3-1-cloning-a-repository.md)).

## 1 · The idea

Picture a workshop with a locked archive room at the back. In the workshop you build things, change them and tear them apart. In the archive room, someone keeps a careful record: what every project looked like on the days you asked for a record to be made. You can walk into the archive and bring back any earlier day.

A Git **repository** (often shortened to **repo**) is exactly that pair: your **project folder** and its **history**. The folder is the workshop. The history is the archive. The archive is not a separate place on your computer. It sits inside the project folder, in a hidden folder called `.git`.

**`git init`** turns an ordinary folder into a repository. It creates the `.git` folder and nothing else. Your own files are not touched, moved or saved. Right after `git init` the archive is empty.

**What is inside `.git`?** You never need to edit it by hand, but it helps to know what the pieces are:

- **`objects`**: the archive itself. Every saved version of every file, and every commit, is stored here in a compressed form. It is the biggest part of `.git`.
- **`refs`**: a set of name tags. A **branch** (Module 2) is just a name that points at one commit, and these name tags live here.
- **`HEAD`**: a tiny text file that says which branch you are on right now. In a new repository it holds `ref: refs/heads/main`.
- **`config`**: settings for this repository only, such as the address of a remote (Module 3). Your personal settings from Lesson 0.3 live elsewhere, in your home folder.
- **`index`**: the staging area from Lesson 1.2. The file appears the first time you stage something.
- **`hooks`**: a folder for optional scripts that run at certain moments (Module 10).

There are a few more files, such as `description` and `info`. You can ignore them.

**A repository is the folder plus its history.** The two travel together. Copy the whole folder, including `.git`, and you copied the history too. Remove only `.git` and what is left is a plain folder again, with all its history gone. For that reason: never delete a `.git` folder unless you truly mean to throw the history away.

**Tracked and untracked.** Git does not automatically look after every file in the folder. A file is **tracked** when Git knows about it: it is in the latest commit, or you have staged it. Every other file is **untracked**: Git can see it, but it will not save it, compare it or restore it until you ask. `git status` lists untracked files under "Untracked files", and `git ls-files` prints the names of all tracked files. (A third kind, **ignored** files, is Lesson 1.4.)

**Starting in a folder that already has files.** You do not need an empty folder. Run `git init` inside the existing folder and it becomes a repository; every file in it starts out untracked. Then you choose what to add, and make the first commit. Two cautions: check first with `git status` that you are not already inside a repository (a second `.git` inside the first creates a nested repository, which is confusing), and do not run `git init` in a very large folder such as your whole home folder or Desktop.

## 2 · Why it matters

- **You can tell where a repository starts and ends.** The folder that contains `.git` is the top of the repository. Git commands work from anywhere inside it.
- **You know what to protect.** Your files are the workshop; `.git` is the only copy of your local history. Moving or copying the project means taking `.git` with it.
- **Untracked does not mean safe.** Git does not save a file it is not tracking. A new file that you never added is not in your history, and it will not come back if you lose it.
- **You can start from anything.** An old folder of documents, a script on your desktop or a new idea can become a repository in one command.

## 3 · Try it

Fifteen minutes, in your practice folder from Lesson 0.4. The hashes and the exact list of files in `.git` on your computer will differ a little from the examples.

1. Make a new repository and look at the folder, hidden files included:

```bash
cd ~/git-practice
git init tour
cd tour
ls -a
```

2. Look inside `.git`:

```bash
ls .git
cat .git/HEAD
```

3. Ask Git about the empty repository, add a file, and ask again:

```bash
git status
echo "# Tour" > README.md
git status
git ls-files
```

4. Make the file tracked and save it, then look inside `.git` again:

```bash
git add README.md
git ls-files
git commit -m "Add README"
ls .git
```

5. See that the folder and `.git` really are the repository. Hide `.git` by renaming it, look, then rename it back:

```bash
mv .git .git-away
git status
mv .git-away .git
git status
```

6. Turn an existing folder into a repository:

```bash
cd ~/git-practice
mkdir old-project
cd old-project
echo "hello" > a.txt
git init
git status
git add a.txt
git commit -m "First commit of old project"
git rev-parse --show-toplevel
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 1.1`. It looks at `~/git-practice/tour` and the `old-project` folder next to it and says which steps are done.

**What you should see:** (1) `Initialized empty Git repository in .../tour/.git/`, then a listing with `.`, `..` and `.git`. (2) A list that includes `HEAD`, `config`, `hooks`, `objects` and `refs`, and the line `ref: refs/heads/main`. (3) The first `git status` says `On branch main`, `No commits yet` and `nothing to commit`; the second lists `README.md` under **Untracked files**; `git ls-files` prints nothing, because no file is tracked yet. (4) `git ls-files` now prints `README.md`; the commit prints a line such as `[main (root-commit) 2526e81] Add README`; and `ls .git` now also shows `index` and `COMMIT_EDITMSG` among the files (the staging area exists now). (5) The first `git status` says `fatal: not a git repository (or any of the parent directories): .git`: without `.git`, the folder is not a repository. After renaming back, `On branch main` and `nothing to commit, working tree clean`. (6) `Initialized empty Git repository`, then `a.txt` under **Untracked files**, then a root-commit line, and finally the full path of `old-project`, the top of that repository.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read; they change nothing.

```bash
git rev-parse --show-toplevel
ls -a
git ls-files | head
git status --short | head
```

- Where is the top of your repository? Is it the folder you expected?
- Look at the first lines of `git ls-files`: these are tracked files. Are there untracked files in `git status --short` (lines starting with `??`)? Do you know why each is untracked?
- Do you keep any projects as plain folders that would be better as repositories? Do not run `git init` in a work folder without asking whoever owns it.

Questions to bring to the team:

- Does everything the team needs to build the project live inside the repository, or are some files kept elsewhere?
- Do we have folders that are repositories inside other repositories?

## 5 · Check yourself

1. What is a repository? **A project folder together with its saved history, which is stored in the hidden `.git` folder inside it.**
2. What does `git init` create? **The hidden `.git` folder, an empty history. It does not change or save your own files.**
3. What is the difference between a tracked and an untracked file? **A tracked file is one Git knows about (in the latest commit or staged); an untracked file is one Git sees but does not look after.**
4. What happens to the history if you delete the `.git` folder? **It is gone: the folder becomes a plain folder again.**
5. Can you run `git init` in a folder that already has files? **Yes. The files start untracked, and you add and commit the ones you want.**

## 6 · Playbook note

In section 1 of your team Git playbook, write one line: where does your team's main repository start (which folder holds `.git`), and are any project files kept outside it? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-init`, `git-ls-files` and `git-rev-parse` manual pages, and the "gitrepository-layout" page for what lives in `.git`.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, "Getting a Git Repository", and chapter 10, "Git Internals".
- roadmap.sh, "Git and GitHub": topic names "What is a repository" and "Initialising a repository" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture a workshop with a locked archive room at the back. In the workshop you build things, change them, tear them apart. In the archive, someone keeps a record of what every project looked like on the days you asked for one. You can walk in and bring back any earlier day.

A Git repository is that pair. Your project folder, and its history. And the archive isn't somewhere else on your computer. It sits inside your project folder, in a hidden folder called dot git.

[ pause ]

Git init turns a normal folder into a repository. It creates dot git and nothing else. Your own files aren't moved, changed or saved. Right after git init, the archive is empty.

What's inside dot git? You never edit it by hand, but the names are worth knowing. Objects is the archive itself: every saved version of every file. Refs holds name tags, and a branch is just one of those names. HEAD is a tiny file saying which branch you're on. Config holds settings for this repository. And index is the staging area, which appears when you first stage something.

[ pause ]

Here's the key idea. The repository is the folder plus its history. Copy the whole folder, dot git included, and you copied the history. Delete only dot git, and you have a plain folder again. So never delete it unless you mean to throw the history away.

Next, tracked and untracked. Git does not look after every file automatically. A tracked file is one Git knows about: it's in the latest commit, or you've staged it. Everything else is untracked. Git can see it, but it won't save it until you ask. Git status lists untracked files, and git ls-files lists the tracked ones.

And you don't need an empty folder to start. Run git init inside a folder that already has files. They all begin untracked. You choose what to add, and make the first commit. Just check first that you're not already inside a repository, and don't run it on a huge folder like your home folder.

[ pause ]

Try it now. Make a repository, add a file, then rename dot git and watch git status say it's not a repository. Rename it back, and the history returns. That's the whole idea: a folder, and the history that travels with it.

</details>
