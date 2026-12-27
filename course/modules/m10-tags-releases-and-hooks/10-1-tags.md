# Lesson 10.1 · Tags

**Covers:** tags as fixed names for commits; lightweight and annotated tags; tagging the current commit and an older one with `git tag -a v1.2.0 -m "..."`; listing tags with patterns and reading them with `git show` and `git describe`; pushing tags (`git push origin v1.2.0`, `--tags`, `--follow-tags`); deleting tags locally and on the remote; semantic versioning (`MAJOR.MINOR.PATCH`). **Does not cover:** turning a tag into a GitHub release with notes and files (Lesson [10.2](10-2-github-releases.md)), branches that move with every commit (Lesson [2.1](../m02-branches/2-1-what-a-branch-is-and-head.md)), signing a tag with a key (Module [14](../m14-more-github-features/README.md), which covers security features), or creating releases from the command line (Module [12](../m12-github-cli-api-and-apps/12-3-gh-in-automation.md)).

## 1 · The idea

Think of the milestone stones along a hiking path. The path keeps going, but at some points a stone is set in the ground with a name on it: "Summit hut". The stone does not move. Anyone can say "meet me at the summit hut" and everyone goes to the same spot.

A **tag** is such a stone in your history: a fixed name for one commit. A branch name moves forward every time you commit. A tag stays where it was put. That is why teams use tags for **releases**: `v1.0.0` always means exactly the files of that one commit, today and in five years.

Git has two kinds of tag:

- A **lightweight tag** is only a name that points at a commit. Nothing else is stored. It is quick, and fine for a private bookmark.
- An **annotated tag** is a small object of its own. It stores the tagger's name and email, the date and a message, and then points at the commit. Use it for anything you publish. `git show` and `git describe` treat annotated tags as the real releases.

Create them like this:

```bash
git tag v0.9-test
git tag -a v1.2.0 -m "Add parking information"
```

The first line makes a lightweight tag on the commit you are on. The second makes an annotated tag (`-a`) with a message (`-m`). If you leave off `-m`, Git opens your editor for the message, as `git commit` does. Add a commit name at the end to tag an older commit: `git tag -a v1.0.0 -m "First release" HEAD~3`.

**Reading tags.**

- `git tag` lists all tags in alphabetical order. `git tag -l "v1.*"` lists only those that match a pattern. `git tag -n1` adds the first line of each message.
- `git show v1.0.0` prints the tag's message and who made it, then the commit it points at.
- `git describe` answers "where am I, counted from the last tag?". On the tagged commit it prints the tag name. Two commits later it prints something like `v1.1.0-2-g9a8b7c6`: the nearest tag, the number of commits since, and `g` plus the start of the commit ID. Plain `git describe` only looks at annotated tags; `git describe --tags` also counts lightweight ones.

**Pushing tags.** A normal `git push` does **not** send tags. You choose:

- `git push origin v1.2.0` sends one tag. This is the safest, because you say exactly what you publish.
- `git push --follow-tags` sends your new commits plus the annotated tags that point at them.
- `git push --tags` sends every tag you have, lightweight ones and old test tags included. Use it with care.

A clone gets the tags on the remote. Later, `git fetch --tags` brings in new ones (Lesson [3.4](../m03-remotes/3-4-fetch-without-merge.md)).

**Deleting tags.** `git tag -d v0.9-test` removes the tag on your computer only. To remove it on the remote too, run `git push origin --delete v0.9-test`. Other people who already fetched the tag keep their copy until they delete it themselves, so a published tag should be treated as final. Do not move a published tag to another commit; publish a new version instead.

**Version numbers.** Most teams name release tags with **semantic versioning**: `MAJOR.MINOR.PATCH`, often written `v2.4.1`.

- **PATCH** goes up for a bug fix that changes nothing else (`1.2.0` to `1.2.1`).
- **MINOR** goes up for a new feature that keeps old behaviour working (`1.2.1` to `1.3.0`).
- **MAJOR** goes up when something breaks for the people who use your project (`1.3.0` to `2.0.0`).

When a number goes up, the smaller ones go back to zero. A name such as `v1.3.0-rc.1` marks a release candidate: a version that is nearly ready. Lesson [7.1](../m07-team-practices/7-1-commit-messages.md) showed Conventional Commits, where `fix` leads to a patch, `feat` to a minor and `!` to a major version. That is why a clear commit history makes the next number easy to choose.

A **signed tag** (`git tag -s`) carries a digital signature so others can verify who made it. It needs a key you have set up; signing is part of the security topics in Module [14](../m14-more-github-features/README.md).

## 2 · Why it matters

- **A tag names a release for good.** "Which version is the customer running?" has an exact answer: the commit behind `v1.2.0`.
- **Annotated tags record who and why.** The message and the tagger's name stay with the release.
- **Tags drive releases.** GitHub builds a release from a tag (Lesson [10.2](10-2-github-releases.md)), and many build tools read the latest tag as the version.
- **A pushed tag is hard to take back.** Because others copy it, deleting and re-making a tag causes confusion. Check the number before you push.

## 3 · Try it

Twenty minutes. Build a small project with six commits and a pretend GitHub on your own computer:

```bash
bash ~/git-github-course/practice/m10-release-lab.sh
cd ~/git-practice/release-lab/app
```

1. Look at the history. There are no tags yet:

```bash
git log --oneline
git tag
```

2. Make a lightweight tag and see what kind of object it is:

```bash
git tag v0.9-test
git tag
git cat-file -t v0.9-test
```

3. Tag an older commit with an annotated tag. `HEAD~3` is the commit "fix: correct the Sunday closing time". Then look inside:

```bash
git tag -a v1.0.0 -m "First public version: menu and opening hours" HEAD~3
git cat-file -t v1.0.0
git show v1.0.0 --stat
```

4. Tag the newest commit, then list tags:

```bash
git tag -a v1.1.0 -m "Add tea and bank holidays"
git tag -l "v1.*"
git tag -n1
git describe
```

5. Push one tag, then push the other with `--follow-tags`, and ask the remote what it has:

```bash
git push origin v1.0.0
git push --follow-tags
git ls-remote --tags origin
```

6. Make a new commit, see how `git describe` counts, tag it and push the commit and its tag together:

```bash
echo "- Free parking behind the cafe" >> hours.md
git commit -am "feat: add parking info"
git describe
git tag -a v1.2.0 -m "Add parking info"
git describe
git push --follow-tags
```

7. The test tag was a mistake. Push it by accident with `--tags`, then remove it everywhere:

```bash
git push --tags
git tag -d v0.9-test
git push origin --delete v0.9-test
git ls-remote --tags origin
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 10.1`. It looks at `~/git-practice/release-lab/app`: the three annotated tags, the commits they point at, that the remote has them, and that the test tag is gone from both places.

**What you should see:** (1) Six commits, newest `fix: list bank holidays`, and no output from `git tag`. (2) `v0.9-test`, then `commit`: a lightweight tag is just a name for a commit. (3) `tag`, then `tag v1.0.0`, `Tagger:` with your name, the date, your message, and the commit "fix: correct the Sunday closing time" with `hours.md | 1 +`. Your commit IDs and dates differ. (4) `v1.0.0` and `v1.1.0` for the pattern; `git tag -n1` shows each name with its message (and `v0.9-test` with the last commit subject, since it has no message of its own); `git describe` prints `v1.1.0`. (5) A line `* [new tag] v1.0.0 -> v1.0.0`, then `* [new tag] v1.1.0 -> v1.1.0`, then `ls-remote` lists `refs/tags/v1.0.0` and `refs/tags/v1.1.0`, each followed by a line ending in `^{}` that shows the commit the tag points at. (6) The first `git describe` prints `v1.1.0-1-g` and seven characters; after tagging it prints `v1.2.0`; the push shows `main -> main` and `* [new tag] v1.2.0 -> v1.2.0`. (7) `* [new tag] v0.9-test -> v0.9-test` (that is the accident), `Deleted tag 'v0.9-test'`, `- [deleted] v0.9-test`, and a final list with only `v1.0.0`, `v1.1.0` and `v1.2.0`.

## 4 · In your repo

Read-only first:

```bash
git tag --sort=-version:refname | head
git describe --tags
git show --stat $(git tag --sort=-version:refname | head -1)
```

- Does your repository have tags? Do they follow one pattern (`v1.2.3`, `1.2.3`, a date)? Are the recent ones annotated? `git cat-file -t <tag>` says `tag` for annotated and `commit` for lightweight.
- Does `git describe --tags` match what your team calls the current version?
- Does the team ever say "the release" without a tag to point at?

Creating a tag and pushing it changes shared state: agree with your team who may do it and which version number comes next before you push.

Questions to bring to the team:

- What is our version number rule: `vMAJOR.MINOR.PATCH`, a date, or something else? Who decides the next number?
- Are release tags always annotated, and what must the message say?
- Who may push or delete a tag, and do we ever move one? (A good answer is: never move a published tag.)

## 5 · Check yourself

1. What is the difference between a lightweight and an annotated tag? **A lightweight tag is only a name for a commit; an annotated tag is its own object with tagger, date and message.**
2. Does `git push` send your tags? **No. Push one with `git push origin <tag>`, annotated ones that belong to new commits with `--follow-tags`, or all with `--tags`.**
3. How do you delete a tag on the remote? **`git push origin --delete <tag>` (and `git tag -d <tag>` for your own copy).**
4. Which part of `v1.3.0` goes up for a fix that changes nothing else, and which for a breaking change? **The last number (patch) for the fix; the first number (major) for a breaking change.**
5. What does `v1.2.0-3-g9a8b7c6` from `git describe` mean? **The nearest tag is `v1.2.0`, you are three commits after it, on the commit that starts with `9a8b7c6`.**

## 6 · Playbook note

In section 10 of your team Git playbook, write the tag rule: the version format, annotated or not, who may push a tag and who decides the next number. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-tag`, `git-describe`, `git-show` and `git-push` manual pages (the `--tags` and `--follow-tags` options).
- Semantic Versioning 2.0.0 (semver.org) for the meaning of major, minor and patch.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, the section on tagging.
- roadmap.sh, "Git and GitHub": topic name "Tags" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture the milestone stones along a hiking path. The path keeps going, but at some points a stone is set in the ground with a name on it. Summit hut. The stone never moves. Anyone can say "meet me at the summit hut", and everyone goes to the same spot.

A tag is that stone in your Git history. A fixed name for one commit. A branch name moves with every commit. A tag stays put. That's why teams use tags for releases: version one point two point zero always means the files of that one commit.

[ pause ]

There are two kinds. A lightweight tag is just a name. An annotated tag is a small object of its own, with the tagger's name, a date and a message. For anything you publish, use annotated: git tag dash a, the name, dash m, and your message. Add a commit at the end if you want to tag an older one.

Git show reads a tag. Git describe tells you where you are, counted from the last tag. On the tagged commit you get the tag name. Two commits later you get the name, dash two, dash g, and the start of the commit ID.

[ pause ]

Here is the thing people miss. A normal git push does not send tags. Push one with git push origin and the tag name. Use dash dash follow-tags to send new commits together with the annotated tags that point at them. Dash dash tags sends everything, including test tags you forgot about, so be careful.

To delete: git tag dash d for your copy, and git push origin dash dash delete for the remote. But once others have fetched a tag, they keep it. So never move a published tag. Publish a new version.

Last, the numbers. Semantic versioning: major, minor, patch. Patch for a fix. Minor for a new feature that breaks nothing. Major when something breaks for your users.

Try it now in the release lab. Tag an old commit, tag the new one, push them, and delete the test tag. Then run the check.

</details>
