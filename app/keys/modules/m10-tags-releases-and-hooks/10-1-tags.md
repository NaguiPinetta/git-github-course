# Key points · 10.1 Tags

## What this lesson covers
at: tags as fixed names for commits
**Tags** are fixed names for commits: lightweight and annotated, tagging old commits, listing, pushing and deleting them, and semantic versioning.

## A milestone stone
at: Think of the milestone stones along a hiking path.
A path keeps going, but a stone with a name stays where it was set. Anyone can say "meet at the summit hut" and arrive at the same spot.

## What a tag is
at: is such a stone in your history
A **tag** is a fixed name for one commit. Branch names move with every commit; a tag stays put. That makes tags the right name for **releases**.

## Two kinds
at: A lightweight tag is only a name that points at a commit.
A **lightweight** tag is just a name. An **annotated** tag is its own object with tagger, date and message. Use annotated tags for anything you publish.

## Creating tags
at: The first line makes a lightweight tag on the commit you are on.
`git tag v0.9-test` makes a lightweight tag. `git tag -a v1.2.0 -m "..."` makes an annotated one. Add a commit at the end to tag an older commit.

## Reading tags
at: lists all tags in alphabetical order
`git tag -l "v1.*"` filters by pattern, `git show <tag>` shows the message and the commit, and `git describe` counts from the nearest annotated tag: `v1.1.0-2-g9a8b7c6`.

## Pushing tags
at: A normal git push does not send tags.
Push one tag with `git push origin v1.2.0`. `--follow-tags` sends new commits with their annotated tags. `--tags` sends **every** tag, so use it with care.

## Deleting tags
at: removes the tag on your computer only
`git tag -d <tag>` deletes locally; `git push origin --delete <tag>` deletes on the remote. Others keep what they fetched, so never move a published tag.

## Semantic versioning
at: Most teams name release tags with semantic versioning
`MAJOR.MINOR.PATCH`: patch for a fix, minor for a compatible feature, major for a breaking change. Smaller numbers reset to zero.

## Pre-releases and signing
at: When a number goes up, the smaller ones go back to zero.
`v1.3.0-rc.1` marks a release candidate. A **signed tag** (`git tag -s`) can be verified by others; it needs a key you have set up.

## Why it matters
at: A tag names a release for good.
A tag gives an exact answer to "which version?", records who and why, drives GitHub releases, and is hard to take back once pushed.

## In your repo
at: Does your repository have tags?
Look at your tags, whether they follow one pattern, and whether `git describe --tags` matches the version your team names. Agree before you push a tag.
