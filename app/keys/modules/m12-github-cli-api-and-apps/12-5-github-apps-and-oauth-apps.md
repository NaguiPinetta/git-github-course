# Key points · 12.5 GitHub Apps and OAuth Apps

## What this lesson covers
at: how they differ from a personal access token
Three ways for software to act on GitHub: **GitHub Apps**, **OAuth Apps** and **personal access tokens**. Which one fits team automation, and how to review them.

## A building and its badges
at: Think of getting into an office building.
A personal token is your own key card, copied. An OAuth App is a visitor badge that lets a service enter **as you**. A GitHub App is a **staff badge for a robot**: own name, only its doors, a key that expires.

## Registering an App
at: An App is registered by a person or an organization
An App is registered with its **permissions** (each none, read or write), its **events** and who may **install** it. Its actions show as `app-name[bot]`.

## Installing an App
at: An owner of an account or organization then
An owner **installs** it on all repositories or only chosen ones, so its reach is limited to what was installed.

## Installation tokens
at: An App never keeps a long-lived token.
The App proves itself with a **private key** and asks for an **installation token**: only its permissions and repositories, expiring after about an hour. Guard the key like a password and replace it if it leaks.

## OAuth Apps
at: An older design.
An **OAuth App** gets a token that acts **as the user**, with coarse scopes such as `repo`, until revoked. No "only these repositories". Use one only when nothing else is offered.

## Personal tokens
at: A PAT is a token you make for yourself.
Prefer **fine-grained** tokens: one owner, chosen repositories, named permissions, an expiry. **Classic** tokens are broad. Some features may still need a classic one, so read the docs first.

## Which for automation
at: Roughly, from simplest to most flexible:
Start with the **job token** in a workflow. Use a **GitHub App** for cross-repository work or automation that outlives a person. A fine-grained token suits a personal script. Classic tokens and OAuth Apps are a last resort.

## Why Apps beat PATs
at: when automation must work across repositories
An App belongs to the team, is short-lived and narrow, can start other workflows, and shows up in the audit log under its own name.

## Review access
at: A short review is enough.
Review installed Apps, authorized OAuth Apps and tokens a few times a year: what each can do, whether it is still used, when it expires. Remove what nobody can explain. **Least privilege** is the smallest permission on the fewest repositories.

## A leaked key
at: revoke it at once
Revoke a leaked key or token at once and make a new one. Anything seen in a chat, commit or log is burned.

## Why it matters
at: Automation should not depend on one person.
Not tying automation to a person, short and narrow tokens, readable audits and a regular clean-up of old access.

## In your repo
at: Read-only. Do not revoke or remove anything before you ask.
Look at installed Apps, OAuth authorizations and personal-token scripts. Do not revoke anything before you ask the team.
