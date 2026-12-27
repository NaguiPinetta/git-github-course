# Lesson 7.7 · Wikis and CITATION files

**Covers:** the GitHub wiki: what it is, that it is a separate Git repository you can clone, and when a wiki is better or worse than documentation kept in the repository; `CITATION.cff`: what it is, the "Cite this repository" box, and a minimal valid file. **Does not cover:** the README (Lesson [5.6](../m05-github-essentials/5-6-the-project-readme.md)), Markdown syntax (Lesson [5.3](../m05-github-essentials/5-3-markdown-on-github.md)), publishing documentation as a website with GitHub Pages (Lesson [14.5](../m14-more-github-features/14-5-github-pages.md)), or the other community files (Lesson [7.5](7-5-contribution-guidelines.md)).

## 1 · The idea

Think of two places to keep a team's handbook. One is a shared notice board next to the workshop: anyone can walk up and add a card, and it is quick. The other is the binder that travels with each machine, updated whenever the machine changes. The board is fast and friendly. The binder always matches the machine in front of you.

**The GitHub wiki** is the notice board. It is a place for pages of documentation, attached to a repository, written in Markdown and edited in the browser. A repository's owner turns it on in the repository's Settings, and a Wiki tab appears. Pages have a sidebar and a footer, and a page named `Home` is the front page.

**A wiki is also a Git repository.** Behind the browser editor, every wiki is its own small repository, separate from the code. Once it has its first page, you can clone it with an address of this shape, where `OWNER` and `REPO` stand for your own:

```
https://github.com/OWNER/REPO.wiki.git
```

Then you edit the pages as ordinary Markdown files, commit and push, with everything you learned in Modules 1 and 3. Its history is a normal Git history. Who may edit it is a repository setting, so check it before you rely on the wiki.

**When a wiki fits, and when it does not.** Compare it with documentation kept as Markdown files in the repository itself (a `docs` folder, plus the README):

| | Wiki | Docs in the repository |
|---|---|---|
| Who can edit | Quick edits in the browser, no branch needed | Anyone through a pull request |
| Review | None: a change is live when saved | Reviewed like code (Lesson [7.4](7-4-code-reviews.md)) |
| Matches the code version | No: there is one current version | Yes: each branch and tag has its own docs |
| Checks and automation | Not part of the code's checks | Can be tested and linted in CI |
| Best for | Long-lived guides, meeting notes, onboarding, FAQs; people who do not use Git | Anything that must stay true to the code: set-up, API, rules |

A good split: **rules and anything tied to the code** (setup, commands, the contributing guide) live in the repository, reviewed with the code. **Soft, changing knowledge** (how we run the release call, links to tools, glossary) can live in the wiki. If you start with a wiki, say in the README where the wiki is.

**`CITATION.cff`** serves a different reader: someone who wants to credit your work in a paper or report. **CFF** stands for Citation File Format, a small file in YAML (the same plain syntax as GitHub workflows, in Module [11](../m11-github-actions/README.md)) that describes a project in a form tools understand. If a file named `CITATION.cff` is in the root of the repository, GitHub shows a **Cite this repository** link in the repository's sidebar, with the reference ready to copy in formats such as APA and BibTeX.

A minimal file needs four keys: `cff-version`, `message` (the text asking people to cite), `title` and `authors` (a list of people, each with `family-names` and `given-names`, or an organization with `name`). Useful extras are `version`, `date-released` (as `YYYY-MM-DD`), `license`, `repository-code` and `doi` if the work has one. YAML is strict about spaces: indent with spaces, never tabs. The project also publishes a validator tool, if you want a stricter check than the course gives you.

## 2 · Why it matters

- **Knowing where each kind of information lives saves searching.** A wiki for fast notes and the repository for what must match the code is a rule people can follow.
- **A wiki can drift out of date unnoticed**, because nothing reviews it and it is not tied to a version. Naming an owner for it helps.
- **A wiki is a Git repository, so you are not locked in.** You can clone it, back it up and search it with `grep`.
- **A citation file turns "how do I cite this?" into one click**, and credits the right people and version.

## 3 · Try it

Ten minutes, in your practice folder. There is no network step: you write the file, GitHub reads it later.

1. Make a repository with a README:

```bash
cd ~/git-practice
git init cite
cd cite
echo "# Cafe site" > README.md
git add README.md
git commit -m "Add README"
```

2. Write `CITATION.cff`. Copy the whole block; the names and the address are made up, so use your own team's details at work:

```bash
cat > CITATION.cff <<'CFF'
cff-version: 1.2.0
message: "If you use this site as a template, please cite it using these metadata."
title: "Cafe site"
authors:
  - family-names: Example
    given-names: Sam
version: 1.0.0
date-released: 2026-12-01
license: MIT
repository-code: "https://github.com/example-org/cafe-site"
CFF
```

3. Commit it:

```bash
git add CITATION.cff
git commit -m "docs: add the citation file"
git status --short
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 7.7`. It looks at `~/git-practice/cite`: `CITATION.cff` is committed, is valid YAML, and has `cff-version`, `message`, `title` and at least one author with a name.

**What you should see:** (1) `Initialized empty Git repository` and a first commit. (2) No output. (3) A line such as `[main a1b2c3d] docs: add the citation file`, then `1 file changed, 10 insertions(+)` and `create mode 100644 CITATION.cff`; your ID differs. `git status --short` prints nothing. On GitHub, once this file is on the default branch of a repository, a "Cite this repository" link appears in the sidebar.

## 4 · In your repo

Look first, read-only.

- Is the wiki turned on? In the repository's Settings, look at the Features area. If it is on, open the Wiki tab: how many pages, and who last edited them?
- Do wiki pages contradict the README or the code? Pick two and compare.
- Does anyone outside the team (a researcher, a customer) cite or reuse your work? Then a `CITATION.cff` is worth adding. If it is a private internal project, you may not need one.

Questions to bring to the team:

- What goes in the wiki, and what must live in the repository?
- Who owns the wiki, and who may edit it?
- Do we want a `CITATION.cff`, and who are the authors we list?

## 5 · Check yourself

1. What is a GitHub wiki? **A set of Markdown documentation pages attached to a repository, editable in the browser; it is stored as its own Git repository.**
2. How can you clone a wiki? **With its own address, `https://github.com/OWNER/REPO.wiki.git` (with your owner and repository names).**
3. Give one reason to keep documentation in the repository instead of the wiki. **It can be reviewed in pull requests, matches each version of the code and can be checked by automation.**
4. What does GitHub do with a `CITATION.cff` in the root of a repository? **It shows a "Cite this repository" link with the reference ready to copy, for example as APA or BibTeX.**
5. Which four keys must a minimal `CITATION.cff` have? **`cff-version`, `message`, `title` and `authors`.**

## 6 · Playbook note

In section 7 of your team Git playbook, write what lives in the wiki and what lives in the repository, who owns the wiki, and whether the repository needs a `CITATION.cff`. Mark each decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About wikis", "Adding or editing wiki pages" and "About CITATION files".
- The Citation File Format project (citation-file-format.github.io): the schema and guide for version 1.2.0.
- roadmap.sh, "Git and GitHub": topic names "Wikis" and "CITATION files" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Two places to keep a team's handbook. A notice board next to the workshop: anyone can walk up and add a card, and it's quick. Or a binder that travels with each machine, updated whenever the machine changes. The board is fast and friendly. The binder always matches the machine in front of you.

The GitHub wiki is the notice board. Documentation pages attached to a repository, in Markdown, edited in the browser. And here's the surprise: behind the browser, a wiki is its own Git repository. Once it has a first page, you can clone it with an address ending in dot wiki dot git, and edit the pages as ordinary files.

When does a wiki fit? For soft, changing knowledge: onboarding notes, meeting notes, a glossary, an FAQ, and for people who don't use Git. What does it lack? Review: a change is live when saved. And a version: it doesn't match each release of the code.

[ pause ]

So a good split is: anything tied to the code, setup, commands, rules, lives in the repository and is reviewed with the code. Soft knowledge can live in the wiki. Whichever you pick, tell people in the README where to look.

Now a different reader: someone who wants to cite your work. Put a file called CITATION dot cff in the root. CFF is Citation File Format, a small YAML file. It needs four things: cff version, a message, a title and authors. GitHub then shows a "Cite this repository" link in the sidebar, with the reference ready to copy.

[ pause ]

Try it. Write a minimal CITATION file in your practice repo and commit it. Then open the Settings of your real repository. Is the wiki on? Do its pages agree with the code?

</details>
