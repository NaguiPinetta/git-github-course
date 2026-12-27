# Lesson 6.2 · Issues

**Covers:** what an **issue** is and what makes a good one; assignees; linking issues and pull requests with closing keywords such as `Fixes #12`; task lists; sub-issues and issue types (in general terms); issue templates and **issue forms** in `.github/ISSUE_TEMPLATE/` with a `config.yml`. **Does not cover:** labels (Lesson [6.3](6-3-labels.md)), pull requests (Lesson [6.4](6-4-pull-requests.md)), Discussions as the place for questions (Lesson [6.7](6-7-github-discussions.md)) or Projects boards that collect issues (Module [8](../m08-teams-organizations-and-projects/8-4-planning-with-github-projects.md)).

## 1 · The idea

An **issue** is a numbered page in a repository for one thing that needs attention: a bug, a task, a question about the work, an idea. It has a title, a description, a conversation and a state: open or closed. Think of a to-do card pinned to the repository, which everyone can read, comment on and link to. The number is permanent and shared by issues and pull requests: after issue `#1`, the next pull request is `#2`.

**A good issue** lets a stranger act on it without asking you anything. The recipe:

- **A title that says the problem,** not the feeling: "Save button gives a blank page on Safari", not "It's broken".
- **What happened, what you expected, and the steps** to make it happen again, for a bug.
- **The facts that matter:** the version or commit, the browser or system, the exact error text pasted between triple backticks. Never paste passwords or tokens: issues are visible to everyone who can see the repository.
- **One problem per issue.** Two problems can have two owners and two end dates.

**Assignees** are the people responsible for an issue. Assign yourself to say "I am on it". An issue can have several assignees, but one name is clearer than three.

**Linking.** Type `#12` anywhere in an issue, comment, commit message or pull request, and GitHub turns it into a link to item 12, which in turn shows a "mentioned in" note on its own page. A **closing keyword** goes further. If a pull request's description (or a commit message that reaches the default branch) contains `Fixes #12`, `Closes #12` or `Resolves #12`, GitHub closes issue 12 automatically when the pull request is merged. For an issue in another repository, write `Fixes owner/repo#12`. Each issue needs its own keyword: `Fixes #1, #2` closes only the first, so write `Fixes #1, fixes #2`.

**Task lists.** In the description, write `- [ ] first step` and `- [x] done step` (Lesson [5.3](../m05-github-essentials/5-3-markdown-on-github.md)). GitHub shows a progress count such as "2 of 5" beside the issue in lists. If one step grows large, you can turn it into its own issue.

**Sub-issues and issue types.** As of December 2026 GitHub also lets you break an issue into **sub-issues**, which show the parent's progress, and lets organizations define **issue types** such as Bug, Task or Feature, which can be used next to labels. Which of these you see depends on the plan and on what your organization switched on, so check your repository before you build a habit on them.

**Templates and forms.** Without help, people start from a blank box and leave out what you need. Put files in a folder named `.github/ISSUE_TEMPLATE/` in your repository, and GitHub offers them on the "new issue" page. There are two kinds:

- A **Markdown template** is a `.md` file whose text prefills the box.
- An **issue form** is a `.yml` file (YAML, a plain-text format for structured data) that shows real fields: text boxes, a drop-down, check boxes. Fields can be marked required, and the answers are assembled into a tidy Markdown issue.

An issue form looks like this:

```yaml
name: Bug report
description: Something does not work as it should
labels: ["bug"]
body:
  - type: textarea
    id: what-happened
    attributes:
      label: What happened?
    validations:
      required: true
```

`name` and `description` are what people see in the chooser. `labels` are added to every issue made from the form, and **the labels must already exist** in the repository (Lesson [6.3](6-3-labels.md)). Each entry under `body` is a field with a `type` (`markdown` for plain text, `textarea`, `input`, `dropdown` or `checkboxes`) and `attributes`. In YAML, indentation is part of the meaning, and it must be spaces, never tabs.

A second file in the same folder, `config.yml`, shapes the chooser itself:

```yaml
blank_issues_enabled: false
contact_links:
  - name: Ask a question
    url: https://example.com/help
    about: Questions go here, not in issues.
```

`blank_issues_enabled: false` removes the "open a blank issue" choice, so everyone uses a form. `contact_links` adds choices that lead elsewhere, for example to Discussions or a security contact. The files only take effect once they are on the repository's **default branch**.

## 2 · Why it matters

- **An issue turns a chat message into a tracked piece of work.** It has a number, an owner and a history that outlives the conversation.
- **A good report saves a round trip.** Most "can you tell me more?" questions can be answered by a form that asked first.
- **Closing keywords keep the board honest.** The issue closes when the fix merges, not when someone remembers.
- **A form is a team decision written as a file.** What we need in a bug report is no longer a matter of memory.

## 3 · Try it

Twenty minutes in your own `practice-sandbox` repository (Lesson [5.5](../m05-github-essentials/5-5-creating-repositories-private-and-public.md)), which lives in `~/git-practice/practice-sandbox` and on your GitHub account.

1. Start on `main`, up to date:

```bash
cd ~/git-practice/practice-sandbox
git switch main
git pull
```

2. Write the form and the chooser settings. Replace `<your-username>` in the second file with your GitHub user name:

```bash
mkdir -p .github/ISSUE_TEMPLATE
cat > .github/ISSUE_TEMPLATE/bug-report.yml <<'EOF'
name: Bug report
description: Something does not work as it should
labels: ["bug"]
body:
  - type: textarea
    id: what-happened
    attributes:
      label: What happened?
      description: What did you do, what did you expect, and what did you see?
    validations:
      required: true
  - type: dropdown
    id: severity
    attributes:
      label: How much does it get in the way?
      options:
        - Annoying, but there is a workaround
        - Blocks my work
EOF
cat > .github/ISSUE_TEMPLATE/config.yml <<'EOF'
blank_issues_enabled: true
contact_links:
  - name: Ask a question
    url: https://github.com/<your-username>/practice-sandbox/discussions
    about: Questions go to Discussions, not issues.
EOF
```

3. Commit and push. (In your own sandbox, committing to `main` is fine. At work you would use a pull request.)

```bash
git add .github
git commit -m "Add bug report form and issue chooser settings"
git push
```

4. **On GitHub, in your browser:** open the repository's Issues area and start a new issue. You should see the chooser with your form. Open it, fill it in and submit it. Then create a second issue titled "Add a pull request template", with a short description and a task list of two steps. Note its number: Lesson [6.4](6-4-pull-requests.md) closes it with a pull request.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 6.2`. It reads only your repository: `bug-report.yml` is committed and is a valid issue form with a required field, `config.yml` is valid YAML and sets `blank_issues_enabled`, and the commit is pushed. It cannot see GitHub's chooser, so look at that yourself in step 4. Use the Check it card to test a form while you edit it.

**What you should see:** (1) No output from `git switch` if you are already on `main` (it may say `Already on 'main'`), and `Already up to date.` from `git pull`. (2) No output. (3) `git add` prints nothing. The commit prints `[main a1b2c3d] Add bug report form and issue chooser settings` (your ID differs), ` 2 files changed, 23 insertions(+)` and two `create mode` lines. The push prints a line such as `   55ecba9..4742181  main -> main` (your IDs differ). (4) The chooser lists "Bug report" and "Ask a question". The form shows a required box and a drop-down. The submitted issue carries the label `bug`, because that label is among GitHub's defaults. The second issue shows "0 of 2" task progress.

If the chooser does not show your form: the files are not on the default branch yet (push again), or the folder name is wrong (it must be exactly `.github/ISSUE_TEMPLATE`), or the YAML has a mistake, in which case GitHub shows an error for that file instead of the form.

## 4 · In your repo

Read only first. Adding issue forms at work changes how everybody reports problems, so agree first.

- Open your repository's Issues area. Is it switched on? How do issues start: from a blank box or from a template?
- Read ten closed issues. Which of them could someone act on without asking questions, and what did the good ones have in common?
- Do your pull requests use closing keywords? Search recent merged pull requests for `Fixes #`.

Questions to bring to the team:

- What must every bug report contain? (Those answers become the form's fields.)
- Do we want to turn off blank issues, and where should questions go instead?
- Do we use sub-issues or issue types, or only labels and task lists?

## 5 · Check yourself

1. What does `Fixes #12` do in a pull request description? **When the pull request is merged into the default branch, GitHub closes issue 12 automatically.**
2. Where do issue forms live, and in what format? **In `.github/ISSUE_TEMPLATE/`, as `.yml` files; `config.yml` in the same folder shapes the chooser.**
3. A form says `labels: ["bug"]` but no such label exists. What happens? **The label is not added, so create the label first.**
4. What does `blank_issues_enabled: false` do? **It removes the blank-issue choice, so everyone must pick a form or a contact link.**
5. Why one problem per issue? **Each problem can then have its own owner, discussion and closing date.**

## 6 · Playbook note

In section 6 of your team Git playbook, add a row "Bug report must contain": the three to five facts every bug report needs, in your own words. Mark it decided, guess (?) or open. These become the fields of your issue form (the [kit](../../kit/issue-and-pr-templates.md) has a starter).

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About issues", "Linking a pull request to an issue", "Configuring issue templates for your repository" and "Syntax for issue forms" (check the current pages).
- roadmap.sh, "Git and GitHub": topic names for issues (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

An issue is a numbered page in a repository for one thing that needs attention. A bug, a task, an idea. It has a title, a description, a conversation, and a state: open or closed. Think of a card pinned to the repository, which everyone can read and link to.

What makes a good issue? One that a stranger can act on without asking you anything. A title that names the problem. What happened, what you expected, and the steps to make it happen again. The version, the system, the exact error text. Never a password. And one problem per issue.

[ pause ]

Linking. Type hash and a number, and GitHub makes a link. Better: in a pull request description, write Fixes hash twelve. When that pull request is merged, issue twelve closes by itself. Each issue needs its own keyword, so write fixes twice if you fix two.

Task lists are lines starting with dash, space, bracket, space, bracket. GitHub counts the ticks and shows the progress.

As of December 2026, GitHub also has sub-issues and issue types. What you see depends on your plan and your organization's settings, so look before you build a habit on them.

[ pause ]

Now the best trick. People who start from a blank box leave things out. So put files in a folder called dot github, slash ISSUE underscore TEMPLATE. A Markdown file prefills the box. A YAML file makes a real form, with text boxes, a drop-down and check boxes, and fields you can mark required. A second file, config dot yml, controls the chooser: you can turn off blank issues and add links, for example to Discussions.

Two warnings. The files only work on the default branch. And labels named in a form must already exist.

Try it now. In your sandbox, write the bug report form and the config file, push, and open the new-issue page. Then write a second issue, with a task list, that we will close with a pull request in the next lesson.

[ pause ]

At work, the real work is the question: what must every bug report contain? Ask your team, write the answer down, and the form almost writes itself.

</details>
