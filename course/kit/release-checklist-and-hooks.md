# Release checklist and hooks pack

**The question it answers:** how do we make a release the same way every time, and which mistakes does Git stop for us before they leave a computer? Module 10 builds it. It lands in your repository as `RELEASING.md` (the ready file is [`files/RELEASING.md`](files/RELEASING.md)) and a `.githooks/` folder with three hooks: [`pre-commit`](files/hooks/pre-commit), [`commit-msg`](files/hooks/commit-msg) and [`pre-push`](files/hooks/pre-push). Its decisions fill section 10 of your team Git playbook ([team-playbook.md](team-playbook.md)).

The order of work is: decide the rules in the table below, write them into `RELEASING.md` and into the three marked lines of the hooks, try the hooks in a practice repository, then add everything to your real repository with a pull request like any other change. Mark every answer **decided**, **guess (?)** or **open**, and put a name next to every open item.

## The team's rules (playbook section 10)

| # | Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | Version format and who chooses the next number: `vMAJOR.MINOR.PATCH`, a date, or something else? (Lesson [10.1](../modules/m10-tags-releases-and-hooks/10-1-tags.md)) | | | |
| 2 | Are release tags always annotated, what must the message say, and who may push or delete a tag? | | | |
| 3 | Release notes: who writes them, who reads the draft, and do we keep a `CHANGELOG.md` as well? (Lesson [10.2](../modules/m10-tags-releases-and-hooks/10-2-github-releases.md)) | | | |
| 4 | When is a release a pre-release, and which one is marked "Latest"? | | | |
| 5 | Where do shared hooks live, and how does a new clone turn them on? (Lesson [10.3](../modules/m10-tags-releases-and-hooks/10-3-git-hooks-what-why-client-and-server.md)) | | | |
| 6 | Which checks are hook only, CI only, or both? When is `--no-verify` allowed? | | | |
| 7 | Pre-commit: the size limit in kilobytes, the marker words, and which other patterns stop a commit. (Lesson [10.4](../modules/m10-tags-releases-and-hooks/10-4-pre-commit-and-commit-msg-hooks.md)) | | | |
| 8 | Commit-msg: the allowed types, the maximum subject length, and which messages pass unchecked. | | | |
| 9 | Pre-push: which branches nobody pushes to directly, which test command runs, and is the same rule a ruleset on GitHub? (Lesson [10.5](../modules/m10-tags-releases-and-hooks/10-5-pre-push-post-checkout-and-post-update-hooks.md)) | | | |
| 10 | How do we share code between repositories (submodule, package manager, subtree, copy), and who updates the pin? (Lesson [10.6](../modules/m10-tags-releases-and-hooks/10-6-patches-and-submodules.md)) | | | |
| 11 | Who may make a release, and what is the plan when the release goes wrong? | | | |

Hints for the harder rows:

- **Row 2.** "Never move a published tag" is the answer most teams end up with.
- **Row 6.** A hook is quick feedback on one computer; CI is the enforced check. If a rule must hold, put it in CI or a ruleset too.
- **Row 7.** Pick a size limit above your largest normal file, so the hook only fires for mistakes. 1024 kilobytes is a common start.
- **Row 9.** If you can make GitHub refuse direct pushes to `main` (Settings, then Rules or Branches), write the same rule here and there.

## `RELEASING.md`: the release checklist

Copy [`files/RELEASING.md`](files/RELEASING.md) to the top of your repository. Replace every `[FILL IN: ...]` and delete any line that does not apply. Its headings are the ones the course checks can test for: Before you release, Choose the version, Write the notes, Tag, Publish the release, After the release, and If something goes wrong.

## The hooks pack

Put the three files in a `.githooks/` folder at the top of your repository, make them executable, commit them, and turn them on in your clone:

```bash
mkdir .githooks
cp ~/git-github-course/course/kit/files/hooks/* .githooks/
chmod +x .githooks/*
git config core.hooksPath .githooks
git add .githooks
git commit -m "chore: add shared git hooks"
```

What each hook does, in one line:

| Hook | Stops | Settings to fill in |
|---|---|---|
| `pre-commit` | a commit with a merge-conflict marker, the words `DO NOT COMMIT`, or a staged file over the size limit | `MAX_KB` |
| `commit-msg` | a commit whose subject is not `type(scope): description`, or is over the length limit | `TYPES`, `MAX` |
| `pre-push` | a direct push to `main` or `master`; a push when the test script fails | `PROTECTED`, `TEST_SCRIPT` |

All three are plain `sh`, so they work on macOS, Linux and Git for Windows. Each file has comments on the lines to change (they start with `FILL IN`). On Windows, if a file does not arrive executable, run `git update-index --chmod=+x .githooks/pre-commit` for each one before committing.

Add this line to your README or `CONTRIBUTING.md`, because the setting is not cloned with the repository:

> After cloning, run `git config core.hooksPath .githooks` once. To skip a hook in an emergency, add `--no-verify`.

If your computer has a global `core.hooksPath` (for example for a secret scanner), the local setting replaces it in this repository. Either call the scanner from your own hook, or agree that CI does that check (Lesson [10.3](../modules/m10-tags-releases-and-hooks/10-3-git-hooks-what-why-client-and-server.md)).

## Done when

- [ ] `RELEASING.md` is in the repository with no `[FILL IN` left, and it was followed once for a real or practice release.
- [ ] `.githooks/` holds `pre-commit`, `commit-msg` and `pre-push`, committed with the executable mode (`git ls-files -s .githooks` shows `100755`).
- [ ] A fresh clone follows the README line, and `git commit -m "updated stuff"` is refused with a message that says why.
- [ ] Section 10 of the playbook is filled, every answer marked decided, guess (?) or open, and every open item has a name next to it.
- [ ] The rules that must hold (no direct push to `main`, passing checks) are enforced on GitHub as well, not only by hooks.
