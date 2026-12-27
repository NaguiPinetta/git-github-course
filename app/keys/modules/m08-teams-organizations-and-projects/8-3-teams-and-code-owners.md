# Key points · 8.3 Teams and code owners

## What this lesson covers
at: teams and nested teams in an organization
**Teams** give a group access once; **CODEOWNERS** names who reviews which files; the last matching line wins; owner review can be required for `main`.

## Wards, not key lists
at: Giving a role to each person, one by one, does not scale.
A **team** is a named group of members. Give it a role on a repository once, and people join or leave the team.

## Nested teams
at: Nested teams make a tree
A child team (`web-team`) under a parent (`engineering`) inherits the parent's repository access. A parent mention also reaches the child. Keep the tree shallow.

## Mentions and review requests
at: Writing `@example-org/web-team` in an issue or pull request comment
`@org/team` notifies the whole team. A review request on a team can notify everyone or pick members. Team mention: "someone look"; personal: "I need you".

## Code owners
at: A code owner is a person or team that is responsible for part of the code.
List owners in a **CODEOWNERS** file. GitHub asks them for review on pull requests that touch their files.

## Where it lives
at: Put it in `.github/CODEOWNERS`
`.github/`, the root or `docs/`: the first found wins, in that order. The file on the pull request's target branch is used.

## Syntax
at: Each line is a path pattern, then one or more owners.
Pattern, then owners; `#` starts a comment. Patterns are like `.gitignore` but with no `!` and no `[ ]`. Owners: `@user`, `@org/team` or an email.

## Last match wins
at: If a file matches several lines, only the last one counts
Only the **last** matching line counts. Put `*` first and narrower rules after it. For two owners, write both on one line.

## Owners must write
at: An owner who has no write access to the repository is ignored
Owners need **write access**, and teams must be visible. Open the file on GitHub after committing: it shows errors.

## Making it count
at: A file alone only requests a review.
To make owner review **required**, turn on "require review from code owners" in the rule or ruleset for `main`. Plan limits may apply.

## Why it matters
at: Add a person to the team, and everything follows.
Teams make access one decision. Owners put the right eyes on changes. The last-match rule is a trap. CODEOWNERS is code: review it.

## In your repo
at: Read only. Do not add or change teams
Look for a CODEOWNERS file and its errors, think about who owns each folder, and read the teams list. Change nothing without agreement.
