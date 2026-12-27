# Key points · 14.1 Security features

## What this lesson covers
at: SECURITY.md and private vulnerability reporting
Security tools GitHub offers: a **policy file**, private reporting, **Dependabot**, secret and code scanning, dependency review, and **signed commits and tags**.

## A building with locks
at: Think of a building.
Locks are not enough: you also want a **sign** saying whom to call, an **alarm**, an **inspector** for deliveries and a **seal** on every parcel. GitHub has a tool for each.

## The policy file
at: is the sign on the door
`SECURITY.md` sits in the root, `docs/` or `.github/`. It says **how to report** a vulnerability and what to expect. GitHub shows it in the Security tab.

## Private reporting
at: is a repository setting that adds a
**Private vulnerability reporting** adds a "Report a vulnerability" button. Reporter and maintainers talk **in private** and prepare a fix before anything is public.

## Three Dependabot jobs
at: It does three different jobs
Dependabot is **three things**: alerts, security updates and version updates. People mix them up.

## Alerts and security updates
at: tell you that a package you depend on has a known vulnerability
- **Alerts**: a package you use has a known vulnerability.
- **Security updates**: a pull request moves it to a fixed version.

## Version updates
at: open pull requests on a schedule to keep packages
**Version updates** run on a schedule from `.github/dependabot.yml`, vulnerable or not. **Grouping** bundles small updates into one pull request.

## Secret scanning and push protection
at: looks through the repository, including its history, for strings
**Secret scanning** finds key-like strings, even in history. **Push protection** blocks the push first. A pushed secret is **burned**: rotate it, clean history later.

## Code scanning and CodeQL
at: checks your own code for common flaws
**CodeQL** queries your code for flaws. **Default setup** needs no file: GitHub picks languages and scans pushes, pull requests and a schedule. **Advanced setup** is a workflow you own.

## Dependency graph and review
at: lists the packages your repository uses
The **dependency graph** lists your packages and feeds alerts. **Dependency review** shows, on a pull request, what it adds and whether it is vulnerable.

## Why sign
at: Anyone can type any name and email into Git
An author line proves nothing. A **signature** is a stamp from a private key only you hold.

## Keys and Verified
at: Git can sign with an SSH key
Sign with SSH (easiest), GPG or X.509. Git checks against an **allowed signers** file. Add the public key to GitHub as a **signing key** to get the **Verified** badge. It proves who, not that code is safe.

## Plans differ
at: As of December 2026, which of these features are on by default
As of December 2026, what is on by default, and what a private repository needs a paid plan for, **depends on your plan**. Check Settings.

## Why it matters
at: A reporting path turns a finder into a helper
A reporting path helps finders, most breaches come through **dependencies or leaked keys**, signing makes "who" checkable, and every feature needs an **owner**.

## In your repo
at: Read-only first.
Look at `git log --format='%h %G? %an %s'`, then the Security tab and settings: which features are on, off or unavailable? Check `dependabot.yml`.

## Before switching things on
at: Switching a feature on, or requiring signed commits
Changing a feature or requiring signatures affects everyone: **agree first**, and name who reads the alerts.

## Questions for the team
at: Who gets the alerts, and how fast do we want
Who reads alerts and how fast? Do we sign everything or only tags and releases? Does `SECURITY.md` say where reports go?
