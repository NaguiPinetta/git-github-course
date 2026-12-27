# Module 8 · Teams, organizations and Projects

This module is about people and plans. You decide who may do what in a repository, group people into teams with owners for each part of the code, and plan the work on a GitHub Project with a board, a roadmap and a few automations. Most of it happens on github.com; the parts that can be written down are built in the practice repository `team-lab`, so they can be checked.

| | Page | Time |
|---|---|---|
| 8.1 | [Collaborators and members](8-1-collaborators-and-members.md) | 20 min |
| 8.2 | [Organizations](8-2-organizations.md) | 25 min |
| 8.3 | [Teams and code owners](8-3-teams-and-code-owners.md) | 25 min |
| 8.4 | [Planning with GitHub Projects](8-4-planning-with-github-projects.md) | 25 min |
| 8.5 | [Kanban boards](8-5-kanban-boards.md) | 20 min |
| 8.6 | [Roadmaps](8-6-roadmaps.md) | 20 min |
| 8.7 | [Project automations](8-7-project-automations.md) | 20 min |

**By the end of this module** you can name the five repository roles and give each person the smallest one, tell members from outside collaborators, set a sensible base permission, group people in teams, write a `CODEOWNERS` file where the last matching line wins, decide who may push to `main`, how many reviews it needs and which checks must pass, and set up a project with fields, a board with limits, a roadmap you can keep honest, and a few automations. You will have a free practice organization on GitHub (as of December 2026) and a `team-lab` repository with an access map, a `CODEOWNERS` file and a project plan.

**Adds to the work kit:** the [access map and board setup](../../kit/access-map-and-board.md).

## Milestone: use it at work

- **At work you can now:** show who has which access and why, make sure the right people review the right files, and run the team's work on one board that mostly keeps itself up to date.
- **Tool:** [Access map and board setup](../../kit/access-map-and-board.md), whose `CODEOWNERS` file is copied into your repository as `.github/CODEOWNERS` (from [files/.github/CODEOWNERS](../../kit/files/.github/CODEOWNERS)), and whose access map and board plan go into the playbook.
- **Playbook section:** 8, which now holds the access review rhythm, the organization owners and base permission, the rules for `main`, the code owners, and the board, roadmap and automation choices.
- **Done when:**
  - [ ] The access map lists every person and team with access to the work repository, with a role, a reason and a review date, and nobody has more than they need.
  - [ ] `main` is protected as decided: who may push, how many reviews and which checks are required.
  - [ ] `.github/CODEOWNERS` is committed, GitHub shows no errors on it, and every owner is a real person or team with write access.
  - [ ] The team's project has the agreed fields, a board with the agreed columns and limits, and each automation is written down.
  - [ ] Every answer in playbook section 8 is marked decided, guess (?) or open, and every open item has a name next to it.

**Team session (optional, about an hour):** open the repository's access list and the project together. Go through the list name by name: still needed, right role? Then read the `CODEOWNERS` file against the folder list: is any folder owned by nobody, or by someone who left? Finish by looking at the board and agreeing the column limits.
