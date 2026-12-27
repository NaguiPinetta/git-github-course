# Lesson 13.5 · Git LFS

**Covers:** the problem large binary files cause in a Git repository; how Git LFS (Large File Storage) solves it with small pointer files; `git lfs install`, `git lfs track`, the lines it writes into `.gitattributes`, `git lfs ls-files`; `git lfs migrate` for files that are already in history, with its warning; storage and bandwidth quotas on GitHub; and the alternative of not committing the file at all. **Does not cover:** other `.gitattributes` rules (Lesson [13.4](13-4-git-attributes.md)), keeping build output and secrets out of Git (Lesson [1.4](../m01-repository-basics/1-4-ignoring-files-with-gitignore.md)), rewriting history on a shared branch (Lesson [9.7](../m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md)), or release assets on GitHub (Lesson [10.2](../m10-tags-releases-and-hooks/10-2-github-releases.md)).

## 1 · The idea

Git keeps **every version of every file, forever**, inside the repository, and every clone downloads all of it. For source code that is cheap: text compresses well and changes are small. A design file, a video or a dataset is different. Change one pixel in a 50 MB image and Git stores a new, nearly full 50 MB copy. After twenty edits, every new colleague downloads a gigabyte of old versions to read a few text files.

Picture a library. Books are light, so all of them sit on one shelf. A piano is not a book: you keep a **label** on the shelf that says where the piano is, and the piano stays in a warehouse.

**Git LFS** works the same way. A **pointer file** is a tiny text file, a few lines long, that sits in the repository in place of the big file. It names the real content by a fingerprint. The real content goes to a separate storage (the **LFS server**, which GitHub provides) and is fetched only for the version you check out.

```
version https://git-lfs.github.com/spec/v1
oid sha256:4d7a214614ab2935c943f9e0ff69d22eadbb8f32b1258daaa5e2ca24d17e2393
size 12345678
```

(This pointer is an example. The `oid` is the fingerprint of the content and `size` is its size in bytes.)

**Git LFS is a separate program** that works together with Git. It has to be installed on every computer that touches the repository: on a Mac with a package manager, on Windows often together with Git itself (check with `git lfs version`), on Linux with the system's package manager. If `git lfs version` answers `git: 'lfs' is not a git command`, it is not installed yet.

**How you use it.**

- `git lfs install` sets up Git to hand LFS files to the program. By default it changes your personal Git configuration, once per computer. `git lfs install --local` does it for one repository only; this lesson uses that form.
- `git lfs track "*.psd"` says "files matching this pattern go to LFS". It does not move anything by itself: it writes one line into `.gitattributes` (Lesson [13.4](13-4-git-attributes.md)):

```
*.psd filter=lfs diff=lfs merge=lfs -text
```

  That file must be committed **before** you add the big files, and it must be committed for everyone: a colleague without the line would commit the big file the old way.
- After that you use Git as usual: `git add`, `git commit`, `git push`. Git swaps the content for a pointer when it saves the file, and `git push` also uploads the content to the LFS server. `git clone` and `git switch` download what the checked-out version needs.
- `git lfs ls-files` lists the files stored through LFS, and `git lfs track` with no pattern lists the patterns.

**What it does not do.** Turning LFS on does not shrink the history that is already there. If big files were committed before, their old versions stay in every clone. `git lfs migrate import --include="*.psd" --everything` can rewrite history so old commits use pointers too. **That rewrites commits**, so every ID after the first changed file changes: it is the case of Lesson [9.7](../m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md), needs the whole team, open pull requests to be merged or rebased, and a backup first. Never run it on a shared repository without agreeing on it. `git lfs migrate info` only reports what is large, and changes nothing.

**Limits on GitHub.** As of December 2026, GitHub gives each account or organization an LFS storage allowance and a monthly bandwidth allowance that depend on the plan, and you can buy more. When the allowance is used up, uploads or downloads of LFS files can be blocked until you add more or the month resets. Each download of an LFS file by a person, a fork or a CI job counts as bandwidth, and GitHub also refuses ordinary (non-LFS) files above a size limit. Read the current numbers on GitHub's billing and LFS pages before you decide, and ask who pays.

**In CI.** Jobs must fetch LFS content explicitly: with GitHub Actions, `actions/checkout@v5` has an `lfs: true` option (check the action's page for the current version).

**The cheapest alternative: do not commit the file.** Ask first whether it belongs in Git. A build result can be created again in CI. A dataset can live in cloud storage with a link and a checksum in the repository. A final release video can be a release asset. An image only needed once can stay in the design tool. Add such files to `.gitignore` (Lesson [1.4](../m01-repository-basics/1-4-ignoring-files-with-gitignore.md)). Use LFS when the team really needs these files versioned with the code, such as game art or design sources.

## 2 · Why it matters

- **It keeps clones small and fast.** The history holds pointers; content comes only for the versions you use.
- **It avoids a one-way mistake.** A huge file, once pushed, is in the history for everybody until history is rewritten. Turning LFS on early is one `.gitattributes` line; fixing it later is a rewrite.
- **It has costs.** One more tool to install, one more service with quotas, and a rule everyone must follow.

## 3 · Try it

Twenty minutes. This lesson needs Git LFS on your computer. The course writer could not run these steps on the machine used to write it, so the outputs below come from the Git LFS documentation and the usual behaviour of the tool; yours may differ slightly. Nothing here uploads anything: the practice repository has no remote.

1. Check that Git LFS is installed. If you get `git: 'lfs' is not a git command`, install it for your system first (your IT team or the Git LFS website has the steps), then try again:

```bash
git lfs version
```

2. Build the lab and turn LFS on for this repository only:

```bash
bash ~/git-github-course/practice/m13-lfs.sh
cd ~/git-practice/lfs-lab
git lfs install --local
```

3. Track design files and look at what changed:

```bash
git lfs track "*.psd"
cat .gitattributes
git status --short
```

4. Commit the rule first, then the design file:

```bash
git add .gitattributes
git commit -m "Track PSD files with Git LFS"
git add design/hero.psd
git commit -m "Add hero design"
```

5. Ask Git LFS and Git what they hold:

```bash
git lfs ls-files
git cat-file -p HEAD:design/hero.psd
git check-attr filter -- design/hero.psd
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 13.5`. It looks at `~/git-practice/lfs-lab` without needing Git LFS itself: `.gitattributes` is committed with the LFS line for `*.psd`, `git check-attr` reports `filter: lfs` for `design/hero.psd`, and the design file is committed after the rule.

**What you should see:** (1) A line starting `git-lfs/` with a version number, or the error above. (2) `Updated Git hooks.` and `Git LFS initialized.` (3) `Tracking "*.psd"`, then `.gitattributes` printing `*.psd filter=lfs diff=lfs merge=lfs -text`, and `?? .gitattributes`, `?? design/` in the status. (4) Two commits; the second reports `1 file changed` with a few lines in it, the size of a pointer, not of the design file. (5) One line like `4d7a214614 * design/hero.psd` (the first characters of the content's fingerprint, then `*` meaning the real content is in your folder); the pointer text with `version`, `oid sha256:` and `size` lines; and `design/hero.psd: filter: lfs`.

## 4 · In your repo

Read-only first. None of this needs Git LFS.

```bash
git ls-files -z | xargs -0 du -k 2>/dev/null | sort -n | tail -5
cat .gitattributes
du -sh .git
```

- Which tracked files are the largest? Binary files in the tens of megabytes are LFS candidates (or candidates to leave out of Git).
- Does `.gitattributes` already contain `filter=lfs` lines? If yes, check that every colleague and every CI job has Git LFS installed.
- If the repository is already heavy because of old large files, do not run `git lfs migrate` on your own. Describe the problem to the team: it is a planned, shared rewrite.

Questions to bring to the team:

- Which kinds of large file may be committed, which go to LFS, and which stay out of Git?
- Who watches our GitHub LFS storage and bandwidth, and who pays when we go over?

## 5 · Check yourself

1. What is in a repository in place of a file stored with Git LFS? **A small pointer file; the real content is on the LFS server.**
2. Which command makes `*.psd` files go to LFS, and what does it write? **`git lfs track "*.psd"`; a line with `filter=lfs diff=lfs merge=lfs -text` in `.gitattributes`.**
3. Why commit `.gitattributes` before the big files? **Otherwise the files are committed the ordinary way and stay in history.**
4. Does turning on LFS shrink a history that already holds big files? **No; only `git lfs migrate`, which rewrites history, can, and that needs the team's agreement.**
5. Name an alternative to LFS. **Do not commit the file: rebuild it in CI, keep it in cloud storage with a link, or attach it to a release.**

## 6 · Playbook note

In section 13 of your team Git playbook, write one line: which kinds of large file go to Git LFS, which are kept out of Git, and who owns the LFS storage budget on GitHub? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git LFS documentation and manual pages (`git-lfs-install`, `git-lfs-track`, `git-lfs-ls-files`, `git-lfs-migrate`) and its file format specification.
- GitHub Docs, the pages "About Git Large File Storage", "About storage and bandwidth usage" and "About large files on GitHub".
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 10, "Git Internals", on how Git stores objects (why large files are costly).
- roadmap.sh, "Git and GitHub": topic name "Git LFS" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Git keeps every version of every file, forever, and every clone downloads all of it. For code, that's cheap. For a design file, a video or a dataset, it's not. Change one pixel in a fifty megabyte image, and Git stores a new, nearly full copy. After twenty edits, every new colleague downloads a gigabyte of old versions.

Picture a library. Books are light, so they all sit on a shelf. A piano doesn't go on the shelf, twenty times. You put a label on the shelf saying where the piano is. The piano stays in a warehouse.

That's Git LFS. In the repository there's a tiny pointer file: three lines, with a fingerprint and a size. The real content goes to a separate storage, and is fetched only for the version you check out.

[ pause ]

Git LFS is a separate program. It must be installed on every computer that touches the repository. Check with git lfs version.

Then: git lfs install, once. And git lfs track, in quotes, star dot psd. That writes one line in dot git attributes. Commit that file first, before the big files, and make sure everyone has it. After that, git add, commit and push work as usual. Git lfs ls-files lists what LFS holds.

[ pause ]

What LFS doesn't do: shrink history you already have. Old big files stay in every clone. Git lfs migrate can rewrite history to fix that, but that rewrites commits. It needs the whole team, a backup, and a plan. Never on a shared repository alone.

On GitHub, LFS has a storage allowance and a bandwidth allowance, which depend on your plan. As of December twenty twenty-six, going over can block uploads and downloads until you add more. Read the current numbers, and decide who pays.

And remember: the cheapest alternative is not to commit the file. Rebuild it in CI, keep it in cloud storage with a link, or attach it to a release.

Try it now. Install Git LFS, track star dot psd, and look at the pointer.

</details>
