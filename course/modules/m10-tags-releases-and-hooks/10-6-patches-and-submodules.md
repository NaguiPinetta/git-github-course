# Lesson 10.6 · Patches and submodules

**Covers:** sharing a change as a file with `git format-patch` and `git am`, and with `git diff > x.patch` and `git apply`; submodules as a pinned link to another repository (`git submodule add`, cloning with `--recurse-submodules`, `git submodule update --init`, updating the pinned commit) and their common pitfalls; subtree as an alternative, in one paragraph. **Does not cover:** sending changes through GitHub pull requests (Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md)), picking single commits from another branch (Lesson [4.5](../m04-merge-strategies-and-conflicts/4-5-cherry-picking.md)), package managers that fetch libraries for you, or hooks (Lessons [10.3](10-3-git-hooks-what-why-client-and-server.md) to [10.5](10-5-pre-push-post-checkout-and-post-update-hooks.md)).

## 1 · The idea

Two ways of handing something to a colleague. You can hand over the **recipe card**: a sheet that says "in step 3, change 2.50 to 2.80". Or you can say "the sauce comes from the shop at the corner; buy the one with this label". The first is a **patch**. The second is a **submodule**.

### Patches: a change as a file

A **patch** is a text file that describes a change, line by line. It is the same unified diff you read in Lesson [1.6](../m01-repository-basics/1-6-viewing-diffs.md), saved to a file. A patch needs no network and no GitHub: send it by email, copy it from a USB stick, attach it to a ticket. Git has two pairs of commands:

- **`git format-patch` and `git am`** move whole **commits**. `git format-patch -1` writes the last commit as a file like `0001-fix-correct-the-coffee-price.patch`; it holds the author, the date, the message and the diff. `git am <file>` ("apply mailbox") on the other side creates a **new commit** with the same author and message. The commit gets its own ID, because the committer and the date differ. Use `-o <folder>` to choose where the files go. `git format-patch -3` writes the last three commits, one file each.
- **`git diff > x.patch` and `git apply`** move only **changes to files**, with no message and no author. `git diff > x.patch` saves your uncommitted edits. `git apply x.patch` changes the files in the other repository and leaves them for you to commit. `git apply --check x.patch` says whether the patch fits without touching anything, and `git apply --stat x.patch` shows what it would change.

When a patch does not fit, `git apply` stops with an error and changes nothing. `git am` stops in the middle: fix the files, `git add` them and run `git am --continue`, or give up with `git am --abort` (the same shape as a rebase, Lesson [4.2](../m04-merge-strategies-and-conflicts/4-2-rebase.md)). `git am -3` tries a three-way merge, which helps when the files moved a little.

Patches are how some large projects, such as the Linux kernel, still take contributions. For most teams a pull request is easier. A patch is useful when the other side has no access to your repository, when you want to move a change between two unrelated repositories, or when you want to keep a fix aside.

### Submodules: another repository, pinned

A **submodule** puts one Git repository inside another at a fixed path and **pins** it to one exact commit. The outer project is the **superproject**. It does not copy the library's files into its own history. It stores two things:

- a file `.gitmodules` that says which path holds which repository (the name, the path and the URL);
- a special entry in the commit, called a **gitlink**, that holds the exact commit ID of the library. In `git ls-files -s` it has the mode `160000`.

So your project says: "in `libs/library`, use that shop's product, exactly this label". Everyone who checks out your commit gets the same library version.

The commands you need:

- `git submodule add <url> <path>` adds one. It clones the library into `<path>`, writes `.gitmodules`, and stages both. You commit that.
- `git clone --recurse-submodules <url>` clones the project and every submodule in one go. If you cloned without it, the submodule folders are empty. Fill them with `git submodule update --init --recursive` (`--init` registers them, `--recursive` also does submodules inside submodules).
- `git submodule status` lists each submodule and its commit. A leading `-` means "not set up yet", a `+` means "the checked-out commit differs from the pinned one".
- To **update the pin**: go into the library, fetch a newer commit (or run `git submodule update --remote <path>` from the outer project, which follows the library's default branch), then in the outer project `git add <path>` and commit. The commit records the new library commit ID.

**Pitfalls.**

- **Detached HEAD.** A submodule is checked out at the pinned commit, not on a branch (Lesson [9.2](../m09-history-undo-and-rewriting/9-2-head-and-detached-head.md)). If you commit inside it, switch to a branch first.
- **Push order.** If you pin a library commit that exists only on your computer, teammates cannot fetch it. Push the library first, then the outer project.
- **`git pull` does not move the submodule.** After a pull, the folder can still hold the old commit (`git submodule status` shows `+`). Run `git submodule update --init --recursive`, or set `git config submodule.recurse true` so Git does it for you.
- **An empty folder is the classic sign** of a clone without `--recurse-submodules`.
- **Local test repositories.** In the practice below, the library is a folder on your own computer. Recent versions of Git refuse to clone a submodule over the `file` transport unless you allow it, because a hostile repository could abuse it. For the exercise we allow it for one command with `-c protocol.file.allow=always`. You do not need this with `https` or `ssh` addresses, and you should not turn it on globally.
- **Removing a submodule** takes several steps (`git submodule deinit`, `git rm`, and a clean-up of `.git/modules`). Do not delete the folder by hand.

**Subtree, in one paragraph.** `git subtree` is an alternative that **copies** the library's files into your repository, under a folder, with their history if you want. There is no `.gitmodules`, nobody needs `--recurse-submodules`, and a plain clone just works. The price is that the outer history grows, and sending a fix back to the library is harder. It is a fair choice for a library you rarely change. This course does not practise it; the `git help subtree` page shows how.

## 2 · Why it matters

- **A patch moves work without moving access.** You can hand a fix to someone who cannot reach your repository.
- **`git am` keeps the author and the message.** The credit and the explanation arrive with the change.
- **A submodule makes "which version of the library?" an exact answer.** The pinned commit travels with every commit of the outer project.
- **Knowing the pitfalls saves bad afternoons.** An empty folder, a detached HEAD and an unpushed pin are all common; none is a mystery once you know the model.

## 3 · Try it

Twenty-five minutes. Build three small repositories side by side:

```bash
bash ~/git-github-course/practice/m10-patch-lab.sh
cd ~/git-practice/patch-lab/app
```

`library` is a tiny shared library, `app` is your project and `app-copy` is a colleague's clone of it.

1. Make a fix in `app` and save it as a patch file in a folder next to the repositories:

```bash
printf -- "- Coffee 2.80\n- Tea 2.00\n" > menu.md
git commit -am "fix: correct the coffee price"
git format-patch -1 -o ../patches
cat ../patches/0001-fix-correct-the-coffee-price.patch
```

2. Give the patch to the colleague. In `app-copy`, apply it with `git am`, and look at who made the commit:

```bash
cd ../app-copy
git am ../patches/0001-fix-correct-the-coffee-price.patch
git log --oneline
git log -1 --format="author: %an, committer: %cn"
```

3. Now a change that has no commit yet. In `app`, save your edit with `git diff`, then take the edit back:

```bash
cd ../app
echo "- Cake 3.50" >> menu.md
git diff > ../cake.patch
git restore menu.md
git status --short
```

4. In `app-copy`, ask whether the patch fits, look at it, apply it and commit it yourself:

```bash
cd ../app-copy
git apply --check ../cake.patch && echo "the patch fits"
git apply --stat ../cake.patch
git apply ../cake.patch
git status --short
git commit -am "feat: add cake to the menu"
```

5. Back in `app`, add the library as a submodule. The first try fails on purpose, so you see the safety rule; then allow it for this one command:

```bash
cd ../app
git submodule add ../library libs/library
git -c protocol.file.allow=always submodule add ../library libs/library
cat .gitmodules
git status --short
git commit -m "chore: add the library as a submodule"
git ls-files -s libs/library
git submodule status
```

6. Clone the project twice: once with the submodule, once without it, and fix the second:

```bash
cd ..
git -c protocol.file.allow=always clone --recurse-submodules app app-clone
ls app-clone/libs/library
git clone app app-plain
ls app-plain/libs/library
git -C app-plain submodule status
git -C app-plain -c protocol.file.allow=always submodule update --init --recursive
ls app-plain/libs/library
```

7. The library gets a new commit. Move the pin in `app`, then let `app-clone` follow:

```bash
cd library
echo "Goodbye" >> greet.txt
git commit -am "feat: add the goodbye"
cd ../app
git -c protocol.file.allow=always submodule update --remote libs/library
git status --short
git diff --submodule
git add libs/library
git commit -m "chore: update the library"
cd ../app-clone
git pull
git submodule status
git -c protocol.file.allow=always submodule update --init --recursive
git submodule status
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 10.6`. It looks at `~/git-practice/patch-lab`: the patch files, that `app-copy` has both changes, that `.gitmodules` and the pinned commit are right in `app`, and that `app-clone` has the library checked out at the new commit.

**What you should see:** (1) `../patches/0001-fix-correct-the-coffee-price.patch`, then a file that starts with `From`, a line `Subject: [PATCH] fix: correct the coffee price` and a diff that changes `Coffee 2.50` to `Coffee 2.80`. Commit IDs and dates differ. (2) `Applying: fix: correct the coffee price`, a log with the new commit on top, and `author: Practice Person, committer: Colleague Person`: the author travelled with the patch, the committer is the person who applied it. (3) `git status --short` prints nothing: the edit is in `../cake.patch` and out of the file. (4) `the patch fits`, then `menu.md | 1 +` and `1 file changed, 1 insertion(+)`; after `git apply` the status shows ` M menu.md` (changed, not staged); then the commit line. (5) The first `submodule add` fails with `fatal: transport 'file' not allowed`; the second prints `Cloning into '...libs/library'...` and `done.`. `.gitmodules` shows `path = libs/library` and `url = ../library`; the status shows `A  .gitmodules` and `A  libs/library`; `git ls-files -s` starts with `160000` (the gitlink); `git submodule status` shows a commit ID and `libs/library (heads/main)`. (6) `README.md` and `greet.txt` in `app-clone/libs/library`; an empty listing for `app-plain`, a status line that starts with `-` (not set up), and after the update the two files. (7) `git status --short` shows ` M libs/library`; `git diff --submodule` lists `> feat: add the goodbye`; after `git pull` the status shows a `+` before the commit ID of `app-clone`, and after the update it shows a space instead.

## 4 · In your repo

Read-only first:

```bash
cat .gitmodules 2>/dev/null || echo "no submodules"
git submodule status
git ls-files -s | grep '^160000'
```

- Does your repository use submodules? Which library, which URL, and how old is the pinned commit (`git submodule status`, then `git -C <path> log -1 --format=%cd`)?
- Is there a step in the README for a fresh clone (`--recurse-submodules` or `git submodule update --init`)? Test it in a new folder.
- Does anyone on the team exchange patches today, for example with a contractor? How do they get applied?

Updating a pin changes what everyone builds: agree with your team who updates it and when, and push the library before the project.

Questions to bring to the team:

- Do we want submodules, a package manager, subtree or a plain copy for shared code?
- Who updates the pin, and how often?
- When someone outside the team sends a change as a patch, who applies it and credits the author?

## 5 · Check yourself

1. What is the difference between `git format-patch` and `git diff > x.patch`? **`format-patch` writes commits with author, date and message (applied with `git am`); `git diff` saves only file changes (applied with `git apply`).**
2. Does `git am` give the new commit the same ID? **No. It keeps the author and message, but the committer and date are new, so the ID is different.**
3. What does a superproject store about a submodule? **The path and URL in `.gitmodules`, and the exact commit ID (a gitlink, mode `160000`).**
4. You cloned a project and `libs/library` is empty. What now? **Run `git submodule update --init --recursive` (next time, clone with `--recurse-submodules`).**
5. How do you move a submodule to a newer library commit? **Update it (`git submodule update --remote <path>` or pull inside it), then `git add <path>` and commit in the outer project.**

## 6 · Playbook note

In section 10 of your team Git playbook, write how your team shares code between repositories (submodule, package manager, subtree or copy), who updates the pin, and how patches from outside are applied. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-format-patch`, `git-am`, `git-apply`, `git-submodule`, `gitsubmodules` and `git-subtree` manual pages, and the `protocol.allow` and `protocol.file.allow` settings in `git-config`.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 7, "Git Tools", the section on submodules, and chapter 5 for patches by email.
- roadmap.sh, "Git and GitHub": topic names "Patches" and "Submodules" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Two ways of handing something to a colleague. You can hand over the recipe card: "in step three, change 2.50 to 2.80". Or you can say: "the sauce comes from the shop on the corner. Buy the one with this label". The first is a patch. The second is a submodule.

A patch is a text file that describes a change. No network, no GitHub. Send it by email, copy it on a stick.

There are two pairs of commands. Git format-patch and git am move whole commits: the author, the date, the message and the diff. The other side gets a new commit with a new ID, but your name stays as author. And git diff, redirected into a file, with git apply, moves only the file changes. No message, no author. Use dash dash check first, to see if the patch fits.

[ pause ]

A submodule puts one repository inside another, pinned to one exact commit. The outer project stores two things: a file called dot gitmodules, with the path and the URL, and the exact commit ID of the library. Everyone who checks out your commit gets the same library version.

Git submodule add to start. Git clone dash dash recurse-submodules to clone with them. If a folder is empty, you forgot: run git submodule update dash dash init dash dash recursive.

To update the pin: bring in a newer library commit, git add the folder in the outer project, and commit.

[ pause ]

Pitfalls. Inside a submodule you're on a detached HEAD, so switch to a branch before committing. Push the library first, then the project, or your teammates can't fetch the pinned commit. And git pull doesn't move the submodule folder. Run the update.

Subtree is the alternative: it copies the library's files into your repository. Simpler to clone, but the history grows.

Try it now in the patch lab. Send a commit as a patch, apply it with git am, then add a submodule and move its pin.

</details>
