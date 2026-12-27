# Module 6 · Collaborating on GitHub

This module is about working with other people on GitHub: copying a project with a fork, tracking work with issues and labels, proposing changes with pull requests from branches and from forks, talking well in comments, and keeping questions out of the issue list with Discussions. Everything happens in your own `practice-sandbox` repository and in a pretend fork on your computer.

| | Page | Time |
|---|---|---|
| 6.1 | [Forking and cloning](6-1-forking-and-cloning.md) | 20 min |
| 6.2 | [Issues](6-2-issues.md) | 25 min |
| 6.3 | [Labels](6-3-labels.md) | 20 min |
| 6.4 | [Pull requests](6-4-pull-requests.md) | 25 min |
| 6.5 | [Pull requests from a fork, and collaborators](6-5-pull-requests-from-a-fork-and-collaborators.md) | 20 min |
| 6.6 | [Comments, mentions, reactions and saved replies](6-6-comments-mentions-reactions-and-saved-replies.md) | 20 min |
| 6.7 | [GitHub Discussions](6-7-github-discussions.md) | 20 min |

**By the end of this module** you can fork a repository and keep it in sync through an `upstream` remote, write an issue a stranger can act on, close it from a pull request with `Fixes #12`, build an issue form and a pull request template, run a small label set with a weekly triage, open and review a pull request (including one from a fork), use mentions, reactions and saved replies without noise, and decide between an issue and a discussion.

**Adds to the work kit:** the [issue forms, labels and PR template](../../kit/issue-and-pr-templates.md).

## Milestone: use it at work

- **At work you can now:** make every new issue and pull request arrive with the facts a reviewer needs, and sort incoming issues with labels.
- **Tool:** [Issue forms, labels and PR template](../../kit/issue-and-pr-templates.md), copied into your repository as `.github/ISSUE_TEMPLATE/` and `.github/pull_request_template.md`.
- **Playbook section:** 6, which now holds the fork or branch rule, what a bug report must contain, the label set and who triages, pull request rules, who may collaborate, comment etiquette, and where questions go.
- **Done when:**
  - [ ] `.github/ISSUE_TEMPLATE/` holds at least one issue form that GitHub shows on the new-issue page, and a `config.yml` that says whether blank issues are allowed and where questions go.
  - [ ] `.github/pull_request_template.md` is on the default branch, and a new pull request opens with it filled in.
  - [ ] The labels the forms add exist in the repository, and the label set is written down in `.github/labels.md`.
  - [ ] A lead opened a test issue from each form and a test pull request, and everything the team wants to see arrived.
  - [ ] Every answer in playbook section 6 is marked decided, guess (?) or open, and every open item has a name next to it.

**Team session (optional, about an hour):** open five recent issues and five recent pull requests together. For each, ask: could someone act on this without asking a question? Write down the questions you would have wanted answered up front, and turn them into the fields of the bug report form and the sections of the pull request template. Agree the label set and who triages. Then put the files into the repository through one pull request, and open a test issue and a test pull request to see them work.
