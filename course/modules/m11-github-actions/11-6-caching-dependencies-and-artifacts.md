# Lesson 11.6 · Caching dependencies and artifacts

**Covers:** why a fresh runner is slow; the `actions/cache` action with `key` and `restore-keys`; the built-in cache of `setup-node`; saving files from a run with `actions/upload-artifact` and fetching them with `actions/download-artifact`, including between jobs; retention; when to use a cache and when an artifact. **Does not cover:** runners (Lesson [11.3](11-3-runners.md)), the `hashFiles` function in depth (Lesson [11.4](11-4-contexts-and-expressions.md)), release assets (Lesson [10.2](../m10-tags-releases-and-hooks/10-2-github-releases.md)) or storage billing (GitHub Docs, "About billing for GitHub Actions").

## 1 · The idea

Every job starts on a clean runner (Lesson [11.3](11-3-runners.md)). That is good for honest results, but it means the job downloads every dependency again, every time. It is like a cook who has to walk to the shop for flour before each pancake.

**A cache** is the pantry shelf. After a run, you save a folder (for example the package manager's download folder) under a name. The next run looks for that name, and if it finds it, puts the folder back before the install step. The install then finds everything on disk and finishes in seconds.

**An artifact** is a parcel. It is a file or folder that the run produces and wants to keep: a test report, a build, a screenshot. GitHub stores it on the run's page, where a person can download it, and a later job in the same run can fetch it.

### Caching

```yaml
- uses: actions/cache@v4
  with:
    path: ~/.npm
    key: ${{ runner.os }}-npm-${{ hashFiles('package-lock.json') }}
    restore-keys: |
      ${{ runner.os }}-npm-
```

- **`path`** is what to save and restore.
- **`key`** is the exact name. Build it from the system (`runner.os`) and a fingerprint of the file that lists your dependencies (`hashFiles`), so the name changes when the dependencies do. An exact match is a **hit** and the cache is restored as it was.
- **`restore-keys`** are fallbacks. If the exact key is missing, GitHub restores the newest cache whose name starts with one of these. You get an old, nearly right cache, and the install only fetches the difference.
- A saved cache **cannot be overwritten**. A new key means a new cache, which is saved at the end of a successful job.

Most setups need less. `setup-node` can do all of this for you with `cache: npm`, and `setup-python` with `cache: pip`; they work out the key from the lock file.

```yaml
- uses: actions/setup-node@v5
  with:
    node-version: 22
    cache: npm
```

**Rules of a cache.** It is a speed-up, never a place to keep things: it can be missing, so the build must work without it. Old entries are removed automatically and the total size per repository is limited (the docs, "Dependency caching reference", have the current rules). A branch can restore caches made on itself, on its target branch and on the default branch, but not on sibling branches. Never cache a folder that holds secrets.

### Artifacts

```yaml
- uses: actions/upload-artifact@v4
  if: always()
  with:
    name: test-results
    path: results.txt
    retention-days: 7
```

```yaml
- uses: actions/download-artifact@v4
  with:
    name: test-results
```

- **`name`** identifies the artifact within the run. In the current major version an artifact cannot be changed after upload, so each upload needs its own name; in a matrix, put the matrix value in the name.
- **`retention-days`** says how long GitHub keeps it. Without it the repository's own default applies, which an admin sets in Settings, Actions, General. Artifacts use storage space, so keep them small and short-lived.
- **`if: always()`** uploads a report even when the tests failed, which is exactly when you want it.
- **Between jobs:** jobs run on different machines, so a file written in one job is gone in the next. Upload in the first job; in the second, add `needs:` and download.

| | Cache | Artifact |
|---|---|---|
| Purpose | Speed up later runs | Keep or pass on the result of this run |
| Who reads it | A later run, automatically | A person, or a later job in the same run |
| If it is missing | Slower build, still correct | The step fails |
| Typical content | Downloaded dependencies | Test report, build output, logs |

## 2 · Why it matters

- **Caching turns minutes into seconds,** which makes the team wait less and uses fewer paid minutes on private repositories.
- **A wrong key causes confusion.** If the key never changes, you reuse stale dependencies; if it changes every time, you never get a hit.
- **Artifacts keep the evidence.** A failing run's report is still there tomorrow.
- **Storage is not free.** Long retention of big files is a quiet cost.

## 3 · Try it

Twenty minutes, in `~/git-practice/ci-lab`.

1. Write a workflow with a cache, an uploaded artifact and a second job that downloads it:

```bash
cd ~/git-practice/ci-lab
cat > .github/workflows/cache.yml <<'EOF'
name: Cache and artifact
on:
  push:
  workflow_dispatch:

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/cache@v4
        with:
          path: ~/.npm
          key: ${{ runner.os }}-npm-${{ hashFiles('package-lock.json') }}
          restore-keys: |
            ${{ runner.os }}-npm-
      - run: npm ci
      - run: npm test > results.txt
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: test-results
          path: results.txt
          retention-days: 7

  report:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with:
          name: test-results
      - run: cat results.txt
EOF
```

2. In your own words: when does the cache key change? Then commit:

```bash
git add .github/workflows/cache.yml
git commit -m "Add a cache and an artifact"
```

3. Optional, on GitHub: `git push sandbox main:ci-lab`, open the run "Cache and artifact", and look at the "Cache" step in the log. Push again (`git commit --allow-empty -m "Run again"`, then the same push) and compare. In the first run's Summary page, find the artifact `test-results` in the list at the bottom.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 11.6`. It reads the committed `.github/workflows/cache.yml` and looks for an `actions/cache` step whose key uses `hashFiles` and has `restore-keys`, an uploaded artifact with a name, a path and `retention-days`, and a second job that `needs` the first and downloads the artifact. The Check it card in the reading part tests a cache step in the browser.

**What you should see:** (1) No output. (2) The key changes when `package-lock.json` changes (or the system changes). Then a line like `[main a1b2c3d] Add a cache and an artifact`. (3) The first run says no cache was found for the key, and saves one at the end. The second run says a cache was restored, and the `report` job prints the test results taken from the artifact.

## 4 · In your repo

Read-only:

```bash
grep -rn "actions/cache\|cache:" .github/workflows
grep -rn "upload-artifact\|retention-days" .github/workflows
```

- Do the install steps use a cache? A job that runs `npm ci` or `pip install` without one is a candidate.
- Do the cache keys include a fingerprint of the lock file? A key without one never updates.
- Which artifacts are uploaded, and for how many days? Does the repository's default retention (Settings, Actions, General) match what the team needs?

Questions to bring to the team:

- Which jobs are slowest, and would a cache help them?
- Which artifacts do we need to keep, and for how long?

## 5 · Check yourself

1. What is the difference between a cache and an artifact? **A cache speeds up later runs and may be missing; an artifact keeps or passes on this run's result.**
2. What does `restore-keys` do? **It supplies fallback names; if the exact key is missing, GitHub restores the newest cache that starts with one.**
3. Why include `hashFiles` of the lock file in the key? **So the key changes, and a fresh cache is made, when the dependencies change.**
4. How does a second job get a file made by the first? **The first uploads an artifact; the second has `needs:` and downloads it.**
5. Why `if: always()` on an upload? **So the report is saved even when the tests failed.**

## 6 · Playbook note

In section 11 of your team Git playbook, write one line: which dependencies do we cache, and how long do we keep artifacts? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs, "Dependency caching reference" and "Store and share data with workflow artifacts".
- The README pages of the actions `actions/cache`, `actions/setup-node`, `actions/upload-artifact` and `actions/download-artifact` on GitHub.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Every job starts on a clean runner. That's good for honest results, but it means every dependency is downloaded again, every time. It's like a cook who walks to the shop for flour before every pancake.

A cache is the pantry shelf. After a run, you save a folder under a name. The next run looks for that name, and if it's there, puts the folder back before the install. The install finishes in seconds.

An artifact is a parcel. A file the run produces and wants to keep: a test report, a build. GitHub stores it on the run's page, and a later job can fetch it.

[ pause ]

For a cache you give three things. A path: what to save. A key: the exact name. And restore keys: fallback names. Build the key from the operating system and a fingerprint of your lock file. When the dependencies change, the fingerprint changes, and a new cache is made. If the exact key is missing, GitHub restores the newest cache that starts with a restore key. An old but nearly right cache still saves most of the work.

Often you need less. Setup node can cache for you, with cache colon npm. It works out the key from the lock file.

Remember: a cache is a speed-up, never storage. It can be missing, and the build must still work. And never cache a folder that holds secrets.

[ pause ]

For artifacts you give a name, a path, and retention days: how long to keep it. Artifacts use storage, so keep them small and short. Add "if always" to the upload, so a failing run still leaves its report.

Jobs run on different machines. A file made in one job is gone in the next. So upload it in the first job, and in the second job say needs, then download.

Cache: speeds up later runs, may be missing. Artifact: keeps this run's result, and a missing one is an error.

[ pause ]

Two reminders. If your cache never seems to hit, print the key and compare it between two runs: the cause is usually a file in the fingerprint that changes every time. And if a download step fails, check the artifact name first. It has to match exactly, and a name can only be used once in a run.

Try it now. Write a workflow with a cache, an artifact, and a second job that downloads it. Push it, and run it twice to see the cache hit.

</details>
