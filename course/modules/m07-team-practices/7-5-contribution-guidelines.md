# Lesson 7.5 · Contribution guidelines

**Covers:** `CONTRIBUTING.md`, the file that tells people how to work with your repository, and where GitHub shows it; `CODE_OF_CONDUCT.md` and `SUPPORT.md`; the `.github` folder; community health files and the Community Standards checklist. **Does not cover:** the content of `SECURITY.md` and the other security settings (Lesson [14.1](../m14-more-github-features/14-1-security-features.md)), the README (Lesson [5.6](../m05-github-essentials/5-6-the-project-readme.md)), issue forms and the pull request template (Module [6](../m06-collaborating-on-github/README.md)), or code owners (Lesson [8.3](../m08-teams-organizations-and-projects/8-3-teams-and-code-owners.md)).

## 1 · The idea

Think of the sheet pinned inside the door of a shared kitchen: where the cups go, who empties the bin, who to ask if the oven breaks. Nobody reads it for fun, but a new person who finds it saves everyone a day of questions.

A **contributing guide** is that sheet for a repository. It is a Markdown file, `CONTRIBUTING.md`, that tells a newcomer how a change gets in. Lessons 7.1 to 7.4 gave you the rules; this lesson writes them down in one place a person can find.

**What goes in it.** Keep it short and practical. A useful guide has these sections:

- **Ways to contribute:** issues, fixes, documentation, questions.
- **Set up:** how to get the project running on a computer.
- **Branches:** the naming pattern (Lesson [7.2](7-2-branch-naming.md)).
- **Commit messages:** the rule (Lesson [7.1](7-1-commit-messages.md)).
- **Pull requests:** size, description, linked issue (Lesson [7.3](7-3-pull-request-guidelines.md)).
- **Code review:** response time, who approves, what `nit:` means (Lesson [7.4](7-4-code-reviews.md)).
- **Getting help:** where to ask.

Link to longer documents instead of copying them. Write for a person on their first day.

**Where GitHub shows it.** GitHub looks for `CONTRIBUTING.md` in the repository's root folder, in a `docs` folder or in the `.github` folder. When it finds one, GitHub links to it from the page where a person opens a new issue or a new pull request, and from the repository's Community Standards page (in the Insights area). So the people who most need it see it at the right moment.

**Other community health files.** GitHub recognises a small set of files by name:

- `CODE_OF_CONDUCT.md`: how people are expected to behave, and how to report a problem. Many projects adopt a published, well-known code of conduct text instead of writing their own; read it first and make sure your team agrees with it. Give a real contact to report to.
- `SECURITY.md`: how to report a vulnerability privately (Lesson [14.1](../m14-more-github-features/14-1-security-features.md)).
- `SUPPORT.md`: where to ask for help, so questions do not arrive as bug reports.
- Also a license file and the issue and pull request templates (Module [6](../m06-collaborating-on-github/README.md)).

**The `.github` folder.** A folder named `.github` at the top of a repository holds files that GitHub reads: workflows (Module [11](../m11-github-actions/README.md)), issue forms, the pull request template, `CODEOWNERS` and the community health files above. Putting the community files there keeps the root of the repository tidy. A guide in the root is also fine; pick one place.

**One set for many repositories.** An organization can make a public repository named `.github` and put default community health files in it. They apply to every repository in the organization that has no file of its own. A repository's own file wins.

## 2 · Why it matters

- **A newcomer can start without asking.** Setup and rules are written, not told.
- **Reviewers stop repeating themselves.** "Please follow our commit rule" becomes "see CONTRIBUTING.md".
- **People see the rules at the right moment.** GitHub shows the guide when they open an issue or pull request.
- **A written code of conduct and support path set expectations early**, before a problem happens.

## 3 · Try it

Fifteen minutes, in your practice folder. You will write a short guide and the files around it.

1. Make a repository:

```bash
cd ~/git-practice
git init contributing
cd contributing
echo "# Cafe site" > README.md
git add README.md
git commit -m "Add README"
```

2. Write the guide, one section at a time. Each `printf` adds a few lines to `CONTRIBUTING.md` (in a real guide you would type it in your editor):

```bash
printf '# Contributing to the cafe site\n\nThank you for helping. This page says how we work.\n\n' > CONTRIBUTING.md
printf '## Ways to contribute\n- Report a problem or an idea as an issue.\n- Fix a bug or improve the text with a pull request.\n\n' >> CONTRIBUTING.md
printf '## Set up\nClone the repository and open index.html in a browser. There is nothing to install.\n\n' >> CONTRIBUTING.md
printf '## Branches\nBranch from main. Name it type/issue-number-short-description, for example fix/57-price-typo.\n\n' >> CONTRIBUTING.md
printf '## Commit messages\nUse the imperative, about 50 characters, no full stop, for example "fix: correct the lunch time". Explain why in the body.\n\n' >> CONTRIBUTING.md
printf '## Pull requests\nKeep it small and about one thing. Say what changed, why, and how to test it. Link the issue with Closes #number.\n\n' >> CONTRIBUTING.md
printf '## Code review\nExpect a first answer within one working day. Comments marked nit: do not block the merge.\n\n' >> CONTRIBUTING.md
printf '## Getting help\nAsk in the team chat, or open an issue with the label question.\n\n' >> CONTRIBUTING.md
printf '## Conduct and security\nBe kind: see [CODE_OF_CONDUCT.md](.github/CODE_OF_CONDUCT.md).\n' >> CONTRIBUTING.md
```

3. Add the files that live in the `.github` folder:

```bash
mkdir .github
printf '# Code of conduct\n\nBe kind and patient. Disagree about the work, never about the person.\nTo report a problem, write to conduct@example.com.\n' > .github/CODE_OF_CONDUCT.md
printf '# Getting help\n\nQuestions about using the site: open an issue with the label question.\n' > .github/SUPPORT.md
```

4. Commit them, using the rule from Lesson [7.1](7-1-commit-messages.md):

```bash
git add CONTRIBUTING.md .github
git commit -m "docs: add the contributing guide"
git status --short
git ls-files
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 7.5`. It looks at `~/git-practice/contributing`: `CONTRIBUTING.md` is committed with the sections Branches, Commit messages, Pull requests, Code review and Getting help, has no `[FILL IN` placeholders left, and `.github/CODE_OF_CONDUCT.md` is committed too.

**What you should see:** (1) `Initialized empty Git repository` and a first commit. (2) No output. (3) No output; `ls -a` would show the `.github` folder. (4) A line such as `[main d8342c2] docs: add the contributing guide`, then `3 files changed, 35 insertions(+)` and three `create mode` lines (your ID differs). `git status --short` prints nothing, and `git ls-files` lists `.github/CODE_OF_CONDUCT.md`, `.github/SUPPORT.md`, `CONTRIBUTING.md` and `README.md`.

## 4 · In your repo

Look for what exists. These commands only read.

```bash
git ls-files | grep -i -E "contributing|conduct|security|support|^\.github/"
```

- Is there a `CONTRIBUTING.md`? When was it last changed (`git log -1 --format=%cd -- CONTRIBUTING.md`)? Does it match how the team really works?
- On GitHub, open the repository's Insights, then Community Standards. Which items are green and which are missing?
- Does your organization have a `.github` repository with defaults?

Questions to bring to the team:

- Where does our guide live (root, `docs` or `.github`), and who keeps it current?
- Which code of conduct do we adopt, and who receives reports?
- Do we need `SUPPORT.md` to keep questions out of the issue list?

The template for the work repository is in the [contributing guide and review checklist](../../kit/contributing-and-review.md) kit page; its file is [`CONTRIBUTING.md`](../../kit/files/CONTRIBUTING.md).

## 5 · Check yourself

1. What is `CONTRIBUTING.md` for? **It tells newcomers how a change gets into the repository: setup, branches, commits, pull requests, review and where to get help.**
2. Where does GitHub look for it? **In the root folder, in `docs`, or in the `.github` folder.**
3. When does GitHub show it to a person? **When they open a new issue or pull request, and on the Community Standards page.**
4. Name two other community health files. **For example `CODE_OF_CONDUCT.md`, `SECURITY.md` or `SUPPORT.md`.**
5. How can one organization give all its repositories the same defaults? **A public repository named `.github` holds default files that apply to repositories without their own.**

## 6 · Playbook note

In section 7 of your team Git playbook, write where the contributing guide lives, who keeps it current, and which other community files you will add (code of conduct, support, security). Mark each decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Setting guidelines for repository contributors", "Adding a code of conduct to your project", "Adding support resources to your project" and "Creating a default community health file".
- Open Source Guides (opensource.guide): "Starting an Open Source Project", on contributing guides and codes of conduct.
- roadmap.sh, "Git and GitHub": topic name "Contribution guidelines" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of the sheet pinned inside the door of a shared kitchen. Where the cups go. Who empties the bin. Who to ask when the oven breaks. Nobody reads it for fun, but a new person who finds it saves everyone a day of questions.

A contributing guide is that sheet for a repository. A Markdown file called CONTRIBUTING dot md.

Keep it short and practical. Ways to contribute. How to set up. Branch names. Commit messages. Pull requests. Code review. And where to get help. Link to longer documents instead of copying them, and write for a person on their first day.

[ pause ]

GitHub looks for the file in the root, in a docs folder, or in the dot github folder. When it finds one, it links to it right where a person opens a new issue or a new pull request, and on the Community Standards page. So the people who need it see it at the right moment.

Around it sit a few other files GitHub knows by name. CODE OF CONDUCT, how people behave and who to tell if they don't. SECURITY, how to report a vulnerability privately. SUPPORT, where to ask for help, so questions don't become bug reports.

The dot github folder holds all of these, plus workflows, templates and code owners. And an organization can make a public repository called dot github to give every repository the same defaults.

[ pause ]

Try it. Write a short guide in your practice repo, add a code of conduct and a support file, and commit them. Then look at your real repository. Is there a guide? When did anyone last change it?

</details>
