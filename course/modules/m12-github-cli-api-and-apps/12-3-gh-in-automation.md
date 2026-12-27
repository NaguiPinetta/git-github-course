# Lesson 12.3 · gh in automation

**Covers:** using `gh` in scripts and in GitHub Actions: `GH_TOKEN` and `permissions:`, `--json` with `--jq` and `--template`, exit codes, `--limit` and `gh api --paginate`, a safe shape for a shell script, aliases and extensions in short, and a script that lists the pull requests waiting for review. **Does not cover:** signing in on your own computer (Lesson [12.1](12-1-installing-and-signing-in-to-the-github-cli.md)), the everyday commands (Lesson [12.2](12-2-repositories-issues-and-pull-requests-from-gh.md)), how the token and `permissions:` work in a workflow in general (Lesson [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md)), the API itself (Lesson [12.4](12-4-the-github-api-rest-and-graphql.md)), or choosing a better identity than a person's token (Lesson [12.5](12-5-github-apps-and-oauth-apps.md)).

## 1 · The idea

Think of a kitchen rota stuck on the fridge. If it is only in someone's head, it works while that person is in. Written on the fridge, anyone can follow it, and it runs the same way every day. A script is the rota for a task you repeat; `gh` is the tool in it that talks to GitHub.

**Three things make a `gh` command safe in a script.**

- **A token that is not yours.** The script gets its token from the environment variable `GH_TOKEN`, never from a file in the repository and never from your personal login. Inside GitHub Actions, the job's own temporary token is already there as `${{ github.token }}` (Lesson [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md)). `gh` is installed on GitHub's hosted runners.
- **Output a program can read.** `--json fields` prints JSON, `--jq` or `--template` shapes it, and the result has no colours or tables to trip over. Prefer `--jq` for a list of lines and for a number to compare.
- **Exit codes.** `gh` ends with 0 when it worked and 1 when it failed. Some cases have their own number: 2 when the command was cancelled and 4 when it needs authentication (`gh help exit-codes` lists them). A script that uses `set -eu` stops at the first failed command, which is almost always what you want.

**The token in Actions.** Give the workflow the smallest `permissions:` that does the job, and put the token in the step's `env:`:

```yaml
permissions:
  contents: read
  pull-requests: read
...
        env:
          GH_TOKEN: ${{ github.token }}
          GH_REPO: ${{ github.repository }}
```

`GH_REPO` tells `gh` which repository to use, because a job may not run inside a clone. One more rule to know: events caused by `GITHUB_TOKEN` do not start new workflow runs (with two exceptions, `workflow_dispatch` and `repository_dispatch`), so a script that opens a pull request with the job token will not trigger the pull request's own CI. That is deliberate, to stop loops.

**More than one page.** `gh pr list` and `gh issue list` return 30 items unless you pass `--limit`. For anything that has no list command, `gh api` calls the API directly (Lesson [12.4](12-4-the-github-api-rest-and-graphql.md)); `gh api --paginate` follows the pages for you, and `--slurp` wraps the pages in one JSON list.

**A good shape for a team script.**

- A first line `#!/bin/sh` and, on the next lines, `set -eu`.
- A **usage** message, shown for `-h`, `--help` and any option the script does not know (exit 2 for a mistake in the call).
- Quotes around every variable, and no token written anywhere in the file.
- A way to run it **without** GitHub, so it can be tested: here `--file prs.json` reads a saved copy of `gh pr list --json ...`.
- Changes only when asked: a script that edits GitHub should print what it would do unless you add something like `--apply`.

**Aliases and extensions.** `gh alias set mine 'pr list --author @me'` saves a short name for a command on your own computer; it is not shared with the team, so a script should use the full command. An **extension** is a program named `gh-something` that you add with `gh extension install OWNER/gh-something`. It runs with your rights, so treat it like any program you install: read where it comes from. Extensions are fine for your own use; scripts the team depends on should avoid them.

**Here is a workflow that runs the script every weekday morning,** writes the answer to the job's summary page and needs only read access:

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

Check the action's page for the current version of `actions/checkout`. A run on a schedule happens on the default branch, so the script must be there (Lesson [11.2](../m11-github-actions/11-2-triggers-and-scheduled-workflows.md)).

## 2 · Why it matters

- **A task written down gets done the same way every time.** The weekly list of pull requests nobody has reviewed is a script, not a person's memory.
- **Least privilege shrinks the damage.** A report that can only read pull requests cannot be turned into something that edits them.
- **A script you can run offline can be tested.** Changes to it are reviewed like code, and a mistake shows on a sample file first.
- **The token never lives in the repository.** It comes from the environment, so there is nothing to leak in a commit.

## 3 · Try it

Thirty minutes in `~/git-practice/gh-lab`. Everything is offline; step 6 is optional and uses your sandbox.

1. Read how `gh` reports success and failure:

```bash
cd ~/git-practice/gh-lab
gh help exit-codes
```

2. The script filters JSON, so it needs `jq` for its offline mode (`gh` has jq built in, but only for its own output). Check it, and install it if the command is not found (`brew install jq`, `winget install jqlang.jq`, or your Linux package manager):

```bash
jq --version
```

3. Write the script, make it executable and ask the shell to check its syntax without running it:

```bash
mkdir -p scripts/gh
cat > scripts/gh/open-prs-waiting-for-review.sh <<'EOF'
#!/bin/sh
set -eu

usage() { echo "Usage: open-prs-waiting-for-review.sh [--file prs.json]" >&2; }

file=""
while [ $# -gt 0 ]; do
  case "$1" in
    --file) file=$2; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    *) usage; exit 2 ;;
  esac
done

filter='map(select(.isDraft == false and (.reviewDecision == null or .reviewDecision == "" or .reviewDecision == "REVIEW_REQUIRED")))
  | sort_by(.createdAt) | .[]
  | ["#\(.number)", .title, .author.login, .createdAt[0:10]] | @tsv'

if [ -n "$file" ]; then
  jq -r "$filter" "$file"
else
  gh pr list --state open --limit 100 --json number,title,author,createdAt,isDraft,reviewDecision --jq "$filter"
fi
EOF
chmod +x scripts/gh/open-prs-waiting-for-review.sh
sh -n scripts/gh/open-prs-waiting-for-review.sh && echo "syntax ok"
```

4. Run it on the saved file, then ask for help, then give it a wrong option, and look at the exit status each time:

```bash
./scripts/gh/open-prs-waiting-for-review.sh --file sample/prs.json
echo "exit $?"
./scripts/gh/open-prs-waiting-for-review.sh --help
echo "exit $?"
./scripts/gh/open-prs-waiting-for-review.sh --bogus
echo "exit $?"
```

5. Write the workflow from the lesson text into `.github/workflows/waiting-for-review.yml` (use `mkdir -p .github/workflows` first), then commit the script and the workflow:

```bash
git add scripts .github
git commit -m "Add the waiting-for-review script and workflow"
```

6. Optional, online. In a clone of your sandbox with the script copied in, run it live and then in Actions: `./scripts/gh/open-prs-waiting-for-review.sh` (it reads your own login), then push the workflow and start it from the Actions tab.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 12.3`. It checks that the script is committed and executable, passes `sh -n`, starts with `set -eu`, prints the right three lines for the sample file, handles `--help` and a wrong option, and that the workflow is valid, uses the job token and asks for read permissions only. It runs your script with a stand-in `gh` that refuses to work, so nothing reaches GitHub. The Check it card after the workflow text tests a workflow you write yourself.

**What you should see:** (1) The list of codes: 0 for success, 1 for failure, 2 for a cancelled command and 4 when authentication is needed. (2) A version such as `jq-1.7.1`; yours may differ. (3) `syntax ok`. (4) Three tab-separated lines, oldest first: `#41`, `Add opening hours page`, `sam-example`, `2026-12-01`, then `#45 Add parking info lee-example 2026-12-05`, then `#46 Bump actions/checkout dependabot[bot] 2026-12-07`, and `exit 0`. Then the usage line and `exit 0`; then the usage line and `exit 2`. Pull request 42 is approved, 43 is a draft and 44 has changes requested, so they are left out. (5) A line such as `[main a1b2c3d] Add the waiting-for-review script and workflow`; your code differs.

## 4 · In your repo

Read-only commands:

```bash
grep -rn "gh \|GH_TOKEN\|GITHUB_TOKEN" .github/workflows scripts 2>/dev/null
ls scripts 2>/dev/null
```

- Which scripts or workflows already call `gh` or the API? Which token does each one use: the job token, a personal token or an App?
- Does every script that calls `gh` have `set -eu`, a usage message and a way to run without GitHub?
- Which regular chore (a list of stale pull requests, a weekly digest, labels) would be the first one worth scripting?

Questions to bring to the team:

- Where do team scripts live (for example `scripts/gh/`), and who reviews changes to them?
- Do we allow `gh` extensions in scripts, or only plain `gh` and `gh api`?

## 5 · Check yourself

1. Where does a script get its token? **From the `GH_TOKEN` environment variable; in Actions, `${{ github.token }}`. Never from a file in the repository.**
2. Which line makes a shell script stop at the first failed command? **`set -eu`: `-e` stops on an error, `-u` on a variable that was never set.**
3. Why does `gh pr list` need `--limit` in a script? **It returns 30 items by default, so a longer list would be cut silently.**
4. What does `--jq` do? **It filters and reshapes `gh`'s JSON output with a jq expression, without installing `jq`.**
5. Why give the workflow `pull-requests: read` and not write? **The report only reads; least privilege limits what a mistake or an attacker can do.**

## 6 · Playbook note

In section 12 of your team Git playbook, write one line: where do team scripts that call `gh` live, what is the rule for their token (the job token with minimal permissions, or an App), and who reviews changes to them? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- GitHub CLI manual (cli.github.com/manual): `gh pr list`, `gh api`, `gh help formatting`, `gh help environment` and `gh help exit-codes`.
- GitHub Docs: "Automatic token authentication" and "Using the GitHub CLI in workflows".
- POSIX shell: the `set` built-in (`-e` and `-u`).
- roadmap.sh, "Git and GitHub": the topic name "GitHub CLI" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a kitchen rota stuck on the fridge. If it is only in someone's head, it works while that person is in. Written down, anyone can follow it, and it runs the same way every day.

A script is the rota for a task you repeat. GH is the tool in the script that talks to GitHub.

Three things make a GH command safe in a script.

First, a token that isn't yours. The script reads GH underscore TOKEN from the environment. In GitHub Actions, the job already has a temporary token, github dot token. Nothing is written in the repository.

[ pause ]

Second, output a program can read. Dash dash json with field names, then dash dash jq to pick what you need. No colours, no tables.

Third, exit codes. GH ends with zero when it worked, one when it failed, two if cancelled, and four when it needs authentication. Add set dash e u at the top of your shell script, and it stops at the first failed command.

[ pause ]

In Actions, give the workflow the smallest permissions that work. For a report on pull requests, that's contents read and pull requests read. Put the token in the step's env, and set GH underscore REPO, because the job may not be inside a clone.

One trap: gh pr list returns thirty items unless you pass dash dash limit.

A good team script has a usage message, quotes around variables, and a way to run without GitHub so you can test it. In our example, dash dash file reads a saved copy of the JSON. And any script that changes something should print what it would do, unless you tell it to apply.

[ pause ]

Today's script lists the open pull requests that nobody has reviewed yet, oldest first. A workflow runs it every weekday morning and writes it to the job summary.

Try it on the saved sample first. Then write the workflow, and commit both.

</details>
