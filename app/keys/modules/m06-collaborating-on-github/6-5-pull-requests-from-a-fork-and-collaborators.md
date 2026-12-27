# Key points · 6.5 Pull requests from a fork, and collaborators

## What this lesson covers
at: contributing to someone else's repository through a fork
Fork contributions, allow edits by maintainers, collaborators on personal repositories and fork pull requests with Actions secrets.

## Two repositories, one page
at: Lesson 6.4 had two branches in one repository
A fork pull request has the original as base and your fork's branch as head. The maintainer never gives you access; they decide.

## Read, fetch, branch
at: The contribution recipe. Assume you forked
Read `CONTRIBUTING` and open issues, fetch `upstream`, and branch from `upstream/main`.

## Branch from upstream/main
at: Branch from upstream/main, not from your old main
Your work then starts where the project is now, and the pull request has only your commits.

## Commit and push to your fork
at: Push to your fork: git push -u origin
Push to `origin`, your fork. The `-u` links the branch to your fork instead of `upstream/main`.

## Open the pull request
at: Open the pull request. On your fork's page
Check base is the original's `main` and compare is your fork's branch. Describe it for a stranger and link the issue.

## Answer the review
at: Answer the review. Add commits to the same branch
Push more commits to the same branch. If `main` moved on and conflicts, merge or rebase `upstream/main`.

## Allow edits by maintainers
at: Allow edits by maintainers. In the side area
A checkbox lets people with write access push to your pull request's branch in your fork. Leave it on unless you have a reason.

## Collaborators
at: Collaborators. Forks are for people you do not give access to
Invite trusted people in the repository's settings. They must accept before they have access.

## What a collaborator can do
at: What can a collaborator do on a personal repository
A personal-repository collaborator can push, open and merge pull requests, manage issues. Settings, collaborators, visibility and deleting stay with the owner.

## Fork or collaborator?
at: Fork or collaborator? The same question as in Lesson 6.1
Strangers and one-off contributions: a fork. Regular teammates: collaborators or an organization team.

## Forks and automation
at: Pull requests from forks and automation. GitHub Actions can run
Workflows on fork pull requests run with limited rights: by default no secrets and a read-only token. First-time contributors may need approval.

## Why it matters
at: This is how open-source and cross-team work happens
Forks keep the original's owner in control. Branching from `upstream/main` keeps reviews clean.

## In your repo
at: Read only. Everything about access at work
Check forks versus branches, who has access, and whether workflows need secrets. Access is a team decision.
