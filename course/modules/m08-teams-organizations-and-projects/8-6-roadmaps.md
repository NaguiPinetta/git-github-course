# Lesson 8.6 · Roadmaps

**Covers:** the roadmap layout of a GitHub Project, drawn over date or iteration fields; start and target dates; milestones and iterations compared; zoom and grouping; keeping a roadmap honest. **Does not cover:** creating a project and its fields (Lesson [8.4](8-4-planning-with-github-projects.md)), the board layout (Lesson [8.5](8-5-kanban-boards.md)), releases and tags (Lesson [10.2](../m10-tags-releases-and-hooks/10-2-github-releases.md)) or automations (Lesson [8.7](8-7-project-automations.md)).

## 1 · The idea

A board tells you what is happening now. A **roadmap** tells you what is planned over the coming weeks and months. Think of a train timetable on a wall: it does not show where each train is this second, it shows when each is meant to leave and arrive.

**The roadmap layout.** In a GitHub Project, switch a view to the roadmap layout (Lesson [8.4](8-4-planning-with-github-projects.md)). Each item becomes a bar on a time line. The bar's position comes from fields you choose:

- **Two date fields**: one for the start and one for the end. The bar runs from the first to the second. For example **Start date** and **Target date**.
- **One iteration field**: the bar covers the whole iteration the item belongs to.
- **One date field**: a single marker at that date.

An item with no date in the chosen field has no place on the time line. The roadmap lists these items separately, so you can see what is *not* planned. You can drag a bar's edge to change a date, and the field changes in every other view.

**Zoom and grouping.** You can zoom the time line from months down to weeks, and show markers for the iteration boundaries or for milestones. As in other layouts, the view can filter, sort and **group** items, for example one row per team or per Priority. Save a view for each audience: a wide, quarterly view for managers, and a narrow, weekly one for the team.

**Milestones and iterations.** They both cut time into pieces, but they are different tools.

- A **milestone** belongs to **one repository**. It has a title, an optional due date and a progress bar of the issues and pull requests assigned to it. Use it for a goal with an end, such as "Launch", where *done* matters more than *when*.
- An **iteration** belongs to **a project**. It is a repeating block of fixed length, such as two weeks, and an item sits in one of them. Use it for rhythm: what are we doing in these two weeks?

A milestone can group items from one repository towards a date. An iteration can group items of many repositories into a rhythm. Many teams use both: iterations for the sprint, one milestone for each release.

**Keeping it honest.** A roadmap is the easiest layout to make false, because bars look sure of themselves. A few habits help:

- **Only plan what you can name.** Items without a date stay off the time line, which is honest.
- **Dates are a promise, so use few.** Put dates on the items that matter to someone outside the team.
- **Change the date when the truth changes.** An old bar in the past that still says "in progress" misleads everyone.
- **Review on a schedule.** For example, the first Monday of each month: move, split or remove.
- **Say what the chart is.** Write on the view's description whether it is a plan, a hope or a promise.

As of December 2026, some project features, such as how many views or fields you may have, depend on the plan; check yours before you rely on one.

## 2 · Why it matters

- **A roadmap answers "when?"** without a meeting, for people outside the team.
- **Milestone or iteration is a real choice.** One repository and a goal, or many repositories and a rhythm.
- **False dates cost trust.** Once a roadmap is wrong twice, nobody reads it.
- **Review turns a drawing into a plan.** Five minutes a month beats a rewrite every year.

## 3 · Try it

Twenty minutes. Part on GitHub, in your project from Lesson 8.4, part in the practice repository.

1. **On GitHub, in your browser:** add a date field **Start date** to your project (you already have **Target date**). Give your three draft items dates two or three weeks apart. Create a new view, choose the roadmap layout and pick your two date fields. Then change the zoom, and group the view by Priority. Drag one bar and see the date change in the table.
2. **On GitHub:** in your `practice-sandbox` repository, open the Issues area, then Milestones, and create a milestone called "Launch" with a due date.
3. Add the roadmap to the plan in `team-lab`:

```bash
cd ~/git-practice/team-lab
cat >> project-plan.md <<'PLAN'

### Roadmap

- Layout: roadmap, bars drawn from Start date to Target date
- Milestone "Launch": due 2027-03-31, groups everything needed for the launch
- Iteration: 2 weeks, used for planning the sprint, not for the launch date
- Items without a Target date are not on the roadmap; Priority P1 items always have one
- Review: first Monday of each month, move or remove dates that are no longer true
PLAN
```

4. Commit it:

```bash
git add project-plan.md
git commit -m "Add roadmap"
git log --oneline
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 8.6`. It reads the committed `project-plan.md` and checks that a Roadmap section names a Start date and a Target date, mentions both a milestone and an iteration, has a date in `YYYY-MM-DD` form and states a review rhythm.

**What you should see:** (1) the roadmap shows three bars on a time line; items without dates, if any, are listed apart. Dragging a bar changes its date in the table. (2) The milestone page shows 0% progress. (4) `[main 7d8e9f0] Add roadmap` and `1 file changed, 8 insertions(+)`; `git log --oneline` lists six commits in `team-lab`. Your commit code will differ.

## 4 · In your repo

Read only. Do not change dates or milestones at work without agreement.

- Look at the milestones of your work repository. Which are open, which are overdue, and which have never had an issue?
- If there is a roadmap view, find a bar whose date has passed. Is it true?
- Which items outside the team depend on a date you could see?

Questions to bring to the team:

- Do we use milestones, iterations, both or neither? What does each mean here?
- Who may change a date on the roadmap?
- How often do we review it, and who is called to account if it is stale?

## 5 · Check yourself

1. What does a roadmap bar's position come from? **From date or iteration fields you choose: two dates, one iteration or a single date.**
2. What is the difference between a milestone and an iteration? **A milestone belongs to one repository and groups work towards a goal; an iteration belongs to a project and is a repeating block of fixed length.**
3. Where do items with no date appear? **Not on the time line; the roadmap lists them separately.**
4. Why use few dates? **Dates are promises, and every false one costs trust.**
5. How do you keep a roadmap honest? **Review it on a schedule and change the dates when the truth changes.**

## 6 · Playbook note

In section 8 of your team Git playbook, add a row "Milestones, iterations and roadmap review": which of them we use, what each means and how often the roadmap is reviewed. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Customizing the roadmap layout", "About milestones" and "Understanding fields", the iteration field (check the current pages).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A board tells you what is happening now. A roadmap tells you what is planned over the coming weeks and months. Think of a train timetable on a wall. It doesn't show where each train is right now. It shows when each is meant to leave and arrive.

In a GitHub project, switch a view to the roadmap layout. Each item becomes a bar on a time line. The position comes from fields you choose. Two date fields, a start and an end. Or one iteration field. Or one date.

Items without a date are not on the time line. The roadmap lists them apart, so you see what is not planned.

[ pause ]

Milestones and iterations both cut time, but they are not the same. A milestone belongs to one repository. It has a due date and a progress bar. Use it for a goal that ends, like a launch. An iteration belongs to a project. It repeats, say every two weeks. Use it for rhythm.

Many teams use both. Iterations for the sprint. A milestone for each release.

[ pause ]

Now the hard part: honesty. A roadmap is the easiest layout to make false, because bars look sure of themselves.

Only plan what you can name. Use few dates, because a date is a promise. Change it when the truth changes. And review on a schedule, say the first Monday of each month.

Now try it. Add a start date, draw the roadmap, create a milestone, and write your rules into the plan.

</details>
