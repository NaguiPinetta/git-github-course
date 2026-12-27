# Key points · 11.2 Triggers and scheduled workflows

## What this lesson covers
at: the `on:` key and the events that start a workflow
The **`on:`** key lists the events that start a workflow: `push`, `pull_request`, `workflow_dispatch`, `schedule`, `release`, `workflow_run`. Filters narrow them, and `pull_request_target` is a danger.

## The doorbell
at: A workflow is a set of instructions; the **trigger** is the doorbell.
The **trigger** is the doorbell. `on:` lists the **events** that ring it: something in the repository, a button or a timer. One workflow may have several.

## Three shapes of on
at: You may write `on:` in three shapes.
`on: push` (one event), `on: [push, pull_request]` (a list), or a **mapping** of events with options such as `branches`.

## Push and pull request
at: runs when commits arrive on a branch or a tag.
`push` runs when commits arrive. `pull_request` runs when opened, updated (**synchronize**) or reopened, on the result of merging into the target. `workflow_dispatch` adds a button and typed **inputs**.

## Timers and chains
at: runs on a timer, written as **cron**.
`schedule` uses **cron**. `release` runs when a release is published. `workflow_run` starts a workflow after another one finishes.

## Filters
at: **Filters** narrow an event.
`branches`, `tags` and `paths` narrow an event, and **both** `branches` and `paths` must match. For `pull_request`, `branches` is the branch it **targets**. `*` stays in one folder, `**` crosses folders.

## Avoid double runs
at: Without `branches: [main]` on `push`
A push on every branch plus a pull request runs the workflow **twice**. Most teams run `push` on `main` and `pull_request` for the rest.

## Cron
at: A schedule is five fields: minute, hour, day of month, month, day of week.
Five fields: minute, hour, day of month, month, day of week. `17 6 * * 1-5` is 06:17, Monday to Friday.

## Schedule rules
at: Times are **UTC**, not your local time
Cron time is **UTC**. The shortest interval is five minutes and runs are **delayed** when GitHub is busy, so avoid `:00`. A schedule and the Run workflow button need the **default branch**. Public repositories may switch schedules off when inactive.

## pull_request_target
at: It looks like `pull_request`, but it runs the workflow
`pull_request_target` runs the **target** branch's workflow with secrets and a writable token. If it also runs a fork's code, a stranger's code gets your secrets. Do not combine them.

## Why it matters
at: **The right trigger saves time and money.**
Triggers and filters save minutes. A **skipped** path-filtered workflow can leave a required check waiting. Schedules run late and only from the default branch.

## In your repo
at: Read-only:
Read each workflow's `on:` block. Look for double runs, `pull_request_target`, `workflow_run` and schedules nobody reads.
