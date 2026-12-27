# Issue forms, labels and PR template

**Question it answers:** how do we ask for, sort and review work in a repository so that every issue and every pull request arrives with the facts a reviewer needs? Module 6 builds it. It lands in your work repository as `.github/ISSUE_TEMPLATE/` (two issue forms and a `config.yml`) and `.github/pull_request_template.md`, and its questions fill section 6 of the [team Git playbook](team-playbook.md). The label set is written down as `.github/labels.md` and created once on GitHub.

Copy the ready files from [`files/.github/`](files/.github/), then cut them down to what your team agreed. A form with fields nobody reads is worse than a short one. Mark every answer **decided**, **guess (?)** or **open**, and put a name next to every open item.

## The ready files

| File in your repository | What it does | Lesson |
|---|---|---|
| `.github/ISSUE_TEMPLATE/bug-report.yml` | A bug report form: what happened, steps, how bad, version, logs, two check boxes | [6.2](../modules/m06-collaborating-on-github/6-2-issues.md) |
| `.github/ISSUE_TEMPLATE/feature-request.yml` | A feature request form: the problem first, then the idea | [6.2](../modules/m06-collaborating-on-github/6-2-issues.md) |
| `.github/ISSUE_TEMPLATE/config.yml` | The new-issue chooser: no blank issues, links to Discussions and to a security contact | [6.2](../modules/m06-collaborating-on-github/6-2-issues.md) |
| `.github/pull_request_template.md` | The description every pull request starts from | [6.4](../modules/m06-collaborating-on-github/6-4-pull-requests.md) |
| `.github/labels.md` | The label set, written down (table below) | [6.3](../modules/m06-collaborating-on-github/6-3-labels.md) |

All of these only take effect on the repository's **default branch**. Put them in through a pull request. The forms add the labels `bug`, `enhancement` and `needs-triage`, and a label that does not exist is not added, so create the starter labels first.

Before you copy: in `config.yml`, replace `OWNER/REPOSITORY` with your repository, and replace the security link with your team's real reporting route (or delete that entry). If you do not use Discussions (Lesson [6.7](../modules/m06-collaborating-on-github/6-7-github-discussions.md)), delete the first link as well.

### `.github/ISSUE_TEMPLATE/bug-report.yml`

```yaml
name: Bug report
description: Something does not work as it should
title: "[Bug]: "
labels: ["bug", "needs-triage"]
body:
  - type: markdown
    attributes:
      value: |
        Thanks for taking the time to report this. Please search the open issues first, in case it is already known.
        Do not paste passwords, tokens or personal data here: issues can be read by everyone who can see the repository.
  - type: textarea
    id: what-happened
    attributes:
      label: What happened?
      description: Say what you did, what you expected and what you saw instead.
      placeholder: "I clicked Save and expected a message, but the page stayed blank."
    validations:
      required: true
  - type: textarea
    id: steps
    attributes:
      label: Steps to reproduce
      description: Numbered steps that make the problem happen, starting from a fresh start.
      value: |
        1.
        2.
        3.
    validations:
      required: true
  - type: dropdown
    id: severity
    attributes:
      label: How much does it get in the way?
      options:
        - Annoying, but there is a workaround
        - Blocks my work
        - Data is wrong or lost
    validations:
      required: true
  - type: input
    id: version
    attributes:
      label: Version or commit
      description: The release number, or the output of git rev-parse --short HEAD.
      placeholder: "for example 1.4.2 or a1b2c3d"
  - type: textarea
    id: logs
    attributes:
      label: Error messages or screenshots
      description: Paste text between triple backticks, or drag in a screenshot. Remove any secrets first.
      render: shell
  - type: checkboxes
    id: checks
    attributes:
      label: Before you send
      options:
        - label: I searched the existing issues and did not find this one.
          required: true
        - label: I removed passwords, tokens and personal data from this report.
          required: true
```

### `.github/ISSUE_TEMPLATE/feature-request.yml`

```yaml
name: Feature request
description: Suggest an improvement or a new capability
title: "[Feature]: "
labels: ["enhancement", "needs-triage"]
body:
  - type: markdown
    attributes:
      value: |
        Describe the problem first, then your idea. A clear problem is easier to agree on than a finished solution.
  - type: textarea
    id: problem
    attributes:
      label: What problem would this solve?
      description: Who is affected, how often, and what do they do today?
    validations:
      required: true
  - type: textarea
    id: proposal
    attributes:
      label: What would you like to happen?
      description: Your idea in a few sentences. Sketches and examples help.
    validations:
      required: true
  - type: textarea
    id: alternatives
    attributes:
      label: Other options you considered
      description: Other ways to solve it, including doing nothing.
  - type: dropdown
    id: who
    attributes:
      label: Are you willing to help build it?
      options:
        - "Yes, I can open a pull request"
        - "I can test it"
        - "No, I am only suggesting it"
```

### `.github/ISSUE_TEMPLATE/config.yml`

```yaml
# Settings for the "new issue" page. Forms next to this file appear as choices.
blank_issues_enabled: false
contact_links:
  - name: Ask a question
    url: https://github.com/OWNER/REPOSITORY/discussions
    about: Questions and ideas are welcome in Discussions, not in issues.
  - name: Report a security problem
    url: https://example.com/security
    about: Please do not open a public issue for a security problem. Follow the link for the private way to report it.
```

### `.github/pull_request_template.md`

Copy [`files/.github/pull_request_template.md`](files/.github/pull_request_template.md) as it is. It has a title and four sections: What changed, Why (with a reminder to write `Fixes #123`), How to test, and a Checklist of five items (read the diff yourself, keep it small, tests pass, docs updated, no secrets). Cut the checklist down to the items your team will really tick.

## Starter label set

The same table is in [`files/labels.md`](files/labels.md). Colours are six hex digits without `#`. Delete rows you do not need; keep the set to ten or fifteen labels.

| Name | Colour | Description | When to use |
|---|---|---|---|
| bug | d73a4a | Something is broken or behaves wrongly | The product does not do what it says or what people expect |
| enhancement | a2eeef | A new feature or an improvement | Someone asks for something that does not exist yet |
| documentation | 0075ca | Docs are missing, wrong or unclear | The fix is in a README, guide or comment, not in the code |
| question | d876e3 | A question, not a change request | Someone needs an answer; move it to Discussions if you use them |
| needs-triage | fbca04 | Not yet looked at by a maintainer | Every new issue starts here; remove it once someone has decided what happens next |
| blocked | b60205 | Waiting on something outside this issue | Add it with a comment that says what we are waiting for |
| priority-high | e99695 | Do this before other work | Users are blocked or data is at risk; use rarely, or it means nothing |
| good first issue | 7057ff | A small, well-described task for a newcomer | The task is clear, small and does not need deep knowledge |
| help wanted | 008672 | Maintainers would welcome a contribution | Nobody on the team plans to do it soon |
| duplicate | cfd3d7 | Already reported elsewhere | Link the original issue in a comment, then close this one |
| wontfix | ffffff | We decided not to do this | Close with a comment that explains why |
| security | 5319e7 | Touches secrets, access or vulnerabilities | Never describe the exploit in a public issue; see your security policy |

## Fill-in table for playbook section 6

Copy the rows into section 6 of the [team Git playbook](team-playbook.md).

| # | Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | Do contributors work in forks or on branches of one repository, and what is the original called in a fork (`upstream`)? | | | |
| 2 | What must every bug report contain? (These become the fields of the issue form.) | | | |
| 3 | Which labels do we use, who may create new ones, and where is the list written down? | | | |
| 4 | Who triages new issues, how often, and what do we do with an issue nobody can act on? | | | |
| 5 | What must every pull request description say, how large may a pull request be, and how many approvals before merge? | | | |
| 6 | Do we use drafts, and who is asked to review what? | | | |
| 7 | Who may be a collaborator, who may contribute through a fork, and who approves both? | | | |
| 8 | When do we mention people or teams, do reactions replace "+1", and who resolves review threads? | | | |
| 9 | Where do questions, ideas and announcements go (issues or Discussions), who answers and how fast? | | | |

## Done when

- [ ] `.github/ISSUE_TEMPLATE/` holds at least one issue form that passes GitHub's own check (open the new-issue page and see it), and a `config.yml` that says whether blank issues are allowed and where questions go.
- [ ] `.github/pull_request_template.md` is on the default branch, and a new pull request opens with it filled in.
- [ ] The labels the forms add (`bug`, `enhancement`, `needs-triage`) exist in the repository, and the label set is written down in `.github/labels.md`.
- [ ] A lead opened a test issue from each form and a test pull request, and everything the team wants to see arrived.
- [ ] Every answer in playbook section 6 is marked decided, guess (?) or open, and every open item has a name next to it.
