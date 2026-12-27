# Lesson 11.5 · Secrets and environment variables

**Covers:** environment variables at workflow, job and step level; repository, environment and organization variables and secrets; the automatic `GITHUB_TOKEN` and least-privilege `permissions:`; environments with protection rules; why secrets are not given to pull requests from forks; log masking; OIDC in general. **Does not cover:** the `${{ }}` syntax in depth (Lesson [11.4](11-4-contexts-and-expressions.md)), organization settings and roles (Module [8](../m08-teams-organizations-and-projects/8-2-organizations.md)), pull requests from forks (Lesson [6.5](../m06-collaborating-on-github/6-5-pull-requests-from-a-fork-and-collaborators.md)) or the repository security features (Lesson [14.1](../m14-more-github-features/14-1-security-features.md)).

## 1 · The idea

Think of a hotel. The room number on a door is public: anyone may read it. The key card is private: it opens one thing, expires, and you do not leave it on the lobby table. A workflow handles two kinds of values in the same way.

**Environment variables** are the room numbers: ordinary settings such as `NODE_ENV=production`. You set them with `env:` at three levels. The closest one wins.

```yaml
env:                       # the whole workflow
  APP_MODE: test
jobs:
  build:
    env:                   # every step of this job
      REGION: eu
    steps:
      - env:               # this step only
          GREETING: hello
        run: echo "$GREETING $REGION $APP_MODE"
```

**Variables and secrets** are stored on GitHub, in the repository's Settings, under "Secrets and variables", then Actions. A **variable** is a visible setting, read as `${{ vars.NAME }}`. A **secret** is a value nobody may read back, such as a token or password, read as `${{ secrets.NAME }}`. You can only replace a secret, never view it. They exist at three levels:

- **Repository**: for one repository.
- **Environment**: only for jobs that name that environment.
- **Organization**: shared by many repositories, with a rule saying which ones may use it (Module [8](../m08-teams-organizations-and-projects/8-2-organizations.md)).

Pass a secret to a step through `env:`, not into the script text (Lesson [11.4](11-4-contexts-and-expressions.md)). **Masking:** GitHub replaces an exact secret value in the logs with `***`. That is only a safety net. A value that was changed (encoded, cut in pieces) is not recognised, so never print secrets, never put them in a file you upload, and never in a URL.

**Secrets and forks.** A workflow started by a `pull_request` from a **fork** gets **no secrets** (and a read-only token). That is on purpose: otherwise anyone could open a pull request that prints your secrets. Dependabot pull requests also use their own, separate set of secrets.

**`GITHUB_TOKEN`.** Every job gets a temporary token, available as `${{ secrets.GITHUB_TOKEN }}`, that GitHub creates for the job and deletes when it ends. It is limited to the repository. What it may do is set by **`permissions:`**. The starting level depends on a repository or organization setting (Settings, Actions, General, "Workflow permissions"); the safe choice is read-only. Then name the exact rights:

```yaml
permissions:
  contents: read           # everything not listed becomes "none"
jobs:
  comment:
    permissions:
      pull-requests: write # only this job may write to pull requests
```

Once you write `permissions:`, every right you do not list drops to none. Put `contents: read` at the top of the workflow and give extra rights to the one job that needs them. That is **least privilege**.

**Environments.** An **environment** is a named target such as `staging` or `production`, created in Settings, then Environments. It can hold its own secrets and **protection rules**: required reviewers who must approve before the job starts, a wait time, and a limit on which branches may deploy. A job opts in with `environment: production`, and its secrets are released only after the rules pass. As of December 2026, which protection rules are available for private repositories depends on the plan.

**OIDC** is the better answer to "how does my workflow log in to a cloud?". With `permissions: id-token: write`, a job can ask GitHub for a short-lived proof of who it is, and the cloud provider trusts it for exactly that repository and branch. No long-lived cloud key has to be stored. The docs call it "OpenID Connect" in "Security hardening".

**If a secret leaks,** it is burned: deleting the log is not enough. Revoke or rotate it at its source.

## 2 · Why it matters

- **A secret in the code is a secret lost.** Anyone who can read the repository or its history has it; a secret stored in Settings can be replaced and rotated in minutes.
- **Least privilege limits the damage.** A compromised step with a read-only token cannot push code or open releases.
- **Environments put a person in front of production.** A required reviewer turns a deploy into a decision.
- **Fork rules protect you from strangers,** and explain why a fork's pull request cannot test code that needs a secret.

## 3 · Try it

Twenty minutes, in `~/git-practice/ci-lab`. Everything on GitHub uses a fake value in your sandbox.

1. Write a workflow that uses a secret without printing it:

```bash
cd ~/git-practice/ci-lab
cat > .github/workflows/secrets.yml <<'EOF'
name: Secrets
on:
  workflow_dispatch:

permissions:
  contents: read

env:
  APP_MODE: ${{ vars.APP_MODE }}

jobs:
  check-secret:
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - uses: actions/checkout@v5
      - name: Use the secret without printing it
        env:
          API_KEY: ${{ secrets.API_KEY }}
        run: |
          if [ -z "$API_KEY" ]; then
            echo "API_KEY is not set"
          else
            echo "API_KEY is set"
          fi
EOF
```

2. Commit it:

```bash
git add .github/workflows/secrets.yml
git commit -m "Add a workflow that uses a secret"
```

3. Optional, on GitHub: push with `git push sandbox main:ci-lab`. In the sandbox, open Settings, then Secrets and variables, then Actions, and add a repository secret named `API_KEY` with a made-up value such as `fake-value-for-practice` (never a real key). Run the "Secrets" workflow from the Actions tab. Then change the secret and run again, and look at the log.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 11.5`. It reads the committed `.github/workflows/secrets.yml` and looks for `permissions` that are not `write-all`, a secret passed through `env:`, no `secrets.` text inside a `run:` script, no step that prints a secret variable, a job with an `environment`, and a workflow-level `env`. The Check it card in the reading part tests permissions and `env` in the browser.

**What you should see:** (1) No output. (2) A line like `[main a1b2c3d] Add a workflow that uses a secret`. (3) The first run prints "API_KEY is not set" (and GitHub makes the `staging` environment on first use); after you add the secret, a run prints "API_KEY is set". The value `fake-value-for-practice` never appears in the log.

## 4 · In your repo

Read-only; do not open the secrets themselves.

```bash
grep -rn "permissions" .github/workflows
grep -rn "secrets\." .github/workflows
```

- Does every workflow say `permissions:`? If not, it gets the repository's default token rights. Ask a repository admin what the default is (Settings, Actions, General).
- Where do the names of secrets appear? Only in `env:` or `with:`, or also inside `run:` scripts?
- Which secrets exist (names only, in Settings), and who created each? Any that nobody can explain?

Questions to bring to the team:

- Which deploy targets should be environments with a required reviewer?
- Who owns rotating each secret, and how often?

## 5 · Check yourself

1. At which three levels can `env:` be set? **Workflow, job and step; the closest one wins.**
2. What is the difference between a variable and a secret? **A variable is visible and read as `vars.NAME`; a secret is write-only and read as `secrets.NAME`.**
3. What happens to `permissions` you do not list once you write `permissions:`? **They become none.**
4. Why does a pull request from a fork not get your secrets? **So a stranger cannot open a pull request that prints them.**
5. A secret appeared in a log. What now? **Treat it as burned: revoke or rotate it at its source.**

## 6 · Playbook note

In section 11 of your team Git playbook, write one line: what is our default token permission, which jobs get more than read access, and which targets need an environment with a reviewer? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs, "Using secrets in GitHub Actions", "Store information in variables", "Automatic token authentication" and "Managing environments for deployment".
- GitHub Docs, "Security hardening for GitHub Actions" and "About security hardening with OpenID Connect".

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a hotel. The room number on the door is public. The key card is private: it opens one thing, it expires, and you don't leave it on the lobby table. A workflow handles two kinds of values the same way.

Environment variables are the room numbers. Ordinary settings. You set them with env, at three levels: the whole workflow, one job, or one step. The closest one wins.

Variables and secrets live on GitHub, under Settings, Secrets and variables, Actions. A variable is visible. A secret is write only: you can replace it, never read it back. They exist for a repository, for an environment, or for a whole organization.

[ pause ]

A secret goes to a step through env. Not into the script text. GitHub hides the exact value in logs, as three stars, but that's only a safety net. If the value is changed, say encoded, it isn't recognised. So never print a secret.

Pull requests from forks get no secrets at all. That's on purpose.

Every job also gets a temporary token, github token. What it may do is set by permissions. Write permissions at the top of the file, and everything you don't list drops to none. Start with contents read, and give extra rights to the one job that needs them. That's least privilege.

[ pause ]

An environment is a named target, like staging or production. It can hold its own secrets and protection rules: a required reviewer, a wait time, a limit on which branches may deploy. A job opts in with the word environment.

For cloud logins, there's a better way than storing a key: OpenID Connect. With id token write permission, a job asks GitHub for a short-lived proof of identity, and your cloud trusts it for that one repository. No long-lived key to leak.

And if a secret ever leaks, it's burned. Deleting the log isn't enough. Rotate it.

[ pause ]

Some habits to keep. Name secrets in capital letters with underscores. Give each secret one job, so you can rotate it without breaking everything. Keep the list short, and delete the ones nobody uses. Ask who can read the repository, because a secret is only as safe as the workflows that use it. And when you review a workflow change, read the permissions line first.

Try it now. Write a workflow that uses a secret without printing it, commit, and run the check.

</details>
