# Team automation scripts

**Question it answers:** how do we repeat a chore on GitHub (who is waiting for a review, are the labels right, what went into this release) from a small script that anyone can read, review and run, with a token that can do no more than the chore needs? Module 12 builds it. It lands in your work repository as `scripts/gh/`, and its questions fill section 12 of the [team Git playbook](team-playbook.md).

Copy the ready files from [`files/scripts/gh/`](files/scripts/gh/) into `scripts/gh/`, run each one with `--help` first, and put them in through a pull request. Mark every answer **decided**, **guess (?)** or **open**, and put a name next to every open item.

## The scripts

All are POSIX `sh`, start with `set -eu`, print a usage message for `--help` and exit with 2 for a wrong call. None contains a token: each reads the one `gh` already has (your login, or `GH_TOKEN`).

| Script | What it does | Changes GitHub? | Token it needs |
|---|---|---|---|
| [`open-prs-waiting-for-review.sh`](files/scripts/gh/open-prs-waiting-for-review.sh) | Lists open, non-draft pull requests that have no approval and no "changes requested", oldest first: number, title, author, date. `--file` reads a saved `gh pr list --json` file instead (needs `jq`). | No | Read pull requests. Fine-grained token: Pull requests, read (Metadata is read automatically). Workflow: `pull-requests: read` |
| [`label-sync.sh`](files/scripts/gh/label-sync.sh) with [`labels.tsv`](files/scripts/gh/labels.tsv) | Makes a repository's labels match the list: creates missing ones, updates colour and description of existing ones. Never deletes. Prints the commands unless you add `--apply`. | Only with `--apply` | Write issues. Fine-grained token: Issues, read and write. Workflow: `issues: write` |
| [`release-notes.sh`](files/scripts/gh/release-notes.sh) | Prints a Markdown list of the pull requests merged since a date, to paste into a draft release. `--file` reads a saved `gh pr list --state merged --json ...` file (needs `jq`). | No | Read pull requests, as the first script |

## Run it locally

1. Sign in once (`gh auth login`, in the browser; Lesson [12.1](../modules/m12-github-cli-api-and-apps/12-1-installing-and-signing-in-to-the-github-cli.md)). Do not paste a token.
2. From a clone of the repository (or with `-R OWNER/REPO`):

```bash
sh scripts/gh/open-prs-waiting-for-review.sh --help
sh scripts/gh/open-prs-waiting-for-review.sh
sh scripts/gh/release-notes.sh --since 2026-12-01
sh scripts/gh/label-sync.sh scripts/gh/labels.tsv              # dry run: prints the commands
sh scripts/gh/label-sync.sh --apply -R OWNER/practice-sandbox scripts/gh/labels.tsv
```

Try anything that changes GitHub (`label-sync.sh --apply`) on your `practice-sandbox` first. The options go **before** the file name.

## Run it in Actions

Give the job its own token and the smallest permissions; the scripts need no other setup because `gh` is installed on GitHub's hosted runners. Check each action's page for the current version, and pin third-party actions to a full commit SHA.

```yaml
name: PRs waiting for review
on:
  schedule:
    - cron: "17 6 * * 1-5"
  workflow_dispatch:

permissions:
  contents: read
  pull-requests: read

jobs:
  report:
    runs-on: ubuntu-latest
    timeout-minutes: 5
    steps:
      - uses: actions/checkout@v5
      - name: List pull requests waiting for review
        env:
          GH_TOKEN: ${{ github.token }}
          GH_REPO: ${{ github.repository }}
        run: |
          {
            echo "### Waiting for review"
            sh scripts/gh/open-prs-waiting-for-review.sh
          } >> "$GITHUB_STEP_SUMMARY"
```

For `label-sync.sh --apply` change the permissions to `contents: read` and `issues: write`, and run it on `workflow_dispatch` only. If a script must work across repositories or start other workflows, the job token is not enough: use a GitHub App token (Lesson [12.5](../modules/m12-github-cli-api-and-apps/12-5-github-apps-and-oauth-apps.md)), not a person's token.

## Rules for every script in `scripts/gh/`

- It starts with `#!/bin/sh` and `set -eu`, quotes its variables, and passes `sh -n script.sh`.
- It prints a usage message for `-h` and `--help`, and exits 2 for an option it does not know.
- No token, secret or personal address is written in it. The token comes from `GH_TOKEN` or the job token.
- List commands set `--limit`, because `gh` shows only 30 items by default.
- A script that changes GitHub prints what it would do until you add `--apply`.
- Changes to it go through a pull request, like code.

## Fill-in table for playbook section 12

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| How do we sign in to `gh` (browser login only, never a pasted token)? | | | |
| Where do team scripts live (`scripts/gh/`?), and who reviews changes to them? | | | |
| Which token does each script or workflow use: the job token, a GitHub App or a fine-grained token? | | | |
| When do scripts use `gh` commands, `gh api` (REST) or GraphQL, and what do they do at a rate limit? | | | |
| Who reviews installed Apps, authorized OAuth Apps and personal tokens, and how often? | | | |
| Which webhooks exist, who owns each secret, and how are signatures checked and failures redelivered? | | | |

## Done when

- [ ] `scripts/gh/` is on `main` with at least `open-prs-waiting-for-review.sh`; each script is executable, passes `sh -n`, starts with `set -eu` and prints a usage message for `--help`.
- [ ] No script, workflow or file contains a token, and every script reads its token from `GH_TOKEN` or the job token.
- [ ] One script has run for real on the team repository (`--help` first), and one workflow runs it with `permissions:` that list only read rights.
- [ ] Playbook section 12 says which kind of token each script uses (job token, App or fine-grained token) and who reviews installed Apps and tokens.
- [ ] Every answer in playbook section 12 is marked decided, guess (?) or open, and every open item has a name next to it.
