# Key points · 11.7 Workflow status and Marketplace actions

## What this lesson covers
at: showing a workflow's status with a badge
A **badge**, **required checks**, reading logs and re-running, **concurrency**, choosing third-party actions safely, and **Dependabot** for actions.

## The traffic light
at: A traffic light on a building site
A workflow's **status** is a traffic light. Make it visible, make it binding, and be careful whose code it runs.

## The badge
at: **A status badge** is a small picture
A **badge** is a small green or red picture in the README, with an address built from owner, repository and workflow file. `?branch=main` limits it to `main`.

## Required checks
at: **A required check** makes the light binding.
Each job reports a **check** named after the job. In Settings, Rules or Branches, require chosen checks before a merge (see Lesson 8.1).

## Check name traps
at: - You choose a check **by name**
Pick a check by name after it has run once. Renaming a job breaks the rule. A **skipped** workflow reports nothing, so a required check from it blocks forever. A matrix makes one check per combination.

## Logs and re-runs
at: **Reading a failed run.** Open the pull request's checks
Open Details, find the red step, read the log. **Re-run failed jobs** or all jobs, with debug logging if needed. A job that passes on re-run is **flaky**: fix it.

## Concurrency and timeouts
at: **Concurrency** stops runs from piling up.
Jobs in one **concurrency group** run one at a time; `cancel-in-progress: true` cancels the older run. Good for tests, wrong for deploys. Set `timeout-minutes` on every job.

## Marketplace risks
at: **Marketplace actions.** The GitHub Marketplace lists thousands
A Marketplace action is **someone else's code on your runner**. **Verified creator** means identity, not safety. **Stars are not security.** Read the source, prefer `actions/` and trusted vendors.

## Pin to a SHA
at: - A **tag** such as `@v2` is a label that its author can move
A tag can be moved to bad code; a **full commit SHA** is one exact version forever. Pin third-party actions to a SHA with the version in a comment.

## Actions and Dependabot
at: The SHA above is a made-up example.
GitHub's own `actions/*` are pinned to a major version here. Add `.github/dependabot.yml` with `package-ecosystem: github-actions` so **Dependabot** opens pull requests for newer versions.

## Why it matters
at: **A required check turns "please run the tests" into a rule.**
A required check is a rule, a skipped required workflow blocks quietly, pinning makes an update a decision, and concurrency and timeouts save minutes.

## In your repo
at: Read-only:
List every `uses:` line and how it is pinned, check for `dependabot.yml`, and compare the required check names on `main` with your jobs.
