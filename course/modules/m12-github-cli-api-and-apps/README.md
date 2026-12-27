# Module 12 · GitHub CLI, API and apps

This module is about talking to GitHub from the terminal and from code, without the website. You install and sign in to the GitHub CLI, run everyday commands, turn them into safe scripts, learn what the REST and GraphQL APIs are, choose between Apps, OAuth Apps and tokens, and check a webhook signature. Most steps run offline on saved sample data in the practice repository `gh-lab`; the steps that touch GitHub are optional and use your own `practice-sandbox`.

| | Page | Time |
|---|---|---|
| 12.1 | [Installing and signing in to the GitHub CLI](12-1-installing-and-signing-in-to-the-github-cli.md) | 20 min |
| 12.2 | [Repositories, issues and pull requests from gh](12-2-repositories-issues-and-pull-requests-from-gh.md) | 25 min |
| 12.3 | [gh in automation](12-3-gh-in-automation.md) | 30 min |
| 12.4 | [The GitHub API: REST and GraphQL](12-4-the-github-api-rest-and-graphql.md) | 25 min |
| 12.5 | [GitHub Apps and OAuth Apps](12-5-github-apps-and-oauth-apps.md) | 20 min |
| 12.6 | [Webhooks](12-6-webhooks.md) | 30 min |

**By the end of this module** you can sign in to `gh` without pasting a token and let Git share the login; create, check out, review and merge pull requests from the terminal; turn a `gh` command into a script with `set -eu`, a usage message, a limit and an offline test mode; run it in a workflow with the job token and read-only permissions; read a REST answer with its headers and pages, and write a GraphQL query that can page; explain why a GitHub App beats a personal token for team automation, and review installed Apps, OAuth authorizations and tokens; and verify a webhook signature with HMAC SHA-256 in constant time. You will have a `gh-lab` repository with a tested script, a workflow and a verifier, and a `scripts/gh/` folder ready to copy to work.

**Adds to the work kit:** the [team automation scripts](../../kit/automation-scripts.md).

## Milestone: use it at work

- **At work you can now:** run a regular chore (a weekly list of pull requests nobody has reviewed, a label sync, a draft of release notes) from a reviewed script, locally or in Actions, with the smallest token that does the job.
- **Tool:** [Team automation scripts](../../kit/automation-scripts.md), copied into your repository as `scripts/gh/` (from [files/scripts/gh/](../../kit/files/scripts/gh/)).
- **Playbook section:** 12, which now holds how we sign in to `gh`, which token each script uses, where scripts live and who reviews them, which API we use for what, who reviews Apps and tokens, and how webhooks are owned.
- **Done when:**
  - [ ] `scripts/gh/` is on `main` with at least `open-prs-waiting-for-review.sh`; each script is executable, passes `sh -n`, starts with `set -eu` and prints a usage message for `--help`.
  - [ ] No script, workflow or file contains a token, and every script reads its token from `GH_TOKEN` or the job token.
  - [ ] One script has run for real on the team repository (`--help` first), and one workflow runs it with `permissions:` that list only read rights.
  - [ ] Playbook section 12 says which kind of token each script uses (job token, App or fine-grained token) and who reviews installed Apps and tokens.
  - [ ] Every answer in playbook section 12 is marked decided, guess (?) or open, and every open item has a name next to it.

**Team session (optional, about an hour):** read one script together, line by line, and ask of each line: what does it change on GitHub, which token does it need, and what happens on a failure? Then open the organization's Settings and list the installed Apps, the authorized OAuth Apps and the webhooks with their owners. Finish by running `open-prs-waiting-for-review.sh` on the team repository and deciding who looks at its list each week.
