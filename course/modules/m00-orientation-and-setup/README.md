# Module 0 · Orientation and setup

This module explains what version control is and where Git and GitHub fit, then gets every computer on the team set up the same way: Git installed, your identity set, a practice area, and your work repository open and ready.

| | Page | Time |
|---|---|---|
| 0.1 | [What version control is](0-1-what-version-control-is.md) | 15 min |
| 0.2 | [Git, other version control systems, and GitHub](0-2-git-other-version-control-systems-and-github.md) | 15 min |
| 0.3 | [Installing and configuring Git](0-3-installing-and-configuring-git.md) | 25 min |
| 0.4 | [Meet the case: your repo and the practice repo](0-4-meet-the-case-your-repo-and-the-practice-repo.md) | 20 min |

**By the end of this module** you can explain what version control gives a team, tell Git from GitHub, run a few terminal commands, check your Git installation and its settings (and which file each came from), keep a work identity apart from a personal one, and open your team's repository on your own computer.

**Adds to the work kit:** the [Workstation setup checklist](../../kit/setup-checklist.md).

## Milestone: use it at work

- **At work you can now:** show that your computer is set up for the team's repository, and that everyone else's can be set up the same way.
- **Tool:** [Workstation setup checklist](../../kit/setup-checklist.md), filled in once per person, with the team's shared answers written into section 0 of the playbook.
- **Playbook section:** 0, which now holds the repository and host, the commit identity rule, the default branch and editor, the line-ending note, and how people sign in.
- **Done when:**
  - [ ] Every team member has run `git --version` and written the result in the checklist.
  - [ ] The identity rule (global or per repository, and which email) is written in playbook section 0.
  - [ ] Each person's `git config --list --show-origin` shows `user.name`, `user.email` and `init.defaultBranch` as the team decided.
  - [ ] Each person has the work repository on their computer, and `git status` there runs without an error and says the working tree is clean (or the team knows why not).
  - [ ] The line-ending setting and the sign-in method are marked decided, guess (?) or open, each with a name next to it.

**Team session (optional, about an hour):** meet with the team, share a screen and go through the [checklist](../../kit/setup-checklist.md) row by row. Let each person run the check commands on their own machine. Write the shared answers into playbook section 0 as you go, mark each one decided, guess (?) or open, and agree who owns each open one.
