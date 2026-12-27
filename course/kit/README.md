# How the kit works

The course builds two things beside the lessons.

- **Your [team Git playbook](team-playbook.md):** one document about how your team works with Git and GitHub,
  one section per module. Each lesson's playbook note adds a line to it.
- **One tool per module:** a checklist, a decision sheet or a ready file. Most tools are files that land in your
  repository at work, such as a `.gitignore`, issue forms, a pull request template, a contributing guide or a CI
  workflow. Ready-to-copy versions are in [`files/`](files/), at the path they take in a repository.

Mark every answer **decided**, **guess (?)** or **open**, and put a name next to every open item.

| Module | Tool | Lands in your repo as | Playbook section |
|---|---|---|---|
| 0 | [Workstation setup checklist](setup-checklist.md) | playbook section 0 | 0 |
| 1 | [.gitignore and never-commit list](gitignore-and-never-commit.md) | .gitignore | 1 |
| 2 | [Branching policy](branching-policy.md) | playbook section 2 | 2 |
| 3 | [Daily sync routine](daily-sync-routine.md) | playbook section 3 | 3 |
| 4 | [Merge strategy decision](merge-strategy.md) | repository merge settings | 4 |
| 5 | [New repository checklist](new-repository-checklist.md) | README.md | 5 |
| 6 | [Issue forms, labels and PR template](issue-and-pr-templates.md) | .github/ISSUE_TEMPLATE/ and pull_request_template.md | 6 |
| 7 | [Contributing guide and review checklist](contributing-and-review.md) | CONTRIBUTING.md | 7 |
| 8 | [Access map and board setup](access-map-and-board.md) | .github/CODEOWNERS | 8 |
| 9 | [Undo card](undo-card.md) | playbook section 9 | 9 |
| 10 | [Release checklist and hooks pack](release-checklist-and-hooks.md) | RELEASING.md and hooks | 10 |
| 11 | [CI workflow](ci-workflow.md) | .github/workflows/ci.yml | 11 |
| 12 | [Team automation scripts](automation-scripts.md) | scripts/gh/ | 12 |
| 13 | [Recovery runbook](recovery-runbook.md) | .gitattributes and playbook section 13 | 13 |
| 14 | [Security baseline](security-baseline.md) | SECURITY.md and .github/dependabot.yml | 14 |

Each tool is done when a lead could review it in 15 minutes. The [capstone](../capstone/README.md) puts the whole
kit into your repository in one pull request.
