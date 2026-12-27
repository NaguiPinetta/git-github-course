# Lesson 11.2 · Triggers and scheduled workflows

**Covers:** the `on:` key and the events that start a workflow (`push`, `pull_request`, `workflow_dispatch` with inputs, `schedule` with cron, `release`, `workflow_run`); filtering by branch and by path; why scheduled runs are late and why they start from the default branch; why `pull_request_target` is dangerous. **Does not cover:** the shape of a workflow file (Lesson [11.1](11-1-workflows-and-yaml-syntax.md)), the machines that run it (Lesson [11.3](11-3-runners.md)), using event data in expressions (Lesson [11.4](11-4-contexts-and-expressions.md)) or secrets for fork pull requests (Lesson [11.5](11-5-secrets-and-environment-variables.md)).

## 1 · The idea

A workflow is a set of instructions; the **trigger** is the doorbell. In a workflow file the key `on:` lists the events that ring it. An **event** is something that happens in the repository (a push, a new pull request) or something you ask for (a button, a timer). The same workflow can have several doorbells.

You may write `on:` in three shapes. They get more precise as you go down:

```yaml
on: push                     # one event
on: [push, pull_request]     # a list of events
on:                          # a mapping: events with options
  push:
    branches: [main]
```

**The events you will use most:**

- **`push`** runs when commits arrive on a branch or a tag.
- **`pull_request`** runs when a pull request is opened, gets new commits (**synchronize**) or is reopened. These three are the default; other **activity types** such as `labeled` or `ready_for_review` must be asked for with `types:`. The run tests the result of merging the pull request into its target branch.
- **`workflow_dispatch`** adds a "Run workflow" button, and a command-line way to start it by hand. It can ask for **inputs**: a typed value (`string`, `boolean`, `choice`, `number`) that the run can read.
- **`schedule`** runs on a timer, written as **cron**.
- **`release`** runs when a release is created or published (Lesson [10.2](../m10-tags-releases-and-hooks/10-2-github-releases.md)).
- **`workflow_run`** runs after another workflow finishes. Use it when a second workflow should only start once the first has passed.

**Filters** narrow an event. `branches` and `branches-ignore` match branch names, `tags` matches tags, and `paths` and `paths-ignore` match the files changed. `*` stays inside one folder level and `**` crosses folders. If you give both `branches` and `paths`, **both must match**. For a `pull_request`, `branches` means the branch the pull request **targets**.

```yaml
on:
  push:
    branches: [main]
  pull_request:
    paths:
      - "src/**"
      - "test/**"
```

Without `branches: [main]` on `push`, a pull request from a branch in your own repository starts the workflow twice: once for the push and once for the pull request. Teams usually run `push` on `main` only and `pull_request` for everything else.

**Cron.** A schedule is five fields: minute, hour, day of month, month, day of week. Example: `17 6 * * 1-5` means 06:17, Monday to Friday.

- Times are **UTC**, not your local time, and daylight saving does not apply.
- The shortest interval is every five minutes, and GitHub delays runs when it is busy, most of all at the start of an hour. Avoid `:00` and pick an odd minute such as `:17`.
- A schedule runs only from the **default branch**, and `workflow_dispatch` shows its button only for a file on the default branch.
- In public repositories, GitHub switches scheduled workflows off after a period with no activity. As of December 2026 the exact rule is in the docs ("Events that trigger workflows").

**Danger: `pull_request_target`.** It looks like `pull_request`, but it runs the workflow from the **target** branch with access to secrets and a token that can write. That is meant for tasks like labelling a pull request from a fork. If the same workflow checks out the fork's code and runs it, a stranger's code runs with your secrets. Do not combine them. Use `pull_request`, which gives fork runs no secrets, unless you fully understand the risk.

## 2 · Why it matters

- **The right trigger saves time and money.** A path filter stops a docs change from running a ten-minute build.
- **A filter can hide a required check.** If a path-filtered workflow is skipped, a check that is required to merge never reports (Lesson [11.7](11-7-workflow-status-and-marketplace-actions.md)).
- **Schedules run late and from one branch.** "Every night at 02:00" is a wish, not a promise, and testing a schedule on a side branch will not work.
- **`pull_request_target` is a well-known way to lose secrets.** Knowing the name protects you.

## 3 · Try it

Twenty minutes, in `~/git-practice/ci-lab` from Lesson 11.1.

1. Write a workflow with four triggers:

```bash
cd ~/git-practice/ci-lab
cat > .github/workflows/triggers.yml <<'EOF'
name: Triggers
on:
  push:
    branches: [main]
  pull_request:
    paths:
      - "src/**"
      - "test/**"
  workflow_dispatch:
    inputs:
      reason:
        description: Why are you running this by hand?
        required: false
        default: testing
  schedule:
    - cron: "17 6 * * 1-5"

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - name: Show what started this run
        run: echo "Started by ${{ github.event_name }}"
      - run: npm test
EOF
```

2. Read the cron line aloud: at what time, on which days, in which time zone? Write the answer in your own words, then commit:

```bash
git add .github/workflows/triggers.yml
git commit -m "Add a workflow with four triggers"
```

3. Optional, on GitHub: push (`git push sandbox main:ci-lab`) and open the Actions tab. "Triggers" appears in the left list. On the default branch, press **Run workflow**, fill in the reason and run it. The line "Started by workflow_dispatch" shows in the log.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 11.2`. It reads the committed `.github/workflows/triggers.yml` and looks for a branch filter on `push`, a path filter on `pull_request`, a `workflow_dispatch` with an input, a valid `schedule` that is not more often than every five minutes, and no `pull_request_target`. The Check it card in the reading part tests a workflow in the browser.

**What you should see:** (1) No output. (2) "06:17 UTC, Monday to Friday"; then a line like `[main a1b2c3d] Add a workflow with four triggers`; your short code differs. (3) A run with a green tick that shows it was started by hand (`workflow_dispatch`). The `schedule` entry does not run yet; at the next 06:17 UTC GitHub starts it when it can, perhaps minutes late.

## 4 · In your repo

Read-only:

```bash
grep -rn -A6 "^on:" .github/workflows
grep -rln "pull_request_target" .github/workflows
```

- For each workflow: which events start it? Does a `push` on every branch plus a `pull_request` run it twice for the same change?
- Does any workflow use `pull_request_target`, or `workflow_run`? If yes, who checked what code it runs?
- Is any `schedule` in the repository, and does anyone read its results?

Questions to bring to the team:

- Which branches must CI run on, and which paths should skip it?
- Do we need any scheduled workflow (for example a weekly dependency check), and who owns it?

## 5 · Check yourself

1. Which three pull request activities start a workflow by default? **Opened, synchronize (new commits pushed) and reopened.**
2. In what time zone is a cron schedule written? **UTC.**
3. Why does a schedule not run from a feature branch? **Scheduled workflows run only from the default branch (and so does the Run workflow button).**
4. If a workflow has `branches: [main]` and `paths: ["src/**"]` under `push`, when does it run? **Only when a push to `main` changes a file under `src/`: both filters must match.**
5. Why is `pull_request_target` risky? **It runs with secrets and a writable token; if it also runs code from a fork, a stranger's code gets them.**

## 6 · Playbook note

In section 11 of your team Git playbook, write one line: on which events does CI run (pull requests, pushes to `main`, a schedule), and are any path filters used? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs, "Events that trigger workflows" and "Workflow syntax for GitHub Actions" (the `on` key, filter patterns and `schedule`).
- GitHub Security Lab, articles on "pwn requests" and the safe use of `pull_request_target`.
- The `crontab` manual page, for the five-field format.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A workflow is a set of instructions. The trigger is the doorbell. In the file, the key "on" lists the events that ring it. An event is something that happens in the repository, or something you ask for: a push, a new pull request, a button, a timer.

The events you will use most. Push runs when commits arrive. Pull request runs when a pull request is opened, gets new commits, or is reopened. Workflow dispatch adds a "Run workflow" button, and it can ask for inputs. Schedule runs on a timer. Release runs when a release is published. And workflow run starts one workflow after another one finishes.

[ pause ]

Filters narrow an event. Branches match branch names. Paths match the files that changed. If you set both, both must match. And a tip: if you run on every push and on every pull request, a branch in your own repo triggers the workflow twice. Most teams run push on main only.

Now schedules. Cron has five fields: minute, hour, day of month, month, day of week. Remember three things. The time is UTC, not your time. GitHub starts the run when it has room, so it can be minutes late, especially at the top of the hour, so pick an odd minute. And a schedule only runs from the default branch. So does the Run workflow button.

[ pause ]

One danger to remember by name: pull request target. It looks like pull request, but it runs with your secrets and a token that can write. If it also checks out and runs code from a fork, a stranger's code runs with your secrets. Don't combine them.

Also, a quiet trap: if a workflow is skipped because of a path filter, a check that is required to merge never reports, and the pull request waits forever. We'll come back to that.

[ pause ]

A few more ways to start a workflow. Release runs when you publish a release, which is handy for building and attaching files. Workflow run chains one workflow after another, so a deploy can wait for the tests. And the manual button is a safe way to try a workflow without pushing anything. Pick the smallest set of triggers that does the job. Every extra trigger is another way for the workflow to run when you did not expect it.

Try it now. Write one workflow with four triggers, read your cron line aloud, commit, and run the check.

</details>
