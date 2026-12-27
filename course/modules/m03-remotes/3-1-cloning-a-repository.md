# Lesson 3.1 · Cloning a repository

**Covers:** what a **remote** is and how `git clone` makes a full copy of one; what the clone copies and what it sets up for you (the remote named `origin`, a first branch checked out); the form `git clone <path or URL> [folder]`; HTTPS and SSH addresses as examples; a shallow copy with `--depth`. **Does not cover:** adding, renaming and removing remotes by hand (Lesson [3.2](3-2-managing-remotes.md)), sending and receiving commits (Lesson [3.3](3-3-pushing-and-pulling.md)), setting up your GitHub account and SSH keys (Lesson [5.1](../m05-github-essentials/5-1-your-github-account.md)), or copying someone else's project on GitHub with a fork (Lesson [6.1](../m06-collaborating-on-github/6-1-forking-and-cloning.md)).

## 1 · The idea

Think of a shared recipe book that lives in the kitchen of your office. Nobody works inside that one copy. Each cook photocopies the whole book, takes the copy home, and writes in their own copy. Later, they bring their new pages back to the kitchen.

In Git, the kitchen copy is a **remote repository**: a repository that lives somewhere else, on a server or in another folder, and that a team uses to share work. On a real team the remote usually lives on GitHub (Module [5](../m05-github-essentials/README.md)). The photocopying is **cloning**:

```bash
git clone <where> [folder]
```

`<where>` is the address of the repository. The optional `[folder]` is the name of the new folder; without it, Git uses the last part of the address, without `.git`.

**This whole module runs offline.** A practice script builds a pretend GitHub on your own computer: a folder called `shared.git` that plays the remote, and a second folder, `teammate`, that plays a colleague. A clone from a folder path works exactly like a clone from GitHub. Only the address changes, so everything you learn here carries over.

**What a clone copies.** It is a full copy, not just the latest files:

- every commit of the history, so `git log` works with no network at all;
- every branch, kept as read-only labels with names like `origin/main` (more in Lesson [3.4](3-4-fetch-without-merge.md));
- a checked-out working directory, on the remote's default branch (here `main`).

It does not copy things that belong to one person's machine: the remote's hooks, its local settings, and its stashes. Work that was never committed is not part of any repository, so it is not copied either.

**What a clone sets up.** Git saves the address under a short name, `origin`. This is the usual name for "the place I cloned from". It also makes your local `main` **track** `origin/main`, which is how `git status` can later say "Your branch is up to date with 'origin/main'" (Lesson [3.5](3-5-tracking-branches-and-staying-in-sync.md)).

**The address.** Four shapes you will meet:

```
../shared.git                                  a folder on your computer (this module)
file:///Users/you/git-practice/remotes/shared.git   the same folder, written as a URL
https://git.example.com/example-owner/example-project.git   HTTPS: asks for a login or token
git@git.example.com:example-owner/example-project.git       SSH: uses a key you set up once
```

The last two lines are made up: `example.com` is reserved for examples, so nothing is there to clone. On GitHub the host is `github.com`. HTTPS and SSH both reach the same repository; they differ in how you prove who you are. You will set up one of them in Lesson [5.1](../m05-github-essentials/5-1-your-github-account.md). Until then, clones from folders are all you need.

**A shallow clone.** A large repository can have years of history. `git clone --depth 1 <url>` copies only the latest commit and as little history as needed. It downloads faster and takes less space. The cost is that `git log` stops at that commit and some history commands cannot go further back. It is useful for build servers and for a quick look. For day-to-day work, take the full clone. Git ignores `--depth` for a plain folder path and says so; use a `file://` address to see it work offline.

## 2 · Why it matters

- **Cloning is how you start work on any team repository.** Every other command in this module assumes you have a clone.
- **A clone is a complete backup.** If the remote disappeared, every clone holds the full history and could become the new remote.
- **`origin` is set up for you.** You do not type the address again; later commands say "origin" and Git knows where it is.
- **The address decides how you log in.** Knowing the difference between an HTTPS and an SSH address explains most "permission denied" surprises later.

## 3 · Try it

Fifteen minutes, in your practice folder from Lesson 0.4.

1. Build the pretend GitHub and look at what it made:

```bash
bash ~/git-github-course/practice/m03-remotes.sh
cd ~/git-practice/remotes
ls
```

2. Clone it into a folder called `me`, then step inside:

```bash
git clone shared.git me
cd me
```

3. Look at what the clone gave you:

```bash
git log --oneline
git remote -v
git branch -a
git status
```

4. Make a shallow copy next to it and compare:

```bash
cd ..
git clone --depth 1 file://$PWD/shared.git me-shallow
cd me-shallow
git log --oneline
git rev-parse --is-shallow-repository
cd ../me
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 3.1`. It looks at `~/git-practice/remotes/me` (and `me-shallow` beside it) and says which steps are done.

**What you should see:** (1) `Ready:` and the path, then `ls` lists `shared.git` and `teammate`. If the folder `remotes` already exists the script refuses and tells you how to pick another root; it never overwrites. (2) `Cloning into 'me'...` and `done.` (3) Three commits, newest first: `a1b2c3d Add lunch time`, `b2c3d4e Add stand-up time`, `c3d4e5f Add team notes` (your seven-character IDs differ). `git remote -v` shows `origin` twice, once marked `(fetch)` and once `(push)`, with the path of `shared.git`. `git branch -a` shows `* main` plus `remotes/origin/HEAD -> origin/main` and `remotes/origin/main`. `git status` says `Your branch is up to date with 'origin/main'.` and `nothing to commit, working tree clean`. (4) The shallow clone prints `Cloning into 'me-shallow'...`, `git log --oneline` shows only one commit (`Add lunch time`), and the last command prints `true`. If you try `--depth 1 shared.git` with a plain path, Git warns `--depth is ignored in local clones; use file:// instead.`

## 4 · In your repo

You probably cloned your work repository once, long ago. These commands only read.

```bash
git remote -v
git branch -a
git rev-parse --is-shallow-repository
```

- Is the address HTTPS or SSH? Is it the address your team expects everyone to use?
- Which branches exist as `remotes/origin/...`? Are there more than you expected?
- Is your clone shallow (`true`)? If so, history commands that go back far will stop short.

Do not re-clone over an existing folder. If you want a second copy to experiment in, clone into a new folder with a different name and delete nothing.

Questions to bring to the team:

- Which address do we use to clone: HTTPS or SSH? Who helps a new person set up the login?
- Where on our computers do we keep clones, and do we name the folders the same way?

## 5 · Check yourself

1. What is a remote repository? **A repository that lives somewhere else, on a server or in another folder, and that a team uses to share work.**
2. What does `git clone` copy? **The whole history and every branch, and it checks out the default branch; not hooks, local settings or uncommitted work.**
3. What is `origin`? **The default short name Git gives to the address you cloned from.**
4. Which two kinds of address does GitHub give you? **HTTPS, which asks for a login or token, and SSH, which uses a key you set up once.**
5. What does `--depth 1` trade away? **It downloads only the latest commit, which is faster and smaller, but you lose most of the history.**

## 6 · Playbook note

In section 3 of your team Git playbook, write one line: do we clone with HTTPS or SSH, and who helps a new person with the login? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-clone` and `git-remote` manual pages, and `gitremote-helpers` for how addresses are read.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, "Getting a Git Repository", and chapter 2, "Working with Remotes".
- roadmap.sh, "Git and GitHub": topic name "Cloning" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture a shared recipe book in the office kitchen. Nobody writes in that one copy. Each cook photocopies the whole book, takes it home, and writes in their own copy. Later they bring their new pages back to the kitchen.

That is cloning.

The kitchen copy is a remote repository. It lives somewhere else, on a server, or in another folder, and the team uses it to share work. On a real team, that place is usually GitHub. In this module, it is a folder on your own computer, so you can practise offline. The commands are the same.

[ pause ]

The command is git clone, then the address, then, if you like, a folder name. Without a name, Git uses the last part of the address.

A clone is a full copy. Every commit, so git log works without any network. Every branch, kept as read-only labels like origin slash main. And a working folder, with the default branch checked out. It does not copy hooks, local settings, or work nobody committed.

[ pause ]

Git also sets two things up for you. It saves the address under the short name origin. And it makes your local main track origin slash main, so git status can tell you whether you are up to date.

Addresses come in two flavours on GitHub. HTTPS, which asks for a login or a token. And SSH, which uses a key you set up once. Both reach the same repository. You will set one up in Lesson 5.1.

Until then, a clone from a folder is all you need, and it behaves just like the real thing. You can also name the folder yourself, so that two clones of the same project never collide on your disk.

One more option. Dash dash depth one. It copies only the latest commit. It's quick and small, good for build servers, but you lose the history. For daily work, take the full clone.

[ pause ]

Now try it. Run the practice script, clone shared dot git into a folder called me, and look at git log, git remote dash v, and git status. Then make a shallow clone beside it and compare the logs.

</details>
