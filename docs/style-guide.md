# Style guide

Read this before writing any page. The exemplar is
[Lesson 1.2](../course/modules/m01-repository-basics/1-2-working-directory-staging-area-and-commits.md)
and its keys file `app/keys/modules/m01-repository-basics/1-2-working-directory-staging-area-and-commits.md`.
Copy their shape.

## Voice
- Plain English. Short sentences. Define every technical word the first time it appears in a lesson.
- The learners are a mixed team: some never used Git, some use it daily without understanding it. Assume no
  prior Git, and a terminal they learned to open in Lesson 0.3.
- One idea per lesson. Concrete before abstract: show what happens, then give it a name.
- Honest about choices: say what each option costs. Never "always" or "never" unless it is true.
- No invented facts. Example names and numbers say "for example". The learner's repo at work is never
  described as if we knew it: say "your repo", "your team", and ask questions instead.
- Text is original. roadmap.sh "Git and GitHub" gave the topic list only; never copy its text or any other
  source. Credit sources in the Sources block.

## Lesson page template
```
# Lesson N.M · Title

**Covers:** ... **Does not cover:** ... (each pointer names the lesson that does, as a relative link)

## 1 · The idea
## 2 · Why it matters
## 3 · Try it
## 4 · In your repo
## 5 · Check yourself
## 6 · Playbook note

<details>

<summary>Sources and further reading</summary>

- ...

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

...

</details>
```
- Length: sections 1 to 6 together about 900 to 1,400 words. Video script 350 to 550 words.
- **1 · The idea**: what it is, with an everyday picture first, then the real mechanics. Use bold for the
  terms being defined. A short `git log --graph` style text drawing in a code block is welcome where history
  shapes matter (it is real terminal output, not a diagram language). Never raw Mermaid.
- **2 · Why it matters**: 2 to 4 bullets, each starting with a bold short claim.
- **3 · Try it**: 10 to 20 minutes in the practice repo (see below). Numbered steps, commands in fenced
  `bash` blocks, one command per line, no `$` prompt. Then a paragraph that starts exactly with
  `**What you should see:**` and gives the expected output or outcome for each step, numbered to match.
  Every command was run for real by the writer in a scratch folder (Git 2.54 on macOS was used; see fact
  rules), and the expected output is copied from that run, trimmed and with hashes shown as `a1b2c3d`-style
  placeholders and a note that the learner's hashes differ.
- **4 · In your repo**: the same idea applied safely to the learner's real repository at work. Read-only
  commands first. Anything that changes shared state (push, settings, deleting branches) is phrased as
  "agree with your team first". End with 1 to 3 "Questions to bring to the team".
- **5 · Check yourself**: 4 or 5 numbered questions, each on one line, each followed on the same line by its
  answer in bold: `1. Question? **Answer.**` (the app parses exactly this shape).
- **6 · Playbook note**: one instruction that tells the learner what to write in which section of the
  [team Git playbook](../course/kit/team-playbook.md) (section number = module number). One decision, in
  their own words, marked decided, guess (?) or open.
- The heading words "Try it", "Check yourself" and "Playbook note" are exact: the app turns them into special cards.

## Module README template
```
# Module N · Title

One or two sentences: what this module is about.

| | Page | Time |
|---|---|---|
| N.1 | [Title](N-1-slug.md) | 20 min |
...

**By the end of this module** you can ...

**Adds to the work kit:** the [tool](../../kit/<stem>.md).

## Milestone: use it at work

- **At work you can now:** one line.
- **Tool:** [name](../../kit/<stem>.md), copied into your repo as `<path>` (or into the playbook).
- **Playbook section:** N, what it now holds.
- **Done when:** a check a lead can do in 15 minutes, written as 3 to 5 checkboxes (`- [ ] ...`).

**Team session (optional, about an hour):** what to do together.
```

## Kit tool page template (`course/kit/<stem>.md`)
- Title, one paragraph: the question it answers, which module builds it, where it lands in the work repo,
  which playbook section it fills.
- Then the tool itself: a checklist, a fill-in table (answer column plus "decided, guess (?) or open"), or a
  ready file in a fenced block. Real files are also saved under `course/kit/files/` at the path they take in a
  repo (for example `course/kit/files/.github/pull_request_template.md`), so the learner can copy them as they are.
- "Done when" (the same checks as the module milestone).

## Keys files (`app/keys/<same path as the lesson>.md`)
The app shows each lesson as short key-point cards. Format, exactly:
```
# Key points · N.M Title

## What this lesson covers
at: <a phrase copied word for word from the Covers line>
One to three short lines, max 60 words.

## <Key title>
at: <a phrase copied word for word from the passage this key summarises>
...
```
Rules (checked by `npm test`): every reading card of the lesson must contain the `at:` phrase of at least one
key; each `at:` phrase must appear in exactly one reading card; max 60 words per key; at least 3 keys. Reading
cards are the lesson split at `##` headings and then into pieces of about 150 words, so a long section needs a
key for each piece. "Try it", "Check yourself" and "Playbook note" are not reading cards and need no keys.
Pick `at:` phrases of 5 to 12 words from the start of a paragraph or list item; avoid phrases with Markdown
links or code inside. Typically 8 to 16 keys per lesson. Run `cd app && npm test` and fix until it passes.

## Fact rules (accurate as of December 2026)
- Git: teach `git switch` and `git restore` as the main commands, and show `git checkout` as the older
  command the learner will still meet. Default branch name `main`, set with `init.defaultBranch`. Push with
  force only as `--force-with-lease`. `git filter-branch` is taught as the old built-in, with the separately
  installed `git filter-repo` as the tool Git's own documentation recommends instead.
- Do not quote Git or GitHub version numbers, prices, plan limits or launch dates in prose. Where a fact
  depends on the date, write one line "As of December 2026, ..." and keep it general.
- GitHub interface steps name the area ("the repository's Settings, then Branches") rather than exact button
  labels, which change.
- GitHub Actions examples pin actions to a major version (`actions/checkout@v5`, `actions/setup-node@v5`,
  `actions/cache@v4`, `actions/upload-artifact@v4`) and tell the learner to check the action's page for the
  current one, and that pinning to a full commit SHA is the safer choice for third-party actions.
- `gh` commands are checked against `gh <command> --help` (gh 2.87 is installed) but never run against
  GitHub by a writer: no network calls, no logins.
- Secrets: never show a real-looking token. Use `ghp_EXAMPLE...` style placeholders and say they are fake.

## Practice repo rules
- All Try it work happens under `~/git-practice/` on the learner's computer. Lesson 0.4 creates it.
- When a lesson needs a ready-made state (a conflict, a long history, a detached HEAD, a bad commit for
  bisect), it ships a script `practice/mNN-<name>.sh` that builds a new folder `~/git-practice/<name>` using
  `practice/lib.sh`. Scripts never delete anything and refuse to run if the folder exists. The lesson tells the
  learner how to run it:
  ```bash
  bash ~/git-github-course/practice/m04-conflict.sh
  ```
  (Lesson 0.4 has the learner clone or download this course repo to `~/git-github-course`.)
- GitHub lessons use a sandbox repository the learner creates on their own account in Lesson 5.5
  (`practice-sandbox`), never a work repository.

## Diagrams
Not in this first build. Where a picture would help, a `git log --graph --oneline` text drawing is used.
Image diagrams come later with the course-diagrams skill.

## Hands-on checks (every Try it)
Owner rule: every hands-on exercise gets an automatic check. Read `app/src/lib/check/README.md` and the
example in `app/src/lib/check/modules/m01.js` (Lesson 1.2), then for each lesson of your module:
- **Local check** (when the Try it changes a practice repo): add an entry to `local` in
  `app/src/lib/check/modules/mNN.js`, keyed by the lesson number (`'2.4'`). One fact per check, a hint that names
  the step to redo, and two fixtures: `good` (the steps done right, which must pass every check) and `bad` (a
  typical mistake, which must fail at least one). Fixtures are shell commands run in a temporary practice root;
  they may call `bash "$COURSE/practice/<script>.sh"` (with `PRACTICE_ROOT` already set). A Try it that ends by
  undoing its own work (for example `git merge --abort`) is checked on the state it leaves.
- **Browser check** (when the lesson asks the learner to type something that can be validated: a command, a
  `.gitignore`, a commit message, a branch name, YAML, a workflow, CODEOWNERS, a Markdown file): add an entry to
  `browser`, keyed by the lesson slug, with `after` (text copied exactly from the reading card it should follow),
  `validator` (a name from `VALIDATORS` in `text.js`), `args`, `sample` (a correct answer) and `wrong` (a wrong
  one). Aim for one or two per lesson where they fit; a lesson with no typed answer and no repo state may have none.
- In the lesson, the paragraph right before `**What you should see:**` is
  `**Check your work:** run \`node ~/git-github-course/practice/check.mjs N.M\`. ...` (one sentence on what it
  looks at). Lessons with only a browser check say "Use the Check it card after this one." instead.
- `cd app && npm test` runs every fixture and every sample; it must pass. Do not edit `text.js`, `repo.js` or
  `index.js`; if a check you need is missing, write it inline in your `test` function with `git([...])` and
  say so in your report.
