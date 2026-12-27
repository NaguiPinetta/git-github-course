# Key points · 6.2 Issues

## What this lesson covers
at: what an issue is and what makes a good one
Issues, good reports, assignees, closing keywords, task lists, sub-issues, issue forms and `config.yml`.

## An issue is a numbered page
at: An issue is a numbered page in a repository
An **issue** is a numbered page for one thing that needs attention, with a title, description, conversation and an open or closed state. Issues and pull requests share one numbering.

## A good issue
at: A good issue lets a stranger act on it
A good issue lets a stranger act without asking you anything.

## The recipe
at: A title that says the problem, not the feeling
Title the problem. Give what happened, what you expected and the steps. Add version, system and exact error text. Never paste secrets. One problem per issue.

## Assignees
at: Assignees are the people responsible for an issue
Assign yourself to say you are on it. One name is clearer than three.

## Linking and closing keywords
at: Type #12 anywhere in an issue, comment
`#12` becomes a link. `Fixes #12` or `Closes #12` in a pull request closes the issue when it merges. Each issue needs its own keyword.

## Task lists
at: GitHub shows a progress count such as
`- [ ]` and `- [x]` lines make a task list, and the list shows progress such as 2 of 5.

## Sub-issues and issue types
at: As of December 2026 GitHub also lets you break an issue
As of December 2026 there are sub-issues and issue types, depending on plan and settings. Check your repository before relying on them.

## Templates and forms
at: Without help, people start from a blank box
Files in `.github/ISSUE_TEMPLATE/` appear on the new-issue page. A Markdown template prefills the box; a `.yml` issue form shows real fields, some required.

## The form file
at: A second file in the same folder
`name`, `description`, `labels` and a `body` of fields. Labels must already exist. In YAML, indentation matters: spaces only.

## config.yml
at: so everyone uses a form
`config.yml` shapes the chooser: `blank_issues_enabled: false` removes blank issues, and `contact_links` point elsewhere. The files work only on the default branch.

## Why it matters
at: An issue turns a chat message into a tracked piece of work
Issues give work a number, an owner and a history. A form asks the questions first. Keywords close issues when the fix merges.

## In your repo
at: Read only first. Adding issue forms at work
Read ten closed issues, check how issues start, and agree what every bug report must contain.
