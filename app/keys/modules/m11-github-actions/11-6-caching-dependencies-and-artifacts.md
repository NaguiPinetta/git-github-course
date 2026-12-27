# Key points · 11.6 Caching dependencies and artifacts

## What this lesson covers
at: why a fresh runner is slow
Why clean runners are slow, `actions/cache` with `key` and `restore-keys`, the cache built into `setup-node`, artifacts between jobs, retention, and cache versus artifact.

## The clean-runner cost
at: Every job starts on a clean runner
A clean runner downloads every dependency again, like a cook walking to the shop before each pancake.

## Cache and artifact
at: **A cache** is the pantry shelf.
A **cache** saves a folder under a name and restores it next run. An **artifact** is a **parcel**: files a run produces and keeps, downloadable or fetched by a later job.

## Path and key
at: - **`path`** is what to save and restore.
`path` is what to save. `key` is the exact name, built from the system and a **fingerprint** of the lock file (`hashFiles`), so it changes when dependencies do. An exact match is a **hit**.

## Restore keys
at: - **`restore-keys`** are fallbacks.
`restore-keys` restore the newest cache that starts with them when the exact key is missing. A saved cache **cannot be overwritten**; a new key makes a new cache.

## Built-in cache
at: Most setups need less.
`setup-node` with `cache: npm` (or `setup-python` with `cache: pip`) works out the key from the lock file for you.

## Rules of a cache
at: **Rules of a cache.** It is a speed-up
A cache is a **speed-up**, never storage: it can be missing, so the build must work without it. Old entries expire and size is limited. A branch reads its own, its target's and the default branch's caches. Never cache secrets.

## Artifact settings
at: - **`name`** identifies the artifact within the run.
Each upload needs its own `name` (add the matrix value in a matrix). `retention-days` sets how long it is kept. `if: always()` saves a report when tests fail.

## Between jobs
at: - **Between jobs:** jobs run on different machines
Jobs run on **different machines**, so upload in the first job and, in the second, add `needs:` and download.

## Cache versus artifact
at: | Purpose | Speed up later runs
A cache speeds up later runs and may be missing; an artifact keeps this run's result and a missing one is an error.

## Why it matters
at: **Caching turns minutes into seconds,**
Caching saves time and paid minutes. A key that never changes reuses stale files; one that always changes never hits. Artifacts keep evidence, and storage has a cost.

## In your repo
at: Read-only:
Look for install steps without a cache, keys without a lock-file fingerprint, and artifacts with no `retention-days`.
