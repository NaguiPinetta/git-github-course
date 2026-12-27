# Releasing [FILL IN: project name]

This page says how we make a release, step by step, so that anyone on the team can do it and nothing depends on one person's memory.
[FILL IN: one sentence on what a release is for us, for example "a version people install" or "a deploy to the live site".]

## Before you release

- [ ] `main` is up to date and the automatic checks on it are green.
- [ ] Every change for this release is merged. [FILL IN: how we know, for example a milestone or a label with no open items.]
- [ ] [FILL IN: other checks, for example tests run by hand, a smoke test on staging, a docs check.]
- [ ] The hooks are on in your clone: `git config core.hooksPath .githooks`.

## Choose the version

We use semantic versioning, `MAJOR.MINOR.PATCH`, written as `v[FILL IN: example, such as 1.4.2]`.

- PATCH for a fix that changes nothing else. MINOR for a new feature that keeps old behaviour. MAJOR for a change that breaks users.
- Pre-releases are named `[FILL IN: for example v1.5.0-rc.1]`.
- The person who decides the number is [FILL IN: role or name].

## Write the notes

- Group the notes by what a user notices: New, Fixed, Changed, Removed, Upgrade notes. Leave out internal work.
- [FILL IN: where the notes are kept: the release page, `CHANGELOG.md`, or both, and who reviews them.]

## Tag

Always an annotated tag, on a commit of `main`:

```bash
git switch main
git pull
git tag -a vX.Y.Z -m "Short description of the release"
git push origin vX.Y.Z
```

- Who may push release tags: [FILL IN].
- A published tag is never moved or deleted. If it was wrong, publish a new version.

## Publish the release

1. On GitHub, open the repository's Releases area and draft a new release from the tag.
2. Paste the notes, attach files if any, and mark a pre-release where it applies.
3. A second person reads the draft. Then publish. [FILL IN: or use `gh release create`, see the team scripts.]

## After the release

- [ ] Tell the people who need to know: [FILL IN: channel or list].
- [ ] Check that the released version works: [FILL IN: where and how].
- [ ] Close or move the milestone and the issues that shipped.

## If something goes wrong

- A bad release is fixed with a new patch version, not by editing the tag.
- To undo a change on `main`, use `git revert` (a new commit) rather than rewriting history.
- Who to call: [FILL IN: name or role, and how].
