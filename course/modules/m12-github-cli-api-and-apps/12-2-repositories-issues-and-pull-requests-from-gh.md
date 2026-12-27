# Lesson 12.2 · Repositories, issues and pull requests from gh

**Covers:** `gh repo clone`, `create` and `view`; `gh issue list`, `create` and `view`; `gh pr create`, `checkout`, `view`, `diff`, `review`, `merge`, `status` and `checks`; opening the browser with `--web`; reading the answer as data with `--json` and `--jq`. **Does not cover:** signing in (Lesson [12.1](12-1-installing-and-signing-in-to-the-github-cli.md)), using these commands in scripts and workflows (Lesson [12.3](12-3-gh-in-automation.md)), how pull requests and reviews work on the website (Lessons [6.4](../m06-collaborating-on-github/6-4-pull-requests.md) and [7.4](../m07-team-practices/7-4-code-reviews.md)), or merge methods (Module [4](../m04-merge-strategies-and-conflicts/README.md)).

## 1 · The idea

Think of a restaurant order. You can walk to the counter and point at a menu (the website), or you can phone in the same order with a short sentence (the command line). The kitchen is the same. `gh` is the phone call: every command here does something you can also do on github.com, in fewer steps, and in a form a script can repeat.

Most `gh` commands take a **noun and a verb**, in that order: `gh pr create`, `gh issue list`, `gh repo view`. Inside a clone, `gh` finds the repository from the Git remote. Anywhere else, add `--repo OWNER/REPO` (or `-R`), or set `GH_REPO`.

**Repositories.**

- `gh repo clone OWNER/REPO` is `git clone` with the address worked out for you. A bare `REPO` means one of your own.
- `gh repo create NAME --private` makes a new repository on GitHub. Inside an existing local folder, add `--source=. --push` to connect it and send your commits. Add `--public` only when you mean it.
- `gh repo view` prints the description and README; `--web` opens the page.

**Issues.** `gh issue list` shows open issues (add `--label bug`, `--assignee @me`, `--state all`). `gh issue create --title "..." --body "..." --label bug` opens one without the web form. `gh issue view 12` reads it; `--comments` includes the discussion.

**Pull requests.** This is where `gh` saves most clicks:

- `gh pr create` pushes your branch if needed and opens a pull request. `--fill` takes the title and body from your commits, `--draft` opens it as a draft, `--reviewer` asks for reviews, `--base` picks the target branch, `--web` finishes in the browser.
- `gh pr list` and `gh pr status` show what is open and what needs you. `gh pr checks` shows the CI results.
- `gh pr view 12` reads one; `gh pr diff 12` prints its diff (`--name-only` lists only the files).
- `gh pr checkout 12` makes a local branch with the code of pull request 12. Without `gh`, the same thing takes two Git commands, because GitHub keeps every pull request's head at a name like `pull/12/head`: `git fetch origin pull/12/head:pr-12`, then `git switch pr-12`. That also works for pull requests from forks.
- `gh pr review 12 --approve`, `--request-changes` or `--comment`, with `--body "..."`, records a review (Lesson [7.4](../m07-team-practices/7-4-code-reviews.md)).
- `gh pr merge 12 --squash --delete-branch` merges with the method you choose (`--merge`, `--squash` or `--rebase`) and removes the branch. `--auto` waits until the required checks pass. Merging is a decision about shared state: your repository's rules still apply, and `--admin` (to skip them) is not for everyday use.

**Output as data.** By default `gh` prints a table for people. Add **`--json`** with a list of field names and it prints JSON instead; run `--json` alone to see the fields that command offers. Add **`--jq`** with an expression to pick from it (the same query language as the `jq` tool, built into `gh`, so you do not need to install `jq`), or **`--template`** to format with a Go template. For example, `gh pr list --json number,title,author --jq '.[] | "#\(.number) \(.title)"'` prints one line per pull request.

**`gh pr list` shows 30 by default.** The `--limit` flag raises it. A script that forgets this silently looks at the first page only.

**Mistakes to avoid.** `gh` acts on GitHub at once: a created issue, a merged pull request and a deleted branch are not a "dry run". Read the command twice, and try new commands in the sandbox.

## 2 · Why it matters

- **Fewer steps for daily work.** Create, check out, review and merge without changing windows.
- **The same command works for you and for a script.** What you type once becomes a line in a file.
- **`--json` turns a screen into data.** A list of pull requests becomes something you can filter, count and report on.
- **You see what GitHub is doing.** `pull/12/head` explains how a pull request is stored, which helps when something odd happens.

## 3 · Try it

Twenty minutes in `~/git-practice/gh-lab` (built in Lesson 12.1). Steps 1 to 3 work offline on a saved `gh pr list --json` file. Step 4 is optional and uses your own `practice-sandbox`. If you have `jq`, you can use it instead of `node -e`; the idea is the same.

1. Look at one pull request the way `--json` shows it:

```bash
cd ~/git-practice/gh-lab
node -e '
const prs = JSON.parse(require("node:fs").readFileSync("sample/prs.json", "utf8"));
console.log(JSON.stringify(prs[0], null, 2));
console.log(prs.length + " pull requests");
'
```

2. Keep only the pull requests of `sam-example` and save them, one per line:

```bash
mkdir -p out
node -e '
const prs = JSON.parse(require("node:fs").readFileSync("sample/prs.json", "utf8"));
for (const p of prs) if (p.author.login === "sam-example") console.log("#" + p.number, p.title);
' > out/sam-prs.txt
cat out/sam-prs.txt
```

3. Make a short summary of all six as JSON. The author becomes just a name, and an empty decision becomes `NONE`:

```bash
node -e '
const prs = JSON.parse(require("node:fs").readFileSync("sample/prs.json", "utf8"));
const rows = prs.map((p) => ({ number: p.number, title: p.title, author: p.author.login, decision: p.reviewDecision || "NONE" }));
console.log(JSON.stringify(rows, null, 2));
' > out/review-summary.json
head -8 out/review-summary.json
```

4. Optional, online, in your sandbox. Pick a folder outside `gh-lab`:

```bash
gh repo clone practice-sandbox ~/git-practice/sandbox-gh
cd ~/git-practice/sandbox-gh
git switch -c gh-practice
echo "Made with gh" >> gh-practice.md
git add gh-practice.md
git commit -m "Add a gh practice note"
gh pr create --fill --draft
gh pr view --web
gh pr status
gh pr merge --squash --delete-branch
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 12.2`. It reads `out/sam-prs.txt` and `out/review-summary.json` in `gh-lab` and checks their content against the sample file. The Check it card in the reading part tests the Git half of `gh pr checkout`.

**What you should see:** (1) A JSON object with `number`, `title`, an `author` object (with `login`), `createdAt`, `isDraft`, `reviewDecision`, `url` and a list of `labels`, then `6 pull requests`. (2) Two lines: `#41 Add opening hours page` and `#43 WIP: new menu layout`. (3) The first lines of a JSON list start with `[`, then `"number": 41`, `"title"`, `"author": "sam-example"` and `"decision": "REVIEW_REQUIRED"`. (4) `gh repo clone` prints nothing much; `gh pr create` prints the new pull request's address; `gh pr status` lists it under your pull requests; `gh pr merge` asks you to confirm in a terminal, then says the pull request was squashed and merged and the branch deleted.

## 4 · In your repo

Read-only commands, run from a clone of your work repository once you are signed in:

```bash
gh repo view
gh pr list --limit 5
gh pr status
gh issue list --limit 5
```

- Do the commands find the right repository? If not, check `git remote -v`.
- Which of your daily clicks on github.com could be one `gh` command? Which should stay in the browser, such as reading a long review?
- Does anyone merge from the command line? Make sure your branch rules still apply to everyone.

Questions to bring to the team:

- Which `gh` commands do we all use, and do we want a short cheat sheet in the README?
- Do we allow `gh pr merge` from the terminal, or is merging done on the website?

## 5 · Check yourself

1. How do you point `gh` at a repository when you are not inside its clone? **With `--repo OWNER/REPO` (or `-R`), or the `GH_REPO` variable.**
2. What does `gh pr checkout 12` do in Git terms? **It fetches `pull/12/head` into a local branch and switches to it, as `git fetch origin pull/12/head:pr-12` and `git switch pr-12` would.**
3. How do you get a list of pull requests as data? **Add `--json` with field names, and `--jq` or `--template` to shape it.**
4. Why can a script miss pull requests with plain `gh pr list`? **It shows only the first 30 by default; use `--limit`.**
5. What does `gh pr merge --auto` do? **It waits until the required checks pass, then merges.**

## 6 · Playbook note

In section 12 of your team Git playbook, write one line: which `gh` commands are normal for us (for example `gh pr create` and `gh pr checkout`), and may anyone merge with `gh pr merge`? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- GitHub CLI manual (cli.github.com/manual): `gh repo`, `gh issue` and `gh pr` pages, and `gh help formatting`.
- Local `gh pr list --help`, `gh pr create --help`, `gh pr merge --help` and `gh pr checkout --help` (the flags named here).
- GitHub Docs: "Checking out pull requests locally".
- roadmap.sh, "Git and GitHub": the topic name "GitHub CLI" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a restaurant order. You can walk to the counter and point at the menu. Or you can phone the same order in, in one sentence. The kitchen is the same. GH is the phone call.

Most GH commands are a noun and a verb. GH pr create. GH issue list. GH repo view. Inside a clone, GH finds the repository from your Git remote. Outside, you add dash dash repo, then owner slash repo.

[ pause ]

For repositories: gh repo clone is git clone with the address worked out. Gh repo create makes a new repository, private is the safe choice, and with source dot and push, it connects the folder you are in.

For issues: list, create, view. Title, body and labels go in flags.

And for pull requests, this is where you save the most clicks. Gh pr create opens one from your branch. Dash dash fill takes the title from your commits. Dash dash draft opens it as a draft. Gh pr checkout twelve gives you a local branch with the code of pull request twelve. Under the hood, that's a git fetch of pull slash twelve slash head, then a git switch. GitHub keeps every pull request at that name.

[ pause ]

Then review: approve, request changes or comment. And merge: squash, merge or rebase, with delete branch. Add auto, and it merges when the required checks pass. Your repository rules still apply.

Now the part that matters for automation. Add dash dash json with field names, and GH prints data instead of a table. Add dash dash jq, and you pick what you need. You don't have to install jq: it is built in.

One trap. Gh pr list shows thirty items by default. A script that forgets the limit looks at the first page only.

[ pause ]

Try it on saved sample data first: look at one pull request as JSON, keep only one author's, and write a small summary. Then, if you like, do the full round trip in your sandbox.

</details>
