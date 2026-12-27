# Lesson 11.1 · Workflows and YAML syntax

**Covers:** what GitHub Actions is; the shape of a workflow (workflow, jobs, steps); the difference between a step that `uses` an action and one that `run`s a command; the parts of YAML that cause most beginner errors (indentation, lists, quoting); writing a first workflow in `.github/workflows/`. **Does not cover:** what starts a workflow (Lesson [11.2](11-2-triggers-and-scheduled-workflows.md)), where it runs (Lesson [11.3](11-3-runners.md)), expressions with `${{ }}` (Lesson [11.4](11-4-contexts-and-expressions.md)), secrets (Lesson [11.5](11-5-secrets-and-environment-variables.md)), caching (Lesson [11.6](11-6-caching-dependencies-and-artifacts.md)) or required checks (Lesson [11.7](11-7-workflow-status-and-marketplace-actions.md)).

## 1 · The idea

Picture a standing order you leave with a very literal assistant: "Whenever someone hands in a new draft, unlock the office, fetch a copy of the files, run the spell checker and tell me the result." The assistant follows the list exactly, on a clean desk, every time, and never skips a step because it is Friday.

**GitHub Actions** is that assistant. It is GitHub's built-in way to run your commands automatically when something happens in a repository. Teams use it for **continuous integration (CI)**: every change is built and tested before anyone merges it.

The standing order is a file called a **workflow**. It lives in the folder `.github/workflows/` of your repository, has the ending `.yml` or `.yaml`, and is written in a format called YAML. A workflow has three levels:

- A **workflow** is the whole file. It names the **event** that starts it (a push, a pull request, a timer).
- It contains one or more **jobs**. A job is a group of steps that runs on one fresh machine, called a **runner**. Jobs run at the same time unless you say otherwise.
- A job contains **steps**, run one after another. A step is either a shell command (`run`) or a ready-made **action** (`uses`): a packaged, reusable piece of automation that someone wrote, such as the one that downloads your code.

```yaml
name: Hello
on:
  push:
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - run: npm test
```

**`uses` or `run`.** `uses: actions/checkout@v5` runs an action: `actions` is the owner, `checkout` is the repository, and `@v5` is the version. `run: npm test` runs a command in the runner's shell. One step has one or the other, never both. The runner starts empty, so almost every job begins with `actions/checkout`, which copies your repository onto it. The versions in this module are examples; check each action's page for the current one.

**YAML in five rules.** YAML describes data by indentation, with no brackets.

- **Spaces only.** Indent with spaces, never tabs; two spaces per level is the habit. Children must be indented more than their parent.
- **Mapping:** `key: value`, with a space after the colon.
- **List:** one item per line, starting with `- `. Each step is an item, so `name:` and `run:` of one step line up under the first key, not under the dash.
- **Strings** need quotes when they hold `: ` or start with a symbol such as `*`, `{` or `#`. Comments start with `#`.
- **Long text:** `run: |` keeps the following indented lines as they are, which is how you write a multi-line script.

**Traps that bite.** YAML guesses types. A version written as `python: 3.10` becomes the number 3.1; write `"3.10"`. Some YAML readers also turn `yes`, `no`, `on` and `off` into true and false (the Norway problem: the country code `NO` turns into false). GitHub reads the `on:` key correctly, so you write it plain, but quote any value that could be mistaken for something else. A file with a YAML or workflow mistake does not run; the Actions tab shows an "Invalid workflow file" notice with the line.

## 2 · Why it matters

- **A failing test is caught before the merge, not after.** CI runs the same checks for everyone, on a clean machine, so "works on my laptop" stops being an argument.
- **The workflow is code.** It is reviewed in pull requests and versioned like everything else, so changes to the automation leave a history.
- **Most mistakes are YAML mistakes.** Knowing five rules saves hours of staring at a file that looks right.

## 3 · Try it

Twenty minutes. You need Node (Lesson 0.3) and the course app installed once: `cd ~/git-github-course/app && npm install`.

1. Build the practice project and look around:

```bash
bash ~/git-github-course/practice/m11-ci-lab.sh
cd ~/git-practice/ci-lab
npm test
ls
```

2. Create the workflows folder and your first workflow:

```bash
mkdir -p .github/workflows
cat > .github/workflows/hello.yml <<'EOF'
name: Hello
on:
  push:
  workflow_dispatch:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Get the code
        uses: actions/checkout@v5
      - name: Say hello
        run: echo "Hello from a workflow"
      - name: Run the tests
        run: npm test
EOF
```

3. Commit it:

```bash
git add .github/workflows/hello.yml
git commit -m "Add a first workflow"
```

4. Optional, on GitHub: in your `practice-sandbox` (Lesson [5.5](../m05-github-essentials/5-5-creating-repositories-private-and-public.md)) open Settings, then Branches, and note the default branch name. Then send `ci-lab` there as a new branch called `ci-lab`:

```bash
git remote add sandbox https://github.com/<your-username>/practice-sandbox.git
git push sandbox main:ci-lab
```

Open the sandbox's Actions tab. The push starts a run of "Hello". Click it, then the job `test`, then each step. (Later lessons use the manual "Run workflow" button, which only appears for workflows on the default branch; in the sandbox you may switch the default branch to `ci-lab` in Settings, Branches, because nothing there matters.)

**Check your work:** run `node ~/git-github-course/practice/check.mjs 11.1`. It reads the committed `.github/workflows/hello.yml` and checks it as the course's workflow validator does, then looks for the push trigger, the checkout step and the test step. It needs the one-time `npm install` in `~/git-github-course/app` because it reads YAML. The Check it cards in the reading part test the same ideas in the browser.

**What you should see:** (1) `npm test` shows 1 test passing and 0 failing (the exact layout depends on your Node version); `ls` shows `README.md`, `package-lock.json`, `package.json`, `src` and `test`. (2) No output. (3) A line like `[main a1b2c3d] Add a first workflow` and `1 file changed`; your short code differs. (4) On GitHub, a run called "Hello" with a green tick, and the three steps (plus GitHub's own set-up and clean-up steps) in the log; the line "Hello from a workflow" appears under "Say hello".

## 4 · In your repo

These steps only read.

```bash
ls .github/workflows
git log --oneline -5 -- .github/workflows
```

- Does your repository already have workflows? Open one and find the three levels: the file, the jobs, the steps. Which steps use an action and which run a command?
- Are the action versions written as `@v5` style, as a branch such as `@main`, or as a long code? (Lesson [11.7](11-7-workflow-status-and-marketplace-actions.md) explains why it matters.)
- Open the repository's Actions tab. Which workflows ran in the last week, and how many failed?

Questions to bring to the team:

- Who owns the workflows: who reviews a change to `.github/workflows/`?
- Is there one workflow for tests, or several that do the same work twice?

## 5 · Check yourself

1. Where do workflow files live, and what endings may they have? **In `.github/workflows/` in the repository, ending in `.yml` or `.yaml`.**
2. What is the difference between a job and a step? **A job runs on one fresh runner and holds steps; steps run one after another inside the job.**
3. When does a step use `uses` and when `run`? **`uses` runs a packaged action; `run` runs a shell command. A step has one, not both.**
4. Why is `python: 3.10` risky in YAML? **It is read as the number 3.1; quote it as `"3.10"`.**
5. Why does nearly every job start with `actions/checkout`? **The runner starts empty; the action copies the repository onto it.**

## 6 · Playbook note

In section 11 of your team Git playbook, write one line: which events run automation in your repository today, and who reviews changes to `.github/workflows/`? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs, "Understanding GitHub Actions" and "Workflow syntax for GitHub Actions".
- The YAML specification (yaml.org), for the type rules behind the traps above.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture a standing order you leave with a very literal assistant. "Whenever someone hands in a new draft, unlock the office, fetch the files, run the spell checker, and tell me the result." The assistant follows the list exactly, on a clean desk, every time.

GitHub Actions is that assistant. It runs your commands automatically when something happens in your repository. Teams use it for continuous integration: every change is built and tested before anyone merges it.

The standing order is a file called a workflow. It lives in the folder dot github slash workflows, and it ends in dot yml. It has three levels.

The workflow is the whole file, and it names the event that starts it. Inside are jobs. A job runs on one fresh machine, called a runner. And inside a job are steps, one after another.

[ pause ]

A step does one of two things. It runs a command, with the word run. Or it uses an action, with the word uses. An action is a packaged piece of automation someone else wrote. The most common one downloads your code onto the runner, because the runner starts empty.

A step has one or the other. Never both.

Now YAML. It describes structure with indentation. Use spaces, never tabs. A list item starts with a dash and a space. A key has a colon and a space. A long script goes under run, pipe, and the lines below it.

Three traps. First, indentation: a step's keys line up under the first key, not under the dash. Second, types: YAML guesses. Python three point ten becomes three point one. Quote it. Third, words like yes, no, on and off can turn into true and false in some readers. GitHub handles the on key correctly, but quote any value that could be mistaken.

[ pause ]

A workflow with a mistake does not run at all. The Actions tab shows an invalid workflow notice, with the line number.

[ pause ]

One more habit. Keep each workflow small and readable, and read it like a recipe: what starts it, where it runs, and what each step does. When something fails, the log shows which step, and which line, went wrong. Everything else in this module builds on these few ideas.

Try it now. Build the practice project, write your first workflow, commit it, and run the check. If you like, push it to your practice sandbox and watch the first run turn green.

</details>
