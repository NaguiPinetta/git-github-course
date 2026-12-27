# Lesson 8.4 · Planning with GitHub Projects

**Covers:** what a GitHub Project is; its three layouts (table, board, roadmap); items (issues, pull requests and draft items) from one or many repositories; fields (status, priority, iteration, dates and your own); views; adding items; writing a project plan. **Does not cover:** the board layout in depth (Lesson [8.5](8-5-kanban-boards.md)), the roadmap layout (Lesson [8.6](8-6-roadmaps.md)), automations (Lesson [8.7](8-7-project-automations.md)) or writing good issues (Lesson [6.2](../m06-collaborating-on-github/6-2-issues.md)).

## 1 · The idea

An issue list answers "what is open in this repository?". A team often needs a different question: "what are we doing this month, across all our repositories, and who is stuck?". A **project** is a planning sheet that sits above repositories and pulls their issues and pull requests into one place. Think of a whiteboard in the team room that points to the real tickets, rather than copying them.

**Where a project lives.** A project belongs to a personal account or to an organization, not to a single repository, and you can link it to one or more repositories. Who may see or edit it is set in the project's own settings. For a team, create it in the organization (Lesson [8.2](8-2-organizations.md)). The area to start in is the Projects tab of the organization or of your profile. This is the current Projects product; as of December 2026, older "classic" projects are retired, so a tutorial that mentions columns and cards as separate things may be out of date.

**Items.** An **item** is one row in the project. It can be an issue, a pull request (from any repository you may see), or a **draft item**, which is only a title and a note that lives in the project until you convert it into an issue. The item stays a normal issue: close it in the repository and the project knows.

**Fields.** Each item carries values in **fields**, which are the columns of the table. Some exist from the start: title, assignees, labels, milestone, repository, reviewers and linked pull requests. You can add your own:

- **Single select**: one value from a list you write, for example **Status** (Backlog, Ready, In progress, In review, Done) or **Priority** (P1, P2, P3).
- **Iteration**: repeating blocks of time of a length you choose, such as two weeks (Lesson [8.6](8-6-roadmaps.md)).
- **Date**: for example **Target date**.
- **Number** and **text**: estimates, links, notes.

Fields are the whole point. A list of titles tells you little; a list with status, priority and a date tells you what is next, and what is late.

**Views.** A **view** is a saved way of looking at the same items: a layout, a filter, a sort, a grouping and the fields shown. A project can have many views, for example "All work", "My items" and "Current iteration". Changing a view does not change the items. The three **layouts** are:

- **Table**: rows and columns, like a spreadsheet. Best for sorting, filtering and editing many items at once.
- **Board**: columns of cards, one column for each value of a single-select field. Best for flow (Lesson [8.5](8-5-kanban-boards.md)).
- **Roadmap**: bars on a time line, drawn from date or iteration fields (Lesson [8.6](8-6-roadmaps.md)).

**Adding items.** Three ways: type `#` followed by a number or a title in the project's add row and pick an issue or pull request; paste an issue's address; or use the project's panel in the issue's side bar, in the repository. You can also add a whole search result in one go. Lesson [8.7](8-7-project-automations.md) shows how to add items automatically.

**A plan on paper first.** Before you click, write the plan down: which fields, which views, which first items. A project built in a hurry gets five status words that mean the same thing. In this lesson the plan is a Markdown file in the repository, so the team can review it like code.

## 2 · Why it matters

- **One place for work across repositories.** No more "which repository was that in?".
- **Fields turn a list into a plan.** Status, priority and date answer most stand-up questions without a meeting.
- **Views let each person look at the same truth their own way.** The lead sees a table; a developer sees a board.
- **A written plan keeps the project honest.** Anyone can read what each field is for.

## 3 · Try it

Twenty-five minutes. Part of this happens on GitHub, in your practice organization from Lesson 8.2 (or your personal account).

1. **On GitHub, in your browser:** create a project from the Projects tab. Start from a blank table. Name it "team-lab board". Add the fields from the plan below: a single-select **Status**, a single-select **Priority** and an iteration field of two weeks, and a date field **Target date**. Add three draft items, and add two views: a table grouped by Status and a board.
2. In the practice repository, write the plan:

```bash
cd ~/git-practice/team-lab
cat > project-plan.md <<'PLAN'
# Project plan for team-lab

### Fields

- Status (single select): Backlog, Ready, In progress, In review, Done
- Priority (single select): P1, P2, P3
- Iteration (iteration, 2 weeks)
- Target date (date)

### Views

- Table "All work": every item, grouped by Status
- Board "Current iteration": columns from Status, filtered to the current iteration

### Items

- #1 Fix the typo on the menu page
- #2 Add parking info
- #3 Move the retro to Friday
PLAN
```

3. Commit it and look:

```bash
git add project-plan.md
git commit -m "Add project plan"
git status --short
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 8.4`. It reads the committed `project-plan.md` in `~/git-practice/team-lab` and checks for the sections Fields, Views and Items, the fields Status, Priority and Iteration, at least two different layouts, and at least three items. Use the Check it card after this one to try a plan in the browser.

**What you should see:** (1) the new project opens as a table with your three fields as columns; the board view shows one column for each Status value, and any item without a status sits in a column for no status. (3) `[main 5b6c7d8] Add project plan` and `1 file changed, 19 insertions(+)`; `git status --short` prints nothing. Your commit code will differ.

## 4 · In your repo

Read only. Do not create or change a project at work without agreement.

- Open the Projects tab of your organization. Which projects exist? Who owns each, and when did it last change?
- Open one project: which fields does it have, and which of them do people actually fill in?
- Pick three open issues in your repository. Are they in any project?

Questions to bring to the team:

- Is there one project that holds our real plan, or several half-used ones?
- Which fields do we need, and which words mean what?
- Who may edit the project and who may only read it?

## 5 · Check yourself

1. How does a project differ from a repository's issue list? **A project belongs to an account or organization and gathers issues and pull requests from many repositories, with fields of its own.**
2. What is a draft item? **A title and note that lives only in the project, which you can convert into an issue later.**
3. Name the three layouts. **Table, board and roadmap.**
4. What does a view change? **Only how the items are shown (layout, filter, sort, grouping, fields), not the items.**
5. Why write the plan before clicking? **So the fields and words are agreed, and the plan can be reviewed like code.**

## 6 · Playbook note

In section 8 of your team Git playbook, add a row "Where our plan lives": the project's name and link, who owns it, and the fields everyone must fill in. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About Projects", "Quickstart for Projects", "Understanding fields" and "Customizing views in your project" (check the current pages).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

An issue list answers: what is open in this repository? A team often needs a different question. What are we doing this month, across all our repositories, and who is stuck?

A GitHub project is the answer. Picture a whiteboard in the team room that points to the real tickets, rather than copying them.

A project belongs to an account or an organization, not to one repository. Its rows are items. An item is an issue, a pull request, or a draft, which is just a title and a note until you convert it to an issue. Close the issue in its repository, and the project knows.

[ pause ]

The power is in the fields. Status, a single select. Priority, a single select. Iteration, repeating blocks of time. A date. You can add your own.

A list of titles tells you little. A list with status, priority and a date tells you what is next, and what is late.

Views are saved ways of looking at the same items. A table, like a spreadsheet. A board, with a column for each status. A roadmap, with bars on a time line. Changing a view changes nothing in the items.

[ pause ]

Before you click, write the plan down. Which fields, which views, which first items. Projects built in a hurry end up with five status words that mean the same thing. A plan in a Markdown file can be reviewed, like code.

Now try it. Create a project in your practice organization, add the fields, add three draft items, and commit your plan file.

</details>
