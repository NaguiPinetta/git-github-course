# Key points · 11.5 Secrets and environment variables

## What this lesson covers
at: environment variables at workflow, job and step level
Variables at three levels, **secrets** and variables on GitHub, the automatic `GITHUB_TOKEN` with least-privilege `permissions:`, environments, fork rules, masking and OIDC.

## A hotel
at: Think of a hotel.
The room number on a door is public, the **key card** is private. Workflows handle settings and secrets the same way.

## Environment variables
at: **Environment variables** are the room numbers
Set `env:` at **workflow**, **job** or **step** level. The closest one wins.

## Variables and secrets
at: **Variables and secrets** are stored on GitHub
Find them in Settings, Secrets and variables, Actions. A **variable** is visible (`vars.NAME`). A **secret** is write-only (`secrets.NAME`): you can replace it, never read it back.

## Three levels
at: - **Repository**: for one repository.
Secrets exist for a **repository**, an **environment** (only jobs that name it) or an **organization** (shared, with a rule saying which repositories may use it).

## Masking and forks
at: Pass a secret to a step through `env:`
Pass a secret through `env:`, never into the script. Logs hide exact values as `***`, but a changed value is not recognised, so never print one. Pull requests from **forks** get no secrets.

## The token
at: **`GITHUB_TOKEN`.** Every job gets a temporary token
Every job gets a temporary **`GITHUB_TOKEN`**, limited to the repository. `permissions:` sets what it may do. The safe default is read-only.

## Least privilege
at: Once you write `permissions:`, every right you do not list drops to none.
Once `permissions:` is written, unlisted rights drop to **none**. Put `contents: read` at the top and give extra rights to the one job that needs them.

## Environments
at: **Environments.** An **environment** is a named target
An **environment** (`staging`, `production`) has its own secrets and **protection rules**: required reviewers, a wait time, a branch limit. A job opts in with `environment:`. Availability depends on the plan.

## OIDC and leaks
at: **OIDC** is the better answer
**OIDC** lets a job prove who it is with `id-token: write`, so no long-lived cloud key is stored. A leaked secret is **burned**: rotate it at its source.

## Why it matters
at: **A secret in the code is a secret lost.**
Secrets stored in Settings can be rotated in minutes. Least privilege limits damage, environments put a person before production, and fork rules protect you from strangers.

## In your repo
at: Read-only; do not open the secrets themselves.
Search for `permissions` and `secrets.` in your workflows. List secret names in Settings, who made them and who rotates them.
