# Lesson 10.2 · GitHub Releases

**Covers:** a GitHub release as a tag plus notes and files; draft releases, pre-releases and the "latest" release; generated release notes and how to group them; writing release notes by hand for the people who use your project; the difference between release notes and a changelog; the steps for making a release by area of the GitHub page, and `gh release create` as a pointer. **Does not cover:** how tags work (Lesson [10.1](10-1-tags.md)), the `gh` command line in depth (Lesson [12.3](../m12-github-cli-api-and-apps/12-3-gh-in-automation.md)), building the files of a release with a workflow (Module [11](../m11-github-actions/11-1-workflows-and-yaml-syntax.md)), or choosing version numbers (Lesson [10.1](10-1-tags.md)).

## 1 · The idea

Think of a product in a shop. The product itself is the thing that does not change: version 1.2.0 is always the same. But it comes in a box with a label, a leaflet that says what is new, and sometimes extras such as a manual. The box is how people meet the product.

A **GitHub release** is that box. It is a page on GitHub built around a tag (Lesson [10.1](10-1-tags.md)). It adds:

- a **title** and **release notes**: text that says what changed, written for people;
- optional **files** (also called assets), such as a zip, an installer or a PDF. GitHub adds the source code as a zip and a tar.gz of the tagged commit for you;
- a place that people can follow: they can watch a repository for releases only.

The tag is the fact (these exact files). The release is the story around it. Git knows only the tag; the release lives on GitHub.

**Draft, pre-release, latest.** A release can be in different states:

- A **draft** is saved but not visible to the public. Use it to write the notes, attach files and have a colleague read them. Nothing is announced until you publish.
- A **pre-release** is published but marked "not production ready": a beta or release candidate such as `v1.3.0-rc.1`. People who follow your project see the label.
- The **latest release** is the one GitHub shows first and links as "Latest". By default GitHub picks it for you from the newest published release that is not a draft and not a pre-release. You can also choose it by hand when you publish.

**Generated release notes.** When you write a release, a button fills the notes for you. GitHub lists the pull requests merged since the previous release, who wrote them, and which contributors are new, and adds a link that compares the two tags. You can group the list by label (for example "Features" and "Bug fixes") by adding a small file, `.github/release.yml`, to the repository. A generated list is a good start, but it repeats pull request titles. It tells people *what was merged*, not always *what changes for them*. Many teams generate the list and then edit it.

**Release notes or changelog?** They are close cousins:

- A **changelog** is a file in the repository (often `CHANGELOG.md`) that lists every version, newest first, for anyone reading the code. It lives with the history and travels with every clone.
- **Release notes** belong to one release and are written for the people who use it. They can say "update before Friday" or "this needs a new setting". They live on GitHub.

A team can keep both, or write the notes once and paste them into both. Whichever you choose, write what a user notices (new, fixed, changed, removed, upgrade steps), not a list of every commit. Internal work such as "docs: add a README" or a refactor usually stays out.

**Steps, by area of the GitHub page.** The labels change from time to time, so look for these areas on the repository's main page:

1. In the right-hand column of the repository, find the **Releases** area and open it, then choose to draft a new release.
2. At the top, **choose a tag**. Pick one you have pushed. You can also type a new tag name and GitHub creates it when you publish, on the branch you choose; the tag then exists only on GitHub until you run `git fetch --tags`.
3. Fill in the **title** (often just the tag) and the **description**. Use the button that generates notes, or write them yourself.
4. Drop files into the **attach files** area if you have any.
5. Choose the state: tick the pre-release box, or the box that makes it the latest release. Then either save it as a **draft** or **publish**.

The command line does the same. `gh release create v1.2.0 --notes-file RELEASE_NOTES.md --draft` makes a draft from a notes file, and `--generate-notes` asks GitHub to write the list. You can read the options with `gh release create --help`. Lesson [12.3](../m12-github-cli-api-and-apps/12-3-gh-in-automation.md) uses it in a script. GitHub also has a setting that can lock a published release so its tag and files cannot be changed; check whether your organization uses it before you plan to fix a release afterwards.

## 2 · Why it matters

- **People find versions on the release page, not in the log.** Customers, testers and colleagues in other teams rarely run `git log`.
- **Notes turn a tag into something a user can act on.** "What do I need to do?" gets answered once, in one place.
- **Drafts let you review before you announce.** A mistake in a published release is seen at once, by everyone who watches the repository.
- **Writing for users is a different skill from committing.** A good commit message helps the next developer; a good release note helps the person who never opens the code.

## 3 · Try it

Twenty minutes: a local part in the release lab from Lesson [10.1](10-1-tags.md), then a GitHub part in your sandbox. If you no longer have `~/git-practice/release-lab/app` with the tags `v1.0.0`, `v1.1.0` and `v1.2.0`, redo Lesson 10.1 first.

1. In the lab, see what changed between the first release and the newest:

```bash
cd ~/git-practice/release-lab/app
git log --oneline v1.0.0..v1.2.0
git log --format="- %s" --grep="^feat" v1.0.0..v1.2.0
git log --format="- %s" --grep="^fix" v1.0.0..v1.2.0
```

2. Write release notes for people, not for developers. Leave out the `docs:` commit, and use plain words:

```bash
cat > RELEASE_NOTES.md <<'EOF'
# Version 1.2.0

## New
- Tea is on the menu.
- The opening hours page shows where to park.

## Fixed
- Bank holidays are now listed.

## Upgrade notes
Nothing to do: this release only changes the content pages.
EOF
```

3. Look at the file. It stays untracked on purpose: these notes go to GitHub, not into a commit.

```bash
git status --short
cat RELEASE_NOTES.md
```

4. On GitHub, in your `practice-sandbox` repository from Lesson [5.5](../m05-github-essentials/5-5-creating-repositories-private-and-public.md), draft a release. Go to the Releases area, then draft a new release. Type the tag `v1.2.0-sandbox`, choose to create it on publish, paste your notes into the description, tick the pre-release box, and **save it as a draft**. Then try the button that generates release notes and compare its list with yours. You do not need to publish.

5. Read how the command line would do it, without running it against GitHub:

```bash
gh release create --help
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 10.2`. It looks at `RELEASE_NOTES.md` in `~/git-practice/release-lab/app` (a title, a New and a Fixed section, and the user-facing changes named) and at your tags. The GitHub part cannot be checked from your computer; use the Check it cards in this lesson for typed answers.

**What you should see:** (1) four commits between the tags: parking, bank holidays, tea and the README (your commit IDs differ). The `feat` filter prints `- feat: add parking info` and `- feat: add tea to the menu`; the `fix` filter prints `- fix: list bank holidays`. (2) No output; the file is created. (3) `?? RELEASE_NOTES.md` (an untracked file) and the text you wrote. (4) A release page in the draft state, labelled as a pre-release, with your notes. The generated list may be short: a sandbox has few merged pull requests, so GitHub may show little more than a compare link. (5) The help text names `--draft`, `--generate-notes`, `--notes-file`, `--prerelease` and `--latest`.

## 4 · In your repo

Read-only first. Open the repository on GitHub and look at the Releases area.

- Does your repository have releases, or only tags? Is the newest one marked "Latest"? Are there drafts nobody finished?
- Open the newest release. Could a user who never saw the code tell what changed and what to do?
- Is there a `CHANGELOG.md`, a `.github/release.yml` or a release workflow (Module [11](../m11-github-actions/11-1-workflows-and-yaml-syntax.md))? Look at `git log -3 -- CHANGELOG.md`.

Making a release publishes something to others: agree with your team who may publish and who reads the draft first.

Questions to bring to the team:

- Who writes the release notes, and who reads them before they go out?
- Changelog file, release page or both? Which one is the source and which the copy?
- Which changes always appear in the notes (new, fixed, removed) and which never do (internal work)?
- When do we use a pre-release?

## 5 · Check yourself

1. What does a release add to a tag? **A title, release notes, optional files and a page people can follow.**
2. What is a draft release for? **Writing and reviewing notes and files before anyone sees them; it stays unannounced until you publish.**
3. Which releases can GitHub mark as "latest" by itself? **The newest published release that is not a draft and not a pre-release.**
4. How are release notes different from a changelog? **A changelog is a file in the repository covering all versions; release notes belong to one release and are written for the people who use it.**
5. Which commits usually stay out of release notes? **Internal work that a user does not notice, such as documentation, tests and refactors.**

## 6 · Playbook note

In section 10 of your team Git playbook, write the release rule: who writes and reviews the notes, whether you keep a changelog file as well, and when a release is a pre-release. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Managing releases in a repository" and "Automatically generated release notes" (including the `.github/release.yml` file).
- GitHub CLI manual: `gh release create` (checked with `gh release create --help`, gh 2.87).
- Semantic Versioning 2.0.0 (semver.org) for pre-release labels such as `-rc.1`.
- roadmap.sh, "Git and GitHub": topic name "Releases" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a product in a shop. The product is the thing that never changes: version one point two is always the same. But it comes in a box, with a label, a leaflet that says what's new, and sometimes extras, like a manual. The box is how people meet it.

A GitHub release is that box. It's a page built around a tag. You add a title, release notes, and optionally files, an installer, a zip, a PDF. GitHub adds the source code for you. The tag is the fact. The release is the story around it.

[ pause ]

A release has states. A draft is saved but invisible to the public. Use it to write the notes and have a colleague read them. A pre-release is published, but labelled not ready for production: a beta, a release candidate. And the latest release is the one GitHub shows first. By default it picks the newest published release that is not a draft and not a pre-release.

[ pause ]

GitHub can generate the notes. It lists the pull requests merged since the last release and the new contributors. That's a start, but it tells people what was merged, not always what changes for them. So read it, and edit.

And what's the difference from a changelog? A changelog is a file in your repository covering every version. Release notes belong to one release and speak to the people who use it. "Update before Friday." "This needs a new setting." Write what a user notices: new, fixed, changed, removed, upgrade steps. Leave out the internal work.

The steps, by area of the page: open Releases, choose a tag, fill in title and notes, attach files, pick pre-release or latest, then save as draft or publish. From the command line it's gh release create, with a notes file, and dash dash draft.

Try it now: write notes from the commits between two tags, and save a draft in your sandbox. Don't publish. Read it as a customer would.

</details>
