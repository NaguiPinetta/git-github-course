# Lesson 3.2 · Managing remotes

**Covers:** reading the list of remotes with `git remote -v` and `git remote get-url`; adding a second remote with `git remote add`; renaming, re-pointing and removing remotes with `git remote rename`, `set-url` and `remove`; the two names you meet most, `origin` and `upstream`. **Does not cover:** cloning in the first place (Lesson [3.1](3-1-cloning-a-repository.md)), sending and receiving commits (Lesson [3.3](3-3-pushing-and-pulling.md)), HTTPS and SSH logins (Lesson [5.1](../m05-github-essentials/5-1-your-github-account.md)), or how a fork works on GitHub (Lesson [6.1](../m06-collaborating-on-github/6-1-forking-and-cloning.md)).

## 1 · The idea

Think of the address book on your phone. Each contact has a short name and a number. You call "Sam", not the digits. If Sam gets a new number, you change the number once and the name keeps working. You can also add a contact, rename one, or delete one.

A Git **remote** is a contact entry: a **short name** for the **address** of another repository. `origin` is the name Git gave to the place you cloned from (Lesson [3.1](3-1-cloning-a-repository.md)). The names are only labels you can choose. The commands that use remotes, such as `git push origin main`, just look the name up.

You can see the entries with:

```bash
git remote
git remote -v
```

The first prints only the names. The second adds the addresses, each listed twice: once marked `(fetch)`, the address used to receive commits, and once marked `(push)`, the address used to send them. They are nearly always the same.

To print one address and nothing else, which is handy in scripts and in checks:

```bash
git remote get-url origin
```

The five commands that change the list:

- `git remote add <name> <address>` adds a new entry.
- `git remote rename <old> <new>` changes the name. Git also renames the remote-tracking branches that belong to it (`old/main` becomes `new/main`).
- `git remote set-url <name> <new address>` points the name at a new address. Use it when a repository moves, or when you switch from HTTPS to SSH.
- `git remote remove <name>` deletes the entry. It removes the name and its remote-tracking branches from your clone. It does not touch the repository at the other end, and it does not touch your own branches.
- `git remote show <name>` asks the remote itself for details: its default branch, which branches it has, and how your branches relate to them. It needs to reach the remote, so it only works while the address is reachable.

**Why would you have more than one remote?** Two common reasons:

1. **Your copy and the original.** If you work on a copy of a project that belongs to someone else, you often keep two remotes: `origin` for your own copy and `upstream` for the original. You receive updates from `upstream` and send your work to `origin`. On GitHub, such a copy is called a **fork** (Lesson [6.1](../m06-collaborating-on-github/6-1-forking-and-cloning.md)). The name `upstream` is a convention, not a rule.
2. **A second place for the same work.** A backup server, a colleague's copy, or a separate place for review.

A remote entry is stored in the repository's own settings file, `.git/config`. That means each clone has its own list. Adding a remote in your clone changes nothing for your colleagues.

**A mistake to avoid.** A remote that holds a secret in its address, for example a token written into an HTTPS address, saves that secret in plain text in `.git/config`. Use SSH or a credential helper instead (Lesson [5.1](../m05-github-essentials/5-1-your-github-account.md)), and run `git remote -v` before you share a screen.

## 2 · Why it matters

- **You can tell where your work goes.** `git remote -v` answers "if I push, to which address?" before you do it.
- **A moved repository is a one-line fix.** When a repository is renamed or moved, `set-url` repairs every future command at once.
- **Two remotes make forks and mirrors workable.** `origin` and `upstream` keep "my copy" and "the original" apart.
- **Removing a remote is safe.** It deletes the shortcut, not the work at either end, so you can experiment.

## 3 · Try it

Fifteen minutes. Use the clone `~/git-practice/remotes/me` from Lesson [3.1](3-1-cloning-a-repository.md). If you do not have it, build the folder in another place and clone again:

```bash
PRACTICE_ROOT=~/git-practice/round2 bash ~/git-github-course/practice/m03-remotes.sh
cd ~/git-practice/round2/remotes
git clone shared.git me
```

Then use `~/git-practice/round2/remotes/me` below.

1. Look at the list you have:

```bash
cd ~/git-practice/remotes/me
git remote
git remote -v
git remote show origin
```

2. Add your colleague's folder as a second remote:

```bash
git remote add buddy ../teammate
git remote -v
```

3. Give it a better name, and read the address back:

```bash
git remote rename buddy colleague
git remote
git remote get-url colleague
```

4. Point it at the repository inside that folder, and read it again:

```bash
git remote set-url colleague ../teammate/.git
git remote get-url colleague
```

5. Add a throwaway remote, then remove it:

```bash
git remote add temp ../shared.git
git remote
git remote remove temp
git remote
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 3.2`. It looks at `~/git-practice/remotes/me` and says which remotes are there and where they point.

**What you should see:** (1) `origin`, then `origin` twice with the full path of `shared.git`, marked `(fetch)` and `(push)`. `git remote show origin` prints `* remote origin`, the fetch and push addresses, `HEAD branch: main`, `Remote branch:` with `main tracked`, and which local branch `git pull` and `git push` use. (2) Two names, `buddy` and `origin`, each listed as `(fetch)` and `(push)`; `buddy` shows `../teammate`. (3) `git remote` lists `colleague` and `origin`; `get-url` prints `../teammate`. (4) The address becomes `../teammate/.git`. (5) After adding, `git remote` lists `colleague`, `origin` and `temp`; after removing, only `colleague` and `origin` are left. The same list is what the check reads. Leave `colleague` in place: it is harmless, and later lessons ignore it.

## 4 · In your repo

Open a terminal in your repository at work. These commands only read.

```bash
git remote -v
git remote show origin
```

- Which remotes do you have? Is there only `origin`, or also `upstream` or others?
- Does the address contain anything that looks like a password or a token? If so, tell someone before you share your screen, and plan to change it with `set-url`.
- Does `origin` point where your team thinks it does? A copy cloned from a personal account instead of the team's is a common surprise.

Changing a remote in your own clone does not affect anyone else. Still, **agree with your team first** before you point `origin` at a different place: pushes will go there from then on.

Questions to bring to the team:

- Do we use remote names the same way (for example `origin` for the team repository and `upstream` for the original, if we work from forks)?
- Is anyone using a second remote, such as a backup or a mirror? Who knows about it?

## 5 · Check yourself

1. What is a remote, in one sentence? **A short name that stands for the address of another repository.**
2. Why does `git remote -v` list each remote twice? **One line is the address for fetching (receiving) and one for pushing (sending); they are usually the same.**
3. Which command changes the address behind a name? **`git remote set-url <name> <new address>`.**
4. What does `git remote remove temp` delete? **The entry and its remote-tracking branches in your clone; it does not touch the repository at the other end or your own branches.**
5. What are `origin` and `upstream` usually used for? **`origin` is your own copy or the place you cloned from; `upstream` is the original project you copied from.**

## 6 · Playbook note

In section 3 of your team Git playbook, write one line: which remote names do we use (only `origin`, or also `upstream`), and who may add a new remote to the team's setup? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-remote` and `git-config` manual pages (the `[remote "<name>"]` section).
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, "Working with Remotes".
- roadmap.sh, "Git and GitHub": topic names "Remotes" and "Managing remotes" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of the address book on your phone. Each contact has a short name and a number. You call Sam, not the digits. If Sam gets a new number, you change it once, and the name keeps working.

A Git remote is exactly that. A short name for the address of another repository. Origin is the name Git gave to the place you cloned from. The names are only labels. Commands such as git push origin main just look the name up.

[ pause ]

Git remote shows the names. Git remote dash v shows the addresses, each listed twice, once for fetch, which is receiving, and once for push, which is sending. They are nearly always the same. And git remote get-url, then a name, prints one address and nothing else.

Four commands change the list. Git remote add, a name and an address. Git remote rename, old and new, which also renames the branch labels that belong to it. Git remote set-url, a name and a new address, for when a repository moves, or when you switch from HTTPS to SSH. And git remote remove, which deletes the entry and its labels from your clone. It doesn't touch the repository at the other end, and it doesn't touch your own branches.

[ pause ]

Why more than one remote? The classic case is a copy of someone else's project, a fork. You keep origin for your own copy, and upstream for the original. You receive updates from upstream, and send your work to origin. Upstream is a convention, not a rule.

Each clone has its own list, stored in dot git slash config. Adding a remote in your clone changes nothing for your colleagues.

One warning. If someone writes a token into an HTTPS address, it sits in plain text in that file. Use SSH or a credential helper instead.

[ pause ]

Now try it. In your me folder, add your colleague's folder as a remote, rename it, change its address, then add a throwaway remote and remove it. Run git remote dash v after each step, and watch the list change.

</details>
