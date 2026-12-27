# Key points · 10.6 Patches and submodules

## What this lesson covers
at: sharing a change as a file with git format-patch
**Patches** (`format-patch` and `am`, `diff` and `apply`) and **submodules** (add, clone, update the pin, pitfalls), with subtree as an alternative.

## Recipe card or shop
at: Two ways of handing something to a colleague.
A **patch** is a recipe card: "change 2.50 to 2.80". A **submodule** says "buy the sauce at the corner shop, with this label".

## A patch is a file
at: is a text file that describes a change, line by line
A **patch** is a unified diff saved to a file. It needs no network and no GitHub: send it by email or copy it on a stick.

## format-patch and am
at: move whole commits
`git format-patch -1` writes the last commit as a file with author, date, message and diff. `git am` creates a **new commit** with the same author and message but a new ID.

## diff and apply
at: move only changes to files
`git diff > x.patch` saves file changes only. `git apply x.patch` changes the files and leaves the commit to you. `--check` tests the fit, `--stat` shows the effect.

## When a patch does not fit
at: When a patch does not fit
`git apply` stops and changes nothing. `git am` stops in the middle: fix, `git add`, `git am --continue`, or `git am --abort`. `-3` tries a three-way merge.

## When to use patches
at: Patches are how some large projects
Patches suit people without access to your repository, moves between unrelated repositories and fixes you keep aside. Most teams prefer pull requests.

## A submodule
at: puts one Git repository inside another at a fixed path
A **submodule** pins another repository at one exact commit. The **superproject** stores `.gitmodules` (path and URL) and a **gitlink** with the commit ID, mode `160000`.

## Same version for everyone
at: So your project says
Everyone who checks out your commit gets the same library version.

## The commands
at: The commands you need:
`git submodule add <url> <path>`, `git clone --recurse-submodules`, `git submodule update --init --recursive`, `git submodule status` (`-` not set up, `+` differs). To update the pin, fetch a newer library commit, `git add <path>` and commit.

## Detached HEAD
at: A submodule is checked out at the pinned commit
A submodule sits at the pinned commit, not on a branch. Switch to a branch before you commit inside it.

## Push order and pull
at: If you pin a library commit that exists only on your computer
Push the library first, then the project. `git pull` does not move the submodule: run `git submodule update --init --recursive` or set `submodule.recurse`.

## Empty folder and file transport
at: An empty folder is the classic sign
An empty folder means a clone without `--recurse-submodules`. Recent Git refuses the `file` transport for submodules; we allow it for one command with `-c protocol.file.allow=always`, never globally.

## Removing and subtree
at: Removing a submodule takes several steps
Removing a submodule takes several steps. **Subtree** copies the library's files into your repository: easy to clone, but the history grows.

## Why it matters
at: A patch moves work without moving access.
A patch moves work without access, `git am` keeps credit, a submodule makes the library version exact, and the pitfalls are no mystery once you know the model.

## In your repo
at: Read-only first:
Look for `.gitmodules`, how old each pin is, a README step for fresh clones, and any patches your team exchanges. Agree who updates a pin.
