# Module 11 · GitHub Actions

This module is about automation that runs on GitHub when something happens in a repository. You write workflows in YAML, choose what starts them and where they run, pass values between jobs, keep secrets safe, speed builds up with caches, and decide which checks must pass before a merge. You build the workflows in the practice repository `ci-lab`; the GitHub-side steps are optional and use your own `practice-sandbox`.

| | Page | Time |
|---|---|---|
| 11.1 | [Workflows and YAML syntax](11-1-workflows-and-yaml-syntax.md) | 25 min |
| 11.2 | [Triggers and scheduled workflows](11-2-triggers-and-scheduled-workflows.md) | 25 min |
| 11.3 | [Runners](11-3-runners.md) | 20 min |
| 11.4 | [Contexts and expressions](11-4-contexts-and-expressions.md) | 25 min |
| 11.5 | [Secrets and environment variables](11-5-secrets-and-environment-variables.md) | 25 min |
| 11.6 | [Caching dependencies and artifacts](11-6-caching-dependencies-and-artifacts.md) | 20 min |
| 11.7 | [Workflow status and Marketplace actions](11-7-workflow-status-and-marketplace-actions.md) | 25 min |

**By the end of this module** you can read and write a workflow file without tripping on YAML, start it from the right events (with branch and path filters, by hand and on a schedule), run it on the right machines and in a matrix, use outputs and conditions, keep untrusted text out of scripts, give the automatic token the least permission it needs, keep secrets out of logs, cache dependencies and share files between jobs, show the status in the README, make the CI check required, cancel old runs, and choose and pin third-party actions safely. You will have a `ci-lab` repository with seven small workflows and a final `ci.yml` that is ready to copy to work.

**Adds to the work kit:** the [CI workflow](../../kit/ci-workflow.md).

## Milestone: use it at work

- **At work you can now:** have every pull request built and tested automatically on a clean machine, with the least permission, and block a merge when the tests fail.
- **Tool:** [CI workflow](../../kit/ci-workflow.md), copied into your repository as `.github/workflows/ci.yml` (from [files/.github/workflows/ci.yml](../../kit/files/.github/workflows/ci.yml)), with [files/.github/dependabot.yml](../../kit/files/.github/dependabot.yml) copied as `.github/dependabot.yml`.
- **Playbook section:** 11, which now holds the events that run CI, the test command, the runner and token choices, secrets and environments, caching, the exact required check name, and who approves third-party actions.
- **Done when:**
  - [ ] `.github/workflows/ci.yml` is on `main` and runs on pull requests and on pushes to `main`; its last run on `main` is green.
  - [ ] It sets `permissions: contents: read`, has `concurrency` and a `timeout-minutes` on every job, and every third-party action is pinned to a full commit SHA.
  - [ ] The CI check is required on `main` under the exact name written in the playbook, and a test pull request with a failing test cannot be merged.
  - [ ] `.github/dependabot.yml` lists `github-actions`, and a person is named to review its pull requests.
  - [ ] Every answer in playbook section 11 is marked decided, guess (?) or open, and every open item has a name next to it.

**Team session (optional, about an hour):** open the repository's Actions tab together. Pick the last failed run and read its log as a group: where did it fail, and could the person who pushed have seen it coming? Then read each workflow file for three things: the `permissions` it has, any `${{ github.event... }}` inside a `run:` line, and every third-party `uses:` line. Finish by opening a pull request with a deliberately failing test, to see the required check block the merge.
