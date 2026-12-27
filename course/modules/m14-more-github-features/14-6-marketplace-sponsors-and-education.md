# Lesson 14.6 · Marketplace, Sponsors and Education

**Covers:** the GitHub Marketplace as a place to find actions and apps; how to judge a listing before you use it; GitHub Sponsors and the `FUNDING.yml` file; GitHub Education and GitHub Skills courses; a short tool-review note you can reuse. **Does not cover:** choosing and pinning third-party actions in workflows (Lesson [11.7](../m11-github-actions/11-7-workflow-status-and-marketplace-actions.md)), how GitHub Apps and OAuth apps get access (Lesson [12.5](../m12-github-cli-api-and-apps/12-5-github-apps-and-oauth-apps.md)), the security features of the repository (Lesson [14.1](14-1-security-features.md)), or prices and plans, which change and are not taught here.

## 1 · The idea

A town has a market square where stalls sell tools, a way to give a tip to the people who make the free things you use every day, and a school with open classrooms. GitHub has all three. None of them is needed to use Git, but each can save your team time, if you use it with care.

**The Marketplace.** The GitHub Marketplace is a catalogue of tools that other people and companies built for GitHub. Two kinds matter most:

- **Actions**: reusable steps for your workflows (Module [11](../m11-github-actions/README.md)). You use them with a `uses:` line.
- **Apps**: programs that connect to your repositories or organization, for example to review code, track work or report on tests. GitHub Apps and OAuth apps differ in how they get access (Lesson [12.5](../m12-github-cli-api-and-apps/12-5-github-apps-and-oauth-apps.md)).

Some listings are free and some are paid; paid ones are bought through GitHub. The point is the same either way: **a listing is not a review**. Anyone can publish, and an app or action you add runs with access to your code, and sometimes your secrets.

**Before you add one, read:**

- **Who publishes it.** A "verified creator" badge means GitHub confirmed the publisher's identity. It does not mean the code is safe.
- **What access it asks for.** For an app, the list of permissions at install time. For an action, the permissions and secrets your workflow gives it. Ask for the least that works.
- **Where the source is,** and when it last changed. Open source you can read is better than a black box.
- **Which repositories it may reach.** Choose **selected repositories**, not "all repositories", when GitHub offers the choice.
- **Who in your organization approves it.** Owners can require approval for apps and limit which actions may run.

**GitHub Sponsors.** Much of the software you use is kept alive by a few volunteers. **GitHub Sponsors** lets people and companies support maintainers and organizations with regular or one-off payments. A repository shows a **Sponsor** button when it has a small file, `.github/FUNDING.yml`, that names where to give:

```yaml
github: [example-user]
```

Companies can sponsor the projects they depend on; if yours wants to, ask who handles that, because it usually belongs under your company's purchasing rules, not a personal card. If you maintain something useful, you can set up your own page.

**GitHub Education and GitHub Skills.** **GitHub Education** is a set of programmes for students, teachers and schools, including tools and benefits for eligible people and classroom tools for teachers, such as GitHub Classroom. Eligibility and offers change; read the Education page rather than trusting a list in a course.

**GitHub Skills** is a library of short, hands-on courses. Each one runs inside a repository you create from a template, and a workflow checks your work and leaves feedback as you go. They are a good next step for a teammate who wants to practise a feature from this module, for example Pages, Actions or code review, at their own pace.

## 2 · Why it matters

- **A tool you add can read your code.** A few minutes of reading a listing is cheap insurance.
- **Least access is a habit,** the same one as the token permissions of Lesson [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md).
- **Your product stands on other people's work.** Sponsoring is a way to keep it alive.
- **Practice courses exist.** Pointing a colleague to one takes a minute.

## 3 · Try it

Fifteen minutes, in your browser and a practice folder. You change nothing on GitHub: you only read.

1. **On GitHub:** open the Marketplace (from the main menu, or search "GitHub Marketplace"). Switch to the Actions list, and pick any action your team might use, for example one for setting up a language. Open its listing.
2. **On the listing,** find: the publisher and the verified badge, the link to its source repository, the latest version and when it changed, and what the action says it does. Open the source repository and look at its `action.yml`: which inputs does it take?
3. Write your review in a new practice repository, using the template below:

```bash
cd ~/git-practice
git init tool-review
cd tool-review
cat > tool-review.md <<'EOF'
# Tool review: <name of the action or app>

## What it does

One or two sentences, in your own words.

## Who publishes it

Publisher, verified or not, link to the source, date of the last change.

## What it can reach

Which repositories, which permissions, and whether it runs your code or reads it.

## Decision

Approved, approved with conditions, or not approved, with the name of the person who decided.
EOF
git add tool-review.md
git commit -m "Add a tool review template"
```

4. Replace the placeholder text in `tool-review.md` with what you found (an editor is fine), then commit the filled-in note:

```bash
git commit -am "Review one Marketplace action"
```

5. **On GitHub:** open a project you rely on and look for the Sponsor button on its front page. Then open the GitHub Skills page and pick one course you would suggest to a colleague.

Use the Check it card after this one.

**What you should see:** (1) The Marketplace with a list of actions. (2) A listing with the publisher, a link to the repository, a version, and in `action.yml` a list of `inputs`. (3) `[main (root-commit) a1b2c3d] Add a tool review template` and `1 file changed`; your hash differs. (4) `[main a1b2c3d] Review one Marketplace action`. (5) Some projects show a Sponsor button, many do not; that is normal.

## 4 · In your repo

Read-only first.

```bash
git grep -n 'uses:' -- .github/workflows | grep -v 'actions/'
```

- That prints every workflow line that uses an action not published by GitHub's own `actions/` group. For each one, who publishes it, and is it pinned to a full commit SHA (Lesson [11.7](../m11-github-actions/11-7-workflow-status-and-marketplace-actions.md))?
- In the organization's settings (if you may see them), look at the installed GitHub Apps and OAuth apps. Which repositories can each reach? Does anyone still use all of them?
- Does your project use open-source packages that your company could sponsor? Who would decide?

Removing an app or limiting actions affects everyone's workflows: agree with your team first. Questions to bring to the team:

- Who approves a new app or third-party action, and where do we write down the decision?
- Which apps and actions have access to all repositories, and do they need it?
- Do we want to sponsor a project we depend on, and which learning resources do we recommend to new colleagues?

## 5 · Check yourself

1. What does a "verified creator" badge on a Marketplace listing tell you? **That GitHub confirmed who publishes it, not that the code is safe.**
2. Name two things to read before adding an app or action. **The publisher, the permissions it asks for, the source, the date of the last change, or which repositories it may reach.**
3. Which install choice limits an app's reach? **Selecting specific repositories instead of all repositories.**
4. What file makes a Sponsor button appear on a repository? **`.github/FUNDING.yml`.**
5. What is GitHub Skills? **Short, hands-on courses that run in a repository you create from a template, with a workflow giving feedback.**

## 6 · Playbook note

In section 14 of your team Git playbook, write one line: who approves a new Marketplace app or third-party action, and which learning resources do we recommend (for example GitHub Skills)? Mark it decided, guess (?) or open, and name who to ask.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs, "GitHub Marketplace", "GitHub Sponsors" and "Displaying a sponsor button in your repository".
- GitHub Education and GitHub Skills (the official pages of both, for current offers and the list of courses).
- roadmap.sh, "Git and GitHub": topic names "GitHub Marketplace", "GitHub Sponsors" and "GitHub Education" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A town has a market square where stalls sell tools. It has a way to give a tip to the people who make the free things you use every day. And it has a school with open classrooms. GitHub has all three.

The Marketplace is the square. It lists actions, reusable steps for your workflows, and apps, programs that connect to your repositories. Some are free, some are paid. But a listing is not a review. Anything you add runs with access to your code, and sometimes your secrets.

So read before you add. Who publishes it? A verified badge means GitHub knows who, not that the code is safe. What access does it ask for? Where's the source, and when did it last change? And choose selected repositories, not all of them.

[ pause ]

GitHub Sponsors lets people and companies support maintainers. A small file, dot github slash FUNDING dot yml, puts a Sponsor button on your repo. If your company wants to sponsor something it depends on, ask who handles that.

And for learning: GitHub Education has programmes for students and teachers. GitHub Skills has short, hands-on courses. Each runs in a repository you make from a template, and a workflow checks your work as you go.

In the practice repo you'll review one Marketplace action with a small template: what it does, who publishes it, what it can reach, and your decision.

</details>
