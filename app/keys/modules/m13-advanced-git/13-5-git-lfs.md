# Key points · 13.5 Git LFS

## What this lesson covers
at: the problem large binary files cause in a Git repository
Large files bloat every clone. Git LFS swaps them for pointers: `install`, `track`, `ls-files`, `migrate` (with a warning), GitHub quotas, and not committing the file.

## Every version, forever
at: Git keeps every version of every file, forever
Change one pixel in a big image and Git stores another nearly full copy. Every clone downloads all of them.

## Label and warehouse
at: Picture a library.
Keep a **label** on the shelf and the big thing in a warehouse. That is Git LFS.

## Pointer files
at: Git LFS works the same way.
A **pointer file** (a few lines) replaces the big file and names it by a fingerprint. The content lives on the LFS server and is fetched per version.

## A separate program
at: Git LFS is a separate program
Install it on every computer that touches the repository. `git lfs version` checks it.

## Install and track
at: sets up Git to hand LFS files to the program
`git lfs install` is once per computer (`--local` for one repository). `git lfs track "*.psd"` writes a line in `.gitattributes`.

## Commit the rule first
at: That file must be committed
Commit `.gitattributes` before the big files, and make sure everyone has it: a colleague without the line would commit the big file the old way.

## Then use Git as usual
at: After that you use Git as usual
`add`, `commit` and `push` work as before: Git saves a pointer and uploads the content. `git lfs ls-files` lists the LFS files.

## It does not shrink history
at: Turning LFS on does not shrink the history
`git lfs migrate import` rewrites history to use pointers. That rewrites commits: agree with the whole team and back up first. `migrate info` only reports.

## GitHub limits
at: As of December 2026, GitHub gives each account
LFS storage and bandwidth allowances depend on the plan. Going over can block LFS uploads and downloads. Read the current numbers; decide who pays.

## CI
at: Jobs must fetch LFS content explicitly
With GitHub Actions, `actions/checkout@v5` has an `lfs: true` option. Check the action's page for the current version.

## Do not commit it
at: Ask first whether it belongs in Git.
Rebuild it in CI, keep it in cloud storage with a link, or attach it to a release. Use LFS when the team really needs the files versioned with the code.

## Why it matters
at: It keeps clones small and fast.
Small clones, no one-way mistake, but one more tool, one more service with quotas, and a rule to follow.

## In your repo
at: Read-only first. None of this needs Git LFS.
Find your largest tracked files, look for `filter=lfs` in `.gitattributes`, and never run `git lfs migrate` alone.
