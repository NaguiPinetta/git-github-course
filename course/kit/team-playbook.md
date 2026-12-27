# Team Git playbook

How our team works with Git and GitHub, in one place. Copy this file into your repository at work (for example
as `docs/git-playbook.md`) and fill it as you go through the course: each lesson's playbook note tells you which
section to add to. Keep answers short, one or two lines, and mark each one **decided**, **guess (?)** or **open**.

**Repository:** _name and link_ · **Team:** _name_ · **Last reviewed:** _date, by whom_

## 0 · Orientation and setup

*Filled by the playbook notes of Module 0. Tool: [Workstation setup checklist](setup-checklist.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Which repository do we use, and on which host? | | | |
| Do we set commit identity globally or per repository, and with which email? | | | |
| Which default branch name and editor do we expect? | | | |
| What is our line-ending policy? (Lesson 13.4) | | | |
| How do people sign in to the host? (Module 5) | | | |
| Which Git version do we expect as a minimum? | | | |

## 1 · Repository basics

*Filled by the playbook notes of Module 1. Tool: [.gitignore and never-commit list](gitignore-and-never-commit.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Which folder holds `.git`, and are any project files kept outside the repository? | | | |
| How big is one commit, and is `git commit -a` acceptable? | | | |
| Who owns the shared `.gitignore`? | | | |
| Where do real secrets live, and how does a new teammate get them? | | | |
| What should a reader learn from our `git log --oneline`? | | | |
| Do we read `git diff --staged` before every commit, and what size of change is too big to review? | | | |
| What do we do if a secret is committed? | | | |

## 2 · Branches

*Filled by the playbook notes of Module 2. Tool: [Branching policy](branching-policy.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| What is our main line called? | | | |
| May anyone commit directly to the main line, or must work arrive by merge? | | | |
| Does every change start on its own branch? | | | |
| Who deletes merged branches, and how soon? | | | |
| When do we stash, and when do we commit work in progress to a branch? | | | |
| How long may a branch live before we look at it again? | | | |

## 3 · Remotes

*Filled by the playbook notes of Module 3. Tool: [Daily sync routine](daily-sync-routine.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Do we clone with HTTPS or SSH, and who helps a new person sign in? | | | |
| Which remote names do we use (`origin` only, or also `upstream`), and who may add another? | | | |
| When we pull, do we merge, rebase or fast-forward only, and is it set as a default? (settled in Lesson 4.6) | | | |
| How often do we push, and do we fetch and look before we pull? | | | |
| Who deletes finished branches on the remote and on each computer, and does everyone prune? | | | |
| What do we do after a rejected push, and who do we ask when a conflict appears? | | | |

## 4 · Merge strategies and conflicts

*Filled by the playbook notes of Module 4. Tool: [Merge strategy decision](merge-strategy.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Which merge methods does the repository allow on GitHub, and which one is normal? | | | |
| What is the default for `git pull` on every laptop? | | | |
| Who may rebase what? (Nobody rebases `main` or a branch others use.) | | | |
| When is cherry-pick allowed, and is `-x` always required? | | | |
| Conflict runbook: who resolves, how do we check no markers are left, when do we abort and whom do we call? | | | |
| After a squash merge, who deletes the branch, and what do they check first? | | | |

## 5 · GitHub essentials

*Filled by the playbook notes of Module 5. Tool: [New repository checklist](new-repository-checklist.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| How do people sign in from Git (HTTPS with a credential manager, or SSH), and which email goes on commits? | | | |
| Who may create repositories, under which owner, and with which default visibility? | | | |
| Who may approve making a repository public? | | | |
| Which license, or internal-use line, applies to our repositories? | | | |
| Who owns each README and keeps it current? | | | |
| At which notification level should people watch the main repository? | | | |

## 6 · Collaborating on GitHub

*Filled by the playbook notes of Module 6. Tool: [Issue forms, labels and PR template](issue-and-pr-templates.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Do contributors work in forks or on branches of one repository, and is the original called `upstream`? | | | |
| What must every bug report contain? | | | |
| Which labels do we use, who triages, and how often? | | | |
| What must a pull request description say, how large may it be, and how many approvals before merge? | | | |
| Who may be a collaborator or contribute through a fork? | | | |
| Where do questions, ideas and announcements go, and who answers within how long? | | | |

## 7 · Team practices

*Filled by the playbook notes of Module 7. Tool: [Contributing guide and review checklist](contributing-and-review.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| What is our commit message rule (style, length, body, Conventional Commits, trailers)? | | | |
| What is our branch name pattern, and is an issue number required? | | | |
| When is a pull request too big, what must its description contain, and when is it a draft? | | | |
| What is the review response time, what do `nit:` and `question:` mean, and may authors merge their own pull request? | | | |
| Where does CONTRIBUTING.md live, and who owns it and the wiki? | | | |
| How do we keep `main` clean, and do we need a CITATION.cff? | | | |

## 8 · Teams, organizations and Projects

*Filled by the playbook notes of Module 8. Tool: [Access map and board setup](access-map-and-board.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Who reviews access, how often, and where does the access map live? | | | |
| Who are the organization owners, who covers them, and what is the base permission? | | | |
| May anyone push to `main`, how many reviews does it need, and which checks must pass? | | | |
| Which folders have code owners, and is their review required or only requested? | | | |
| Where does our plan live, and what are the board columns and WIP limits? | | | |
| Which automations are on, and who owns them? | | | |

## 9 · History, undo and rewriting

*Filled by the playbook notes of Module 9. Tool: [Undo card](undo-card.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Do we want a linear history on `main`, or do we keep merge commits? | | | |
| Which `git log` command answers "who changed this and why"? | | | |
| When a bad change reaches `main`, do we revert it, and who may push the revert? | | | |
| May anyone run `git reset --hard`, and what must they check first? | | | |
| Which commits may be amended or rebased? | | | |
| What are our force-push rules, and who owns the leaked-secret steps (rotate, rewrite, tell everyone)? | | | |

## 10 · Tags, releases and hooks

*Filled by the playbook notes of Module 10. Tool: [Release checklist and hooks pack](release-checklist-and-hooks.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| What is our version format, who picks the next number, and are release tags always annotated? | | | |
| Who writes and reviews release notes, and when is a release a pre-release? | | | |
| Where do shared hooks live, how does a new clone turn them on, and when is `--no-verify` allowed? | | | |
| Which checks run in hooks, which in CI, and which in both? | | | |
| Which branches does nobody push to directly, and which tests does pre-push run? | | | |
| How do we share code between repositories, and who updates the pin? | | | |

## 11 · GitHub Actions

*Filled by the playbook notes of Module 11. Tool: [CI workflow](ci-workflow.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Which events run CI, and are path filters used? | | | |
| Which command does CI run to test, and is it the same as on a laptop? | | | |
| Which runner do we use, and are self-hosted runners allowed? | | | |
| What is the default token permission, and which jobs get more? | | | |
| Which secrets does CI use, who rotates them, and which deploys need an environment with a reviewer? | | | |
| What is the exact name of the required check on `main`, and who approves and pins third-party actions? | | | |

## 12 · GitHub CLI, API and apps

*Filled by the playbook notes of Module 12. Tool: [Team automation scripts](automation-scripts.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| How do we sign in to `gh` (browser login, never a pasted token)? | | | |
| Where do team scripts live, and who reviews changes to them? | | | |
| Which token does each script or workflow use: the job token, a GitHub App or a fine-grained token? | | | |
| When do scripts use `gh` commands, `gh api` or GraphQL, and what do they do at a rate limit? | | | |
| Who reviews installed Apps, authorized OAuth Apps and personal tokens, and how often? | | | |
| Which webhooks exist, who owns each secret, and how are signatures checked? | | | |

## 13 · Advanced Git

*Filled by the playbook notes of Module 13. Tool: [Recovery runbook](recovery-runbook.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| How long does lost work stay recoverable on one computer, and whom does a person ask first? | | | |
| Which command or script tells good from bad for `git bisect run`? | | | |
| Do we use worktrees for hotfixes and parallel tools, where do they live, and who removes them? | | | |
| Which line-ending rule does the repo use, and which files are binary, generated or export-ignore? | | | |
| Which large files go to Git LFS, which stay out of Git, and who owns the LFS budget? | | | |
| Who is called when a shared branch is damaged, and who may restore it? | | | |

## 14 · More GitHub features

*Filled by the playbook notes of Module 14. Tool: [Security baseline](security-baseline.md).*

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Who owns security alerts for each repository, and how fast do we look at critical and high ones? | | | |
| Which security features are on, and which are not on our plan? | | | |
| Who may bypass push protection, and who reviews the bypasses? | | | |
| Do we sign commits, only tags, or nothing, and who sets up the keys? | | | |
| Which AI tools may we use, what may never be pasted, and how is AI-written code reviewed? | | | |
| Who approves Marketplace apps and third-party actions, and do we use Codespaces, Pages or Packages? | | | |
