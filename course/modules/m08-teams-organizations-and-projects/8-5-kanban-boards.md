# Lesson 8.5 · Kanban boards

**Covers:** the board layout of a GitHub Project; columns made from a single-select field; moving cards; work-in-progress (WIP) limits as a team habit, and the column limit setting if your version has one; grouping and filtering; a triage flow for new items. **Does not cover:** creating a project and its fields (Lesson [8.4](8-4-planning-with-github-projects.md)), the roadmap layout (Lesson [8.6](8-6-roadmaps.md)) or automations that move cards for you (Lesson [8.7](8-7-project-automations.md)).

## 1 · The idea

Kanban is a Japanese word for "signboard". The idea came from factories: put the work on a wall, in columns that show where each piece is, and look at the wall instead of asking people. A **kanban board** is that wall. Each work item is a card, and each column is a stage: waiting, doing, checking, done. The board is not a list of everything, it is a picture of **flow**.

**The board layout in a project.** In a GitHub Project, switch a view to the board layout (Lesson [8.4](8-4-planning-with-github-projects.md)). The board needs one thing from you: a **single-select field** to make columns from, usually **Status**. Every option of that field becomes a column, in the order you give, and every item with that value is a card in it. Items with no value for the field sit in a "No status" column.

**Moving a card.** Drag a card to another column, and the item's Status changes. The same change appears in the table view, because both look at one field. You can also open a card and edit the field there, or change it from the table. There is one source of truth, the field value.

**A sensible set of columns** is short and says where the item is, not who holds it:

- **Backlog**: noticed, not yet agreed.
- **Ready**: agreed, clear enough to start.
- **In progress**: someone is working on it.
- **In review**: waiting for review or testing.
- **Done**: finished and merged.

Add a column only when you can say what the *next* action in it is. Seven columns with names like "Waiting" and "On hold" usually mean the team does not agree on the flow.

**WIP limits.** **WIP** means work in progress. A **WIP limit** is a number: no more than, say, three items at once in **In progress** for one person, or five in **In review** for the team. Why? When too much is started, nothing finishes, and the review column fills up with work that waits. A limit makes the problem visible and changes the question from "what shall I start?" to "what can I finish?". As of December 2026, some versions of the board let you set a limit on a column and show it in red when it is passed. Look in the column's menu; if your version has no such setting, the limit is still useful as a **team habit** written in the plan, and everyone looks at the count on the column header.

**Grouping, filtering and sorting.** The board's view can filter what it shows, with a short query (for example only the current iteration, only one assignee or only P1 items), and group the cards by a field, giving "swimlanes", for example one row per person or per priority. These settings belong to the view, so you can save one view for each need: "Current iteration", "My cards" and "P1 only".

**A triage flow** is how new items become decisions. For example: new items land in Backlog with no priority; once a week the team reads what is new, sets the priority and drops what it will not do; what will be done soon moves to Ready, in priority order. Triage is the habit that keeps a backlog from becoming a graveyard.

## 2 · Why it matters

- **A board shows the stuck work.** A pile in one column is a bottleneck anyone can see in a second.
- **Limits make teams finish before they start.** Fewer items in flight usually means faster delivery of each.
- **One field drives everything.** Table, board and automations all use Status, so the words must be agreed once.
- **Triage prevents silent backlog growth.** Weekly decisions cost minutes; a year of unread items costs weeks.

## 3 · Try it

Twenty minutes. Part on GitHub, in the project you made in Lesson 8.4, part in the practice repository.

1. **On GitHub, in your browser:** open your project's board view. Check that its columns are the five Status values. Drag one draft item through the columns and see the table view follow. Set a filter so the board shows only the current iteration. If your version offers a limit on a column, set it on In progress; if not, skip this.
2. Add the board and the triage flow to the plan in `team-lab`:

```bash
cd ~/git-practice/team-lab
cat >> project-plan.md <<'PLAN'

### Board

Columns come from the Status field:

- Backlog
- Ready
- In progress
- In review
- Done

WIP limit: 3 items In progress per person, 5 items In review for the team.

### Triage

1. Every new item lands in Backlog with no priority.
2. On Monday the team reads the new items, sets Priority and drops what we will not do.
3. Items we will do this iteration move to Ready, in priority order.
PLAN
```

3. Commit it:

```bash
git add project-plan.md
git commit -m "Add board columns and triage flow"
git log --oneline
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 8.5`. It reads the committed `project-plan.md` and checks for a Board section with at least four columns, each of which is also an option of the Status field in the Fields section, a WIP limit with a number, and a Triage section with at least three numbered steps. Use the Check it card after this one to try a board section in the browser.

**What you should see:** (1) the board has five columns; moving the card changes its Status in the table. (3) `[main 6c7d8e9] Add board columns and triage flow` and `1 file changed, 18 insertions(+)`; `git log --oneline` lists five commits. Your commit code will differ.

## 4 · In your repo

Read only. Do not move other people's cards or change a board at work without agreement.

- Open your team's board. Which column holds the most cards? How old is the oldest card in In progress?
- Do the column names say where work is, or who holds it?
- Do you see items with no status? Who should decide on them?

Questions to bring to the team:

- What is the right limit for In progress and for In review?
- Who runs the weekly triage, and where is it written down?
- Which saved views do we want: current iteration, my cards, urgent only?

## 5 · Check yourself

1. What does a board column come from? **A single-select field, usually Status; each option is a column.**
2. What happens in the table when you drag a card? **The item's Status changes, because the board and table show the same field.**
3. What is a WIP limit? **A maximum number of items allowed in a stage at once, to make the team finish before it starts.**
4. If your board has no column limit setting, what can you do? **Keep the limit as a team habit, written in the plan and checked on the column count.**
5. What is triage for? **Turning new items into decisions: set priority, drop what will not be done, move the next work to Ready.**

## 6 · Playbook note

In section 8 of your team Git playbook, add a row "Board columns and WIP limits": the column names and the number in In progress and In review. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Changing the layout of a view", "Customizing the board layout" and "Filtering projects" (check the current pages).
- David J. Anderson, *Kanban: Successful Evolutionary Change for Your Technology Business* (Blue Hole Press), for the origin of the method.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Kanban means signboard. The idea comes from factories: put the work on a wall, in columns that show where each piece is, and look at the wall instead of asking people.

A kanban board is that wall. Each item is a card. Each column is a stage. It is not a list of everything. It is a picture of flow.

In a GitHub project, switch a view to the board layout. It needs one thing from you: a single select field to make the columns from. Usually Status. Each option becomes a column. Items with no value sit in a column of their own.

Drag a card, and the status of the item changes. The table view shows the same change, because both read one field.

[ pause ]

Keep the columns short, and say where work is, not who holds it. Backlog. Ready. In progress. In review. Done. Add a column only when you can say what the next action in it is.

Then the habit that matters most: a work in progress limit. No more than three items in progress for one person. No more than five in review for the team. When too much is started, nothing finishes. A limit makes the pile visible. Some versions let you set the limit on the column itself. If yours does not, it still works as a habit, written in the plan.

[ pause ]

And a triage flow. New items land in Backlog. Once a week, the team reads them, sets the priority, and drops what it will not do. What comes next goes to Ready. That is how a backlog avoids becoming a graveyard.

Now try it. Open your board, drag a card, and write the columns, the limit and the triage flow into your plan.

</details>
