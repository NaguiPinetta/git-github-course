# Lesson 8.7 · Project automations

**Covers:** the built-in workflows of a GitHub Project (item added, item closed, pull request merged, set status; auto-add from a repository; auto-archive); how to test them; and where more automation comes from (GitHub Actions and the API, in general terms). **Does not cover:** writing GitHub Actions workflows (Module [11](../m11-github-actions/11-1-workflows-and-yaml-syntax.md)), the GitHub CLI and API (Module [12](../m12-github-cli-api-and-apps/12-4-the-github-api-rest-and-graphql.md)), or the project's fields, boards and roadmaps (Lessons [8.4](8-4-planning-with-github-projects.md) to [8.6](8-6-roadmaps.md)).

## 1 · The idea

A board is only useful if it is true, and a board that depends on people remembering to drag cards is rarely true. An **automation** is a rule that moves the board for you: when this happens, do that. Think of a lift button: you press once, and the rest follows.

**Built-in workflows.** Every project has a **Workflows** area in its settings (the menu at the top right of the project). Each workflow is a switch you can turn on or off, with a short description. The names change, but these are the usual ones, each setting **Status** or another field:

- **Item added to project**: when something is added, give it a value, for example Status = Backlog.
- **Item closed**: when an issue or pull request closes, set Status = Done.
- **Pull request merged**: when a pull request is merged, set Status = Done.
- **Item reopened**: set Status back to In progress or Ready.
- **Pull request linked to an issue, or review approved or changes requested**: set Status = In review or In progress. Which of these exist depends on your version.

As of December 2026, several of these are switched on at the start, with a default value. Read each one before you rely on it, and change the value to *your* Status words from Lesson [8.5](8-5-kanban-boards.md). That is why Status words must be agreed first.

**Auto-add.** A workflow can **add items automatically** from a repository. You choose the repository and a filter (for example `is:issue is:open label:board`), and every new item matching the filter is added to the project. It saves a lot of clicking, but a loose filter fills the board with noise. Start narrow, for example with one label, then widen. As of December 2026, how many auto-add rules a project may have can depend on the plan.

**Auto-archive.** **Archiving** removes items from the views but keeps them in the project's archive, where you can restore them. A workflow can archive items by a filter, such as closed or merged items after a period of time. Without it, the Done column grows forever. Archive is not delete: nothing is lost, and the original issue is untouched.

**Test them.** Create a throwaway issue in your practice repository, add it to the project, close it, and watch Status. Do not test on real work items. If a workflow does not fire, check that the issue's repository is linked to the project and that the workflow is enabled.

**More than the built-ins.** When the built-in workflows are not enough, for example "when the label `urgent` is added, set Priority = P1, notify the team and move the card", teams use **GitHub Actions** (a workflow file that runs on repository events and can change a project through the API) or scripts that talk to GitHub's **API** from their own computers or servers. Both are covered later (Modules 11 and 12). Use the built-ins first: they need no code, no secrets and no upkeep. Reach for code when you can say exactly which rule you need and who will look after it.

**Write the rules down.** Automations act silently. Someone who did not set them up will not know why a card moved. List every one in the plan, with its trigger and its effect, so the team can change them on purpose.

## 2 · Why it matters

- **The board stays true without nagging.** Merging a pull request moves its card, nobody has to remember.
- **Auto-add makes sure nothing is missed.** New work shows up on the board without a human step.
- **Archiving keeps views readable.** A board with a year of Done cards is a board nobody opens.
- **Unwritten automations surprise people.** The list in the plan is the manual for the machine.

## 3 · Try it

Twenty minutes. Part on GitHub, in your project from Lesson 8.4, part in the practice repository.

1. **On GitHub, in your browser:** open your project's settings, then the workflows area. Turn on **Item added to project** and set Status to Backlog, **Item closed** (Status = Done) and **Pull request merged** (Status = Done). Add an auto-add rule for your practice repository with a narrow filter: open issues with the label `board`. Turn on auto-archive for done items, choosing the shortest period it offers.
2. In your practice repository, create an issue with the label `board`. Look at the project: it should appear in Backlog without any click. Close the issue, and watch its Status become Done. (Give it a moment to refresh.)
3. Write the rules down in the plan:

```bash
cd ~/git-practice/team-lab
cat >> project-plan.md <<'PLAN'

### Automations

- Item added to project: set Status to Backlog
- Item closed: set Status to Done
- Pull request merged: set Status to Done
- Auto-add: issues and pull requests from this repository that carry the label "board"
- Auto-archive: Done items disappear from the board after the period we choose in the settings
PLAN
```

4. Commit it:

```bash
git add project-plan.md
git commit -m "Add automations"
git log --oneline
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 8.7`. It reads the committed `project-plan.md` and checks that an Automations section lists at least three of: item added, item closed, pull request merged, auto-add and auto-archive, and that it says which Status each one sets. Use the Check it card after this one to try an automation list in the browser.

**What you should see:** (2) the new issue appears in the Backlog column on its own; after closing it, the card is in Done. (4) `[main 8e9f0a1] Add automations` and `1 file changed, 8 insertions(+)`; `git log --oneline` lists seven commits for `team-lab`. Your commit code will differ.

## 4 · In your repo

Read only. Do not switch workflows on or off at work without agreement.

- If you can open your team's project settings, read the workflows area. Which workflows are on? Do their values match your board's Status words?
- Look for cards that sit in the wrong column. Could a rule have moved them?
- Search your repository's `.github/workflows` folder: does anything there touch the project?

Questions to bring to the team:

- Which rules do we want on, and who owns them?
- What should the auto-add filter be, so the board is neither empty nor flooded?
- Do we archive, and after how long?

## 5 · Check yourself

1. What does an automation do? **It changes the board by itself when something happens, such as setting Status when an item is closed.**
2. Name three built-in workflows. **For example: item added to project, item closed, pull request merged (also auto-add and auto-archive).**
3. Why start an auto-add filter narrow? **A loose filter fills the board with noise; a narrow one can be widened.**
4. Does auto-archive delete items? **No: items leave the views but stay in the archive, and the original issue is untouched.**
5. When do you need Actions or the API? **When the built-in workflows cannot express the rule, and you know who will maintain the code.**

## 6 · Playbook note

In section 8 of your team Git playbook, add a row "Board automations": the built-in workflows we use, the auto-add filter, and who owns them. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Using the built-in automations", "Adding items automatically" and "Archiving items automatically" (check the current pages).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A board is only useful if it is true. And a board that depends on people remembering to drag cards is rarely true.

An automation is a rule that moves the board for you: when this happens, do that. Like a lift button. Press once, and the rest follows.

Every project has a workflows area in its settings. Each workflow is a switch. Item added to the project: give it a status, like Backlog. Item closed: set Done. Pull request merged: set Done. Read each one before you rely on it, and change the values to your own status words.

[ pause ]

Two more. Auto-add: choose a repository and a filter, and every new item that matches is added to the project. Start narrow. A loose filter fills the board with noise. And auto-archive: closed items leave the views after a period, but stay in the archive. Archive is not delete.

Test them on a throwaway issue. Create it, watch it appear, close it, watch Status change.

[ pause ]

When the built-ins are not enough, you can use GitHub Actions, or scripts that talk to the API. You will meet both in later modules. Use the built-ins first. They need no code and no upkeep.

And write the rules down. Automations act silently. Someone who did not set them up will not know why a card moved.

Now try it. Switch on three workflows, add an auto-add rule, test with a throwaway issue, and list the rules in your plan.

</details>
