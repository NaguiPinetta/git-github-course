# Lesson 11.7 · Workflow status and Marketplace actions

**Covers:** showing a workflow's status with a badge; making a check required before merging; reading logs and re-running jobs; cancelling old runs with `concurrency`; choosing third-party actions safely (verified creators, reading the source, pinning to a commit SHA) and keeping them current with Dependabot. **Does not cover:** who may push to `main` and the full branch protection settings (Lesson [8.1](../m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)), reviewing pull requests (Lesson [7.4](../m07-team-practices/7-4-code-reviews.md)), the wider Marketplace (Lesson [14.6](../m14-more-github-features/14-6-marketplace-sponsors-and-education.md)) or the repository security features (Lesson [14.1](../m14-more-github-features/14-1-security-features.md)).

## 1 · The idea

A traffic light on a building site tells you at a glance: go or stop. A workflow's **status** is that light. This lesson is about making the light visible, making it binding, and being careful whose code you let it run.

**A status badge** is a small picture, green or red, that you put in the README so everyone sees the state of `main`. Its address follows a fixed pattern. In Markdown it is an image inside a link:

```markdown
[![CI](https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg)](https://github.com/OWNER/REPO/actions/workflows/ci.yml)
```

Add `?branch=main` after `badge.svg` to show only `main`.

**A required check** makes the light binding. Each job reports a **check** on a commit or pull request, named after the job (its `name:`, or its id). In the repository's Settings, under Rules (rulesets) or Branches (branch protection), you can require chosen checks to pass before a merge (Lesson [8.1](../m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)). Three things to know:

- You choose a check **by name**, and it appears in the list only after it has run in the repository. Rename a job and the rule no longer matches; the pull request waits for a check that will never come.
- A workflow that GitHub **skips** (for example because of a `paths` filter, Lesson [11.2](11-2-triggers-and-scheduled-workflows.md)) reports nothing, so a required check from it stays "expected" forever and blocks the merge. Do not put path filters on a workflow whose check is required.
- In a matrix, every combination is its own check (Lesson [11.3](11-3-runners.md)).

**Reading a failed run.** Open the pull request's checks and press Details, or go to the Actions tab, pick the run, then the failed job. Failed steps have a red mark and open on their own; the log has a search box. Under "Re-run jobs" you can pick **Re-run failed jobs** or **Re-run all jobs**, and tick **Enable debug logging** for more detail. A job that passes on the second try without a change is a **flaky** test: note it and fix it, because re-running hides it.

**Concurrency** stops runs from piling up. Jobs in the same **group** run one at a time, and with `cancel-in-progress: true` a newer run cancels the older one. For tests that is what you want: only the latest push matters. Do not use it on a deploy, where cancelling half way is worse than waiting. Also set `timeout-minutes` on every job: the default limit is very long, and a stuck job could use up your minutes for hours.

```yaml
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true
jobs:
  test:
    timeout-minutes: 10
```

**Marketplace actions.** The GitHub Marketplace lists thousands of actions that other people wrote. Using one means running **their code on your runner**, often next to your token and secrets. Choose with care.

- **Verified creator** means GitHub confirmed the publisher's identity. It does not mean the code is safe.
- **Stars and downloads are not security.** Popular actions have been hijacked. Look at who maintains it, when it last changed, and read the source: most actions are short.
- Prefer actions from `actions/` and from vendors you already trust, and do without an action when a two-line `run:` step does the job.
- A **tag** such as `@v2` is a label that its author can move at any time, to new code or to bad code. A **full commit SHA** (40 characters) points at exactly one version forever. In 2025 a widely used third-party action was compromised and its tags were moved to malicious code; projects pinned to a SHA were not hit. So pin third-party actions to a SHA, with a comment for humans:

```yaml
- uses: example-org/some-action@0123456789abcdef0123456789abcdef01234567 # v2.1.0
```

The SHA above is a made-up example. For GitHub's own `actions/*` this course pins to a major version (`@v5`), a smaller risk that many teams accept. In the organization's Actions settings an owner can also limit which actions may run at all.

**Dependabot keeps them current.** Pinned versions go stale. A small file asks Dependabot to open a pull request when a newer version exists, and it updates both the SHA and the comment (Lesson [14.1](../m14-more-github-features/14-1-security-features.md)):

```yaml
version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
```

## 2 · Why it matters

- **A required check turns "please run the tests" into a rule.** Nobody has to remember.
- **A skipped required workflow blocks work quietly.** Knowing that saves a long hunt.
- **Third-party actions are code you did not review.** Pinning makes an update a decision, not a surprise.
- **Concurrency and timeouts save minutes** and the wait for a queue.

## 3 · Try it

Twenty minutes, in `~/git-practice/ci-lab`. This is the workflow you will copy to work.

1. Write the CI workflow and the Dependabot file:

```bash
cd ~/git-practice/ci-lab
cat > .github/workflows/ci.yml <<'EOF'
name: CI
on:
  pull_request:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm test
EOF
cat > .github/dependabot.yml <<'EOF'
version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
EOF
```

2. Add the badge to the README (replace `<your-username>` with yours, and `practice-sandbox` if your repository has another name):

```bash
printf '\n[![CI](https://github.com/<your-username>/practice-sandbox/actions/workflows/ci.yml/badge.svg)](https://github.com/<your-username>/practice-sandbox/actions/workflows/ci.yml)\n' >> README.md
```

3. Commit all three:

```bash
git add .github/workflows/ci.yml .github/dependabot.yml README.md
git commit -m "Add CI, a status badge and Dependabot"
```

4. Optional, on GitHub: `git push sandbox main:ci-lab`. In the sandbox, open the README on the `ci-lab` branch: the badge shows the state of "CI". In Settings, then Rules (or Branches), look at how a required status check is chosen: the job name `test` is in the list once it has run. If the page is not available for a private sandbox on your plan (as of December 2026), only read it.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 11.7`. It reads the committed `.github/workflows/ci.yml`, `.github/dependabot.yml` and `README.md` and looks for `concurrency` with `cancel-in-progress`, top-level `permissions`, a `timeout-minutes` on every job, no third-party action on a tag, the badge in the README, and Dependabot for `github-actions`. The Check it cards in the reading part test the workflow and the Dependabot file in the browser.

**What you should see:** (1) No output. (2) No output. (3) A line like `[main a1b2c3d] Add CI, a status badge and Dependabot` and `3 files changed`. (4) A green badge reading "CI", and a check called `test` in the run.

## 4 · In your repo

Read-only:

```bash
grep -rn "uses:" .github/workflows
cat .github/dependabot.yml
```

- List every `uses:` line. Which are third-party (not `actions/` and not `./`)? Is each pinned to a 40-character SHA, a tag or a branch?
- Does `.github/dependabot.yml` exist with `github-actions`? If not, who will notice an outdated or compromised action?
- In Settings, Rules (or Branches): which checks are required on `main`? Do their names match your jobs today?

Questions to bring to the team:

- Which Marketplace actions are we allowed to use, and who approves a new one?
- Is the CI check required on `main`, and what is its exact name?

## 5 · Check yourself

1. What does a required status check do? **It blocks the merge until the named check has passed.**
2. Why can a path-filtered workflow block a pull request? **When skipped it reports nothing, so a required check from it stays "expected" forever.**
3. What does `cancel-in-progress: true` do? **A newer run in the same concurrency group cancels the older one.**
4. Why is a tag riskier than a commit SHA? **The author can move a tag to different code; a SHA points to exactly one version.**
5. Do stars or a verified badge prove an action is safe? **No: they show popularity or identity, not that the code is safe; read the source and pin it.**

## 6 · Playbook note

In section 11 of your team Git playbook, write one line: which check is required on `main` (its exact name), and how do we approve and pin third-party actions? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs, "Adding a workflow status badge", "Troubleshooting required status checks", "Re-running workflows and jobs" and "Control the concurrency of workflows and jobs".
- GitHub Docs, "Security hardening for GitHub Actions" (the sections on third-party actions and pinning) and "Keeping your actions up to date with Dependabot".

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A traffic light on a building site tells you at a glance: go or stop. A workflow's status is that light. This lesson makes the light visible, makes it binding, and is careful about whose code the light runs.

First, a badge. A small green or red picture in your README, so everyone can see the state of main. Its address follows a fixed pattern, with your owner, your repository, and the workflow file name.

Second, a required check. Every job reports a check named after the job. In Settings, under Rules or Branches, you can require chosen checks to pass before a merge. Two warnings. You pick a check by name, so if you rename the job, the rule waits for a check that never comes. And if a workflow is skipped because of a path filter, its required check never reports, and the pull request waits forever.

[ pause ]

When a run fails, open the pull request check, press Details, find the red step, and read. You can re-run failed jobs, or all jobs, with debug logging on. If it passes on the second try, you have a flaky test. Fix it. Re-running only hides it.

Concurrency cancels old runs. Same group, newer run wins. Great for tests, wrong for deploys. And set a timeout on every job.

[ pause ]

Now the Marketplace. An action is someone else's code, running on your runner, near your token. A verified badge means GitHub knows who published it. Not that it's safe. Stars are not security either. Read the source. Most actions are short.

A tag like v2 is a label the author can move. A full commit SHA points to one exact version forever. So pin third-party actions to a SHA, and add the version as a comment. And let Dependabot open pull requests to update them, with a small file that lists the github actions ecosystem.

[ pause ]

A last word on trust. Every action you add is a decision about whom you trust with your repository. Ask three questions. Do I need it at all? Do I know who maintains it? Is it pinned, and will I hear when it changes? If the answer to any is no, write the two lines of shell yourself. They are yours, and you can read them.

Try it now. Write the CI workflow, add Dependabot and a badge, commit, and run the check. This is the file you'll bring to work.

</details>
