# Module 10 · Tags, releases and hooks

A project is more than its latest commit. This module is about naming the points that matter (tags and releases), about small checks Git runs for you before a mistake leaves your computer (hooks), and about two ways of moving code between repositories (patches and submodules).

| | Page | Time |
|---|---|---|
| 10.1 | [Tags](10-1-tags.md) | 20 min |
| 10.2 | [GitHub Releases](10-2-github-releases.md) | 20 min |
| 10.3 | [Git hooks: what, why, client and server](10-3-git-hooks-what-why-client-and-server.md) | 15 min |
| 10.4 | [pre-commit and commit-msg hooks](10-4-pre-commit-and-commit-msg-hooks.md) | 20 min |
| 10.5 | [pre-push, post-checkout and post-update hooks](10-5-pre-push-post-checkout-and-post-update-hooks.md) | 20 min |
| 10.6 | [Patches and submodules](10-6-patches-and-submodules.md) | 25 min |

**By the end of this module** you can mark a release with an annotated tag and push it, turn a tag into a GitHub release with notes written for users, explain what a Git hook is and why a team shares hooks through a `.githooks/` folder and `core.hooksPath`, write and test pre-commit, commit-msg, pre-push, post-checkout and post-update hooks in plain `sh`, say what hooks cannot enforce and what CI and rulesets are for, send a change as a patch with `git format-patch` and `git am`, and add, clone and update a submodule.

**Adds to the work kit:** the [release checklist and hooks pack](../../kit/release-checklist-and-hooks.md).

## Milestone: use it at work

- **At work you can now:** make a release by a written checklist, and show your team hooks that catch the common mistakes before a commit or push leaves a computer.
- **Tool:** [Release checklist and hooks pack](../../kit/release-checklist-and-hooks.md), copied into your repository as `RELEASING.md` (the ready file is [`files/RELEASING.md`](../../kit/files/RELEASING.md)) and a `.githooks/` folder (the ready hooks are in [`files/hooks/`](../../kit/files/hooks/)).
- **Playbook section:** 10, which now holds the version and tag rule, the release notes rule, where hooks live and how a clone turns them on, what each hook checks, which branches nobody pushes to directly, and how code is shared between repositories.
- **Done when:**
  - [ ] `RELEASING.md` is in the repository with no `[FILL IN` left, and someone other than its writer has followed it.
  - [ ] `.githooks/` holds `pre-commit`, `commit-msg` and `pre-push`, committed with the executable mode, and the README tells a new clone to run `git config core.hooksPath .githooks`.
  - [ ] A bad commit message and a file with a conflict marker are both refused in a fresh clone that followed the README.
  - [ ] Section 10 of the playbook is filled, every answer marked decided, guess (?) or open, and every open item has a name next to it.
  - [ ] The rules that must hold are also enforced on GitHub (a ruleset or required checks), not only by hooks.

**Team session (optional, about an hour):** put `git tag --sort=-version:refname`, the Releases page and the output of `git config --show-origin --get-all core.hooksPath` on a screen. Go through the [release checklist and hooks pack](../../kit/release-checklist-and-hooks.md) row by row, settle what you can, and give a name and a date to each open item. Close by making a practice release together, tag, draft and notes, with the checklist, and by trying to commit a message the hook refuses.
