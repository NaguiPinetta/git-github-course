# Access map and board setup

**The question it answers:** who may do what in our repository, who must review which files, and how do we plan and track the work? Module 8 builds it. It lands in two places: a `CODEOWNERS` file in your work repository (copy [files/.github/CODEOWNERS](files/.github/CODEOWNERS) to `.github/CODEOWNERS` and edit it), and section 8 of your team Git playbook ([team-playbook.md](team-playbook.md)), which holds the access map, the rules for `main` and the board plan. Changing access, protection rules or a project at work is for an owner or administrator, after the team has agreed. Lessons: [8.1](../modules/m08-teams-organizations-and-projects/8-1-collaborators-and-members.md) to [8.7](../modules/m08-teams-organizations-and-projects/8-7-project-automations.md).

Mark every answer **decided**, **guess (?)** or **open**, and put a name next to every open item. As of December 2026, some of the settings below depend on the plan of your organization; if one is missing, write "not available on our plan" and move on.

## 1 · Access map

One row for every person or team with access to the repository. Give each the smallest role that lets them do their job (read, triage, write, maintain or admin; Lesson [8.1](../modules/m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)). Fill it from the repository's Settings, in the area that lists people and teams.

| Person or team | Role | Why | Review date |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

- [ ] Every row has a reason you can say in one sentence.
- [ ] Outside collaborators (people who are not members of the organization) are marked as such in the Why column.
- [ ] Admins are few, and at least two people can administer, so the repository is never stuck.
- [ ] The review date is on the calendar, with a name.
- [ ] Organization owners and the base permission are written down (Lesson [8.2](../modules/m08-teams-organizations-and-projects/8-2-organizations.md)).

## 2 · Main-branch protection decisions

Settings, then Branches (branch protection rules) or Rules (rulesets).

| # | Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | Does every change reach `main` through a pull request, with no direct pushes? | | | |
| 2 | How many approving reviews are required, and do new commits cancel earlier approvals? | | | |
| 3 | Is review from code owners required, or only requested? | | | |
| 4 | Which status checks must pass before the merge button works? | | | |
| 5 | Must the branch be up to date before merging? | | | |
| 6 | Are force pushes and deleting `main` blocked? (Usually yes.) | | | |
| 7 | Who may bypass the rule, if anyone, and how is it recorded? | | | |

## 3 · CODEOWNERS plan

Before you edit the file, list your top-level folders and give each an owner.

| Path or pattern | Owner (team or person) | Required or only requested | Why this owner |
|---|---|---|---|
| `*` | | | Default owner |
| | | | |
| | | | |

- [ ] The broad rule `*` comes first; narrower rules come after it, because the last matching line wins (Lesson [8.3](../modules/m08-teams-organizations-and-projects/8-3-teams-and-code-owners.md)).
- [ ] Every owner has write access, and every team is visible to the repository.
- [ ] `/.github/` is owned by the people who run the repository, so the file protects itself.
- [ ] After committing, GitHub shows no error banner on the file.

## 4 · Board columns and fields

| Question | Our answer | Decided, guess (?) or open |
|---|---|---|
| Which project holds our plan (name and link), and who owns it? | | |
| Status columns, in order | | |
| WIP limit for In progress and for In review | | |
| Priority values | | |
| Iteration length | | |
| Date fields used on the roadmap | | |
| Do we use milestones, iterations or both, and what does each mean? | | |
| Who triages new items, and when? | | |
| How often is the roadmap reviewed? | | |

## 5 · Automations

| Automation | Trigger | Effect | Owner |
|---|---|---|---|
| Item added to project | | Status = | |
| Item closed | | Status = | |
| Pull request merged | | Status = | |
| Auto-add | Which repository and which filter? | | |
| Auto-archive | After how long? | | |

Anything the built-in workflows cannot do goes to a script or a GitHub Actions workflow (Modules [11](../modules/m11-github-actions/11-1-workflows-and-yaml-syntax.md) and [12](../modules/m12-github-cli-api-and-apps/12-3-gh-in-automation.md)), with an owner.

## 6 · Fill-in table for playbook section 8

Copy the rows into section 8 of the [team Git playbook](team-playbook.md).

| # | Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | Who reviews access, how often, and where does the access map live? | | | |
| 2 | Who are the organization owners (and who covers them)? | | | |
| 3 | What is the base permission for members? | | | |
| 4 | May anyone push to `main`, how many reviews does it need and which checks must pass? | | | |
| 5 | Which folders have code owners, and is their review required? | | | |
| 6 | Where does our plan live (project name and link), and which fields must everyone fill in? | | | |
| 7 | Board columns and WIP limits | | | |
| 8 | Milestones, iterations and roadmap review rhythm | | | |
| 9 | Which automations are on, and who owns them? | | | |

## Done when

- [ ] The access map lists every person and team with access to the work repository, with a role, a reason and a review date, and nobody has more than they need.
- [ ] `main` is protected as decided: who may push, how many reviews and which checks are required.
- [ ] `.github/CODEOWNERS` is committed, GitHub shows no errors on it, and every owner is a real person or team with write access.
- [ ] The team's project has the agreed fields, a board with the agreed columns and limits, and each automation is written down.
- [ ] Every answer in playbook section 8 is marked decided, guess (?) or open, and every open item has a name next to it.
