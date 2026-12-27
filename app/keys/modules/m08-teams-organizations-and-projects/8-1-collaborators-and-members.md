# Key points · 8.1 Collaborators and members

## What this lesson covers
at: who can reach a repository on GitHub
**Roles**, not shared keys: who may reach a repository, the five repository roles, **least privilege**, reviewing access, and the three rules that protect `main`.

## Keys and roles
at: Think of a building with keys.
Nobody needs every key. On GitHub the keys are **roles**, and a good manager knows who holds which one.

## Personal repositories
at: A repository under your own account has one owner
One **owner** plus invited **collaborators**. Collaborators can push code but cannot change the repository's settings.

## Members and outside collaborators
at: An organization (Lesson 8.2) has members
**Members** belong to the organization. **Outside collaborators** do not; they get only the repositories they were added to. Contractors usually fit here.

## Five roles
at: The five repository roles in an organization, from least to most
**Read**, **triage**, **write**, **maintain**, **admin**: look, manage issues, push and merge, run the repository, change everything.

## Plans and custom roles
at: As of December 2026, some plans also allow custom roles
Some plans allow **custom roles**, and a few settings depend on the plan. The five names stay the same.

## Least privilege
at: means giving each person the smallest role that lets them do their job
Most people need **write**, some **triage**, very few **admin**. Extra access costs little today and a lot after a stolen account or a wrong click.

## Reviewing access
at: Open the repository's Settings, then the area for collaborators and teams
The Settings access area lists every person and team with a role. **Review it on a schedule** and remove who no longer needs access.

## Protecting main
at: Roles say who can write.
A **branch protection rule** or **ruleset** says what everyone must do to change a branch. Look under Branches or Rules in Settings.

## Who may push
at: Turn on "require a pull request before merging"
Require a **pull request** so nobody pushes straight to `main`. Some plans can also restrict who merges or bypasses.

## Reviews and checks
at: Ask for at least one approving review
Ask for **approving reviews** and decide if new commits cancel them. Require **status checks** (tests, build) to pass before merging.

## Plan limits
at: whether these rules work on private repositories depends on the plan
Whether the rules work on **private repositories** depends on your plan. Check before you promise anything.

## Why it matters
at: One compromised account can only do what its role allows.
A short key list limits harm, roles answer "can Kim label issues?", protected `main` stays stable, and a written **access map** outlives people.

## In your repo
at: Read only. Do not change access
Read the access list at work: reason for each row, leavers, number of admins, and the rules on `main`. Change nothing without agreement.
