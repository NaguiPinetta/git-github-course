# Key points · 11.1 Workflows and YAML syntax

## What this lesson covers
at: what GitHub Actions is; the shape of a workflow
**GitHub Actions** runs your commands automatically when something happens in a repository. A **workflow** is a YAML file made of jobs, and jobs are made of steps. You write a first one in `.github/workflows/`.

## A standing order
at: Picture a standing order you leave with a very literal assistant
GitHub Actions is a **literal assistant**: it follows a written list on a clean machine, every time. Teams use it for **continuous integration**, building and testing each change before it is merged.

## The workflow file
at: The standing order is a file called a
A workflow is a `.yml` or `.yaml` file in **`.github/workflows/`**, written in YAML.

## Workflow, jobs, steps
at: A **workflow** is the whole file.
- A **workflow** is the file, with the event that starts it.
- A **job** runs on one fresh **runner**; jobs run in parallel by default.
- A **step** is a `run` command or a `uses` action, run in order.

## uses or run
at: runs an action: `actions` is the owner
`uses: actions/checkout@v5` runs a packaged **action** (owner, repository, version). `run:` runs a shell command. A step has **one, never both**. The runner starts empty, so jobs begin with checkout.

## YAML rules
at: YAML describes data by indentation, with no brackets.
Indent with **spaces, never tabs**. A mapping is `key: value`; a list item starts with `- `. A step's keys line up under its first key, not under the dash.

## Strings and long text
at: Strings** need quotes when they hold
Quote strings that hold `: ` or start with `*`, `{` or `#`. `run: |` keeps a multi-line script exactly as written.

## Traps that bite
at: YAML guesses types.
YAML guesses types: `3.10` becomes 3.1, so write `"3.10"`. Some readers turn `yes`, `no`, `on`, `off` into booleans. A broken file does not run; the Actions tab shows **Invalid workflow file**.

## Why it matters
at: A failing test is caught before the merge, not after.
CI runs the same checks for everyone on a clean machine. The workflow is **code**, reviewed and versioned. Most mistakes are YAML mistakes.

## In your repo
at: These steps only read.
List `.github/workflows`. Find the file, jobs and steps in each workflow, how actions are versioned, and who reviews changes to the folder.
