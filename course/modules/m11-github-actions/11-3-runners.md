# Lesson 11.3 · Runners

**Covers:** what a runner is; GitHub-hosted runner labels (`ubuntu-latest`, `windows-latest`, `macos-latest`) and `runs-on`; matrix builds with `strategy.matrix`; self-hosted runners and why they are risky on public repositories; larger runners in general. **Does not cover:** what starts a workflow (Lesson [11.2](11-2-triggers-and-scheduled-workflows.md)), the `matrix` context in depth (Lesson [11.4](11-4-contexts-and-expressions.md)), caches that speed up runners (Lesson [11.6](11-6-caching-dependencies-and-artifacts.md)) or billing and plan limits (the GitHub docs, "About billing for GitHub Actions").

## 1 · The idea

When you need a clean workshop for one job, you rent a room, do the work and hand the key back. Nothing from the last tenant is left in it, and nothing you do stays behind. A **runner** is that room: a computer that GitHub starts for one job, runs the steps on, and throws away.

There are two kinds.

- **GitHub-hosted runners** are machines GitHub runs for you. You pick one with `runs-on`, and GitHub starts a fresh virtual machine for every job.
- **Self-hosted runners** are machines you run yourself: a server in your office, a cloud machine, a Raspberry Pi. You install GitHub's runner program on it and it picks up jobs.

**Labels.** `runs-on` takes a **label** that names the kind of machine. The common GitHub-hosted labels are `ubuntu-latest` (Linux), `windows-latest` and `macos-latest`.

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
```

`-latest` is a moving label: when GitHub moves it to a newer system image, your job moves with it, and a tool that vanished from the image can break a build you did not touch. A fixed label such as `ubuntu-24.04` stays put until you change it, at the price of updating it yourself. The images come with many tools installed (Git, Node, Python and more); the list is in the repository "runner-images" on GitHub, and `setup-node`-style actions still choose the exact version you want. As of December 2026, Linux is the usual default for CI, and public repositories use standard runners at no charge. Private repositories draw on the plan's allowance, where Windows and macOS count for more than Linux. The billing page of the docs has the numbers.

**Matrix builds.** Suppose the code must work on Linux and Windows, with two Node versions. Writing four jobs is dull and easy to get wrong. A **matrix** lists the values and GitHub makes one job per combination.

```yaml
jobs:
  test:
    runs-on: ${{ matrix.os }}
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-latest, windows-latest]
        node: [22, 24]
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: ${{ matrix.node }}
      - run: npm test
```

Two systems and two versions make four jobs. `${{ matrix.os }}` reads the value of the current combination (Lesson [11.4](11-4-contexts-and-expressions.md)). `fail-fast` is `true` by default, which cancels the other jobs as soon as one fails; set it to `false` when you want to see every combination's result. `include` adds an extra combination, `exclude` removes one, and `max-parallel` limits how many run at once. Each job's name carries its values, such as "test (ubuntu-latest, 22)", which matters when you choose required checks (Lesson [11.7](11-7-workflow-status-and-marketplace-actions.md)).

**Self-hosted runners.** They are used for special hardware, for private networks, or to avoid a bill. They are also the riskiest part of Actions.

- A hosted runner is discarded after the job. A self-hosted runner is **not**, unless you build it to be: files, tools and credentials from one job can still be there for the next.
- A workflow runs whatever code it is given. On a **public** repository, anyone can open a pull request from a fork that edits the workflow, and without care that code runs on **your** machine, inside your network.
- So: use self-hosted runners only for private repositories, keep them in a separate network with the least access, prefer ones that run a single job and are then destroyed (**ephemeral**), and in an organization group them with **runner groups** so only chosen repositories may use them. You select one with `runs-on: [self-hosted, linux]`.

**Larger runners** are paid GitHub-hosted machines with more power, offered to organizations on some plans; you choose one by its name as the label. As of December 2026 the plans and sizes are in the docs under "About larger runners".

## 2 · Why it matters

- **A clean runner makes results repeatable.** The job cannot pass because of something left on a machine.
- **A matrix finds "only on Windows" bugs** that no laptop in your team would show.
- **`-latest` trades stability for freshness.** Know which one you chose.
- **A self-hosted runner on a public repository is an open door.** Many incidents began there.

## 3 · Try it

Twenty minutes, in `~/git-practice/ci-lab`.

1. Write a workflow with a matrix of two systems and two Node versions:

```bash
cd ~/git-practice/ci-lab
cat > .github/workflows/matrix.yml <<'EOF'
name: Matrix
on:
  push:
  workflow_dispatch:

permissions:
  contents: read

jobs:
  test:
    name: test (${{ matrix.os }}, node ${{ matrix.node }})
    runs-on: ${{ matrix.os }}
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-latest, windows-latest]
        node: [22, 24]
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: ${{ matrix.node }}
      - run: npm test
EOF
```

2. How many jobs will it make? Write your answer down, then commit:

```bash
git add .github/workflows/matrix.yml
git commit -m "Add a matrix workflow"
```

3. Optional, on GitHub: `git push sandbox main:ci-lab`, then open the Actions tab and the "Matrix" run. Count the jobs in the left list and read their names.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 11.3`. It reads the committed `.github/workflows/matrix.yml` and looks for a matrix with at least two values on one axis, a `runs-on` that reads the matrix, and a hosted runner (not `self-hosted`). The Check it card in the reading part tests a matrix in the browser.

**What you should see:** (1) No output. (2) Four jobs: two systems times two versions; then a line like `[main a1b2c3d] Add a matrix workflow`. (3) Four jobs named like "test (ubuntu-latest, node 22)" and "test (windows-latest, node 24)", each with a green tick. Windows takes longer to start.

## 4 · In your repo

Read-only:

```bash
grep -rn "runs-on" .github/workflows
grep -rn "self-hosted" .github/workflows
```

- Which labels do your workflows use? Are any `-latest`? Would a surprise upgrade hurt?
- Do your users run the code on more than one system? Then CI on one system tests less than you think.
- Any `self-hosted`? Ask: is the repository public? Is the runner ephemeral? Who maintains it?

Questions to bring to the team:

- Do we pin the runner image (`ubuntu-24.04`) or follow `-latest`?
- Is a self-hosted runner allowed here, and who answers for its security?

## 5 · Check yourself

1. What is a runner? **A machine that runs one job's steps; GitHub-hosted runners are fresh virtual machines discarded afterwards.**
2. What does `ubuntu-latest` mean over time? **A moving label: it will point at newer Ubuntu images as GitHub updates it.**
3. How many jobs does `os: [a, b]` with `node: [1, 2, 3]` make? **Six: every combination of the two lists.**
4. What does `fail-fast: false` change? **A failing combination no longer cancels the others, so you see all results.**
5. Why is a self-hosted runner risky on a public repository? **A fork's pull request can run code on your machine, and the machine may keep files and credentials between jobs.**

## 6 · Playbook note

In section 11 of your team Git playbook, write one line: which runner labels does CI use, is the image pinned or `-latest`, and are self-hosted runners allowed? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs, "About GitHub-hosted runners", "About self-hosted runners", "About larger runners" and "Running variations of jobs in a workflow".
- The `actions/runner-images` repository, for the tools installed on each hosted image.
- GitHub Docs, "Security hardening for GitHub Actions", the section on self-hosted runners.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

When you need a clean workshop for one job, you rent a room, do the work, and hand back the key. Nothing from the last tenant is there, and nothing you do stays behind. A runner is that room: a computer that GitHub starts for one job, runs your steps on, and throws away.

There are two kinds. GitHub-hosted runners are machines GitHub runs for you. Self-hosted runners are machines you run yourself.

You choose with runs-on and a label. Ubuntu latest for Linux. Windows latest. Mac OS latest. The word latest is a moving label. When GitHub moves it to a newer image, your job moves too. A fixed label like ubuntu dash twenty-four oh-four stays put until you change it. It's a trade: stability or freshness.

[ pause ]

Now matrix builds. Say your code must work on Linux and Windows, with two Node versions. Instead of four jobs, you write the lists, and GitHub makes one job for every combination. Two times two is four. You read the current values with matrix dot os, and matrix dot node. Fail fast is true by default, so one failure cancels the rest. Set it to false when you want every result.

[ pause ]

Self-hosted runners deserve respect. They are not wiped after a job unless you build them to be. And a workflow runs whatever code it is given. On a public repository, anyone can open a pull request from a fork that changes the workflow. Without care, that code runs on your machine, inside your network. So: only private repositories, a separate network, ephemeral runners that run one job and vanish, and runner groups to control who may use them.

Larger runners are paid, more powerful hosted machines. Check the docs for what your plan offers.

[ pause ]

Remember what each choice costs. A matrix multiplies jobs, so four combinations cost four runs. Windows and Mac machines usually count for more than Linux on private repositories, so check the billing page before you add them. And for most projects, one Linux job is a good start. Add systems when your users really run the code there, not just because you can.

Try it now. Write a matrix of two systems and two versions, guess how many jobs it makes, commit, and run the check.

</details>
