# Key points · 11.3 Runners

## What this lesson covers
at: what a runner is; GitHub-hosted runner labels
A **runner** is the machine that runs a job. You choose it with `runs-on`, expand one job into many with a **matrix**, and treat **self-hosted** runners with care.

## A rented room
at: When you need a clean workshop for one job
A runner is a **rented room**: GitHub starts a computer for one job, runs the steps and throws it away. Nothing is left over from the last job.

## Two kinds
at: There are two kinds.
**GitHub-hosted** runners are machines GitHub runs for you, one fresh virtual machine per job. **Self-hosted** runners are machines you run yourself.

## Labels
at: **Labels.** `runs-on` takes a **label**
`runs-on` takes a **label**: `ubuntu-latest`, `windows-latest` or `macos-latest`.

## The latest label moves
at: `-latest` is a moving label
`-latest` **moves** to newer images over time, which can break a build you did not touch. A fixed label like `ubuntu-24.04` stays put until you change it. Billing and plan limits are in the docs.

## Matrix builds
at: **Matrix builds.** Suppose the code must work on Linux and Windows
A **matrix** lists values and GitHub makes **one job per combination**. Read the current value as `matrix.os` or `matrix.node`.

## Matrix options
at: Two systems and two versions make four jobs.
Two systems times two versions makes four jobs. `fail-fast: false` stops one failure cancelling the others. `include`, `exclude` and `max-parallel` fine-tune it. Job names carry the values.

## Self-hosted risks
at: A hosted runner is discarded after the job.
A self-hosted runner is **not wiped** after a job. On a public repository, a fork's pull request can run code on your machine inside your network.

## Using self-hosted safely
at: So: use self-hosted runners only for private repositories
Use them only on **private** repositories, in a separate network, **ephemeral** if possible, and grouped with **runner groups**. Larger runners are paid hosted machines; see the docs.

## Why it matters
at: **A clean runner makes results repeatable.**
A clean runner gives repeatable results, a matrix finds "only on Windows" bugs, `-latest` trades stability for freshness, and a self-hosted runner on a public repository is an open door.

## In your repo
at: Read-only:
Check each `runs-on` label, whether `-latest` could hurt you, whether users run on several systems, and whether any `self-hosted` runner serves a public repository.
