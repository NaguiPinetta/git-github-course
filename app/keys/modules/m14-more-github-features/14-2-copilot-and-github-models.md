# Key points · 14.2 Copilot and GitHub Models

## What this lesson covers
at: what GitHub Copilot does in general
How **Copilot** helps, how organizations control it, what **never to paste**, reviewing AI-written code, and **GitHub Models** for comparing models.

## A fast new colleague
at: Picture a very fast new colleague
Fast, well-read, tireless, and sometimes **confidently wrong**. Let it draft, explain and suggest. Never let it merge unchecked.

## Copilot in several places
at: is GitHub's AI assistant
Copilot is GitHub's AI assistant. The list of places keeps growing, so think of what each does.

## Editor, chat, review, agent
at: it suggests the next lines or a whole function
- **Editor**: suggests the next lines.
- **Chat**: answers questions about code.
- **Code review**: comments on a pull request.
- **Coding agent**: works on a task and opens a **pull request**.

## Models change
at: Copilot and similar tools run on large language models
Several models from different providers are offered. Which ones, and what a plan includes, **changes often**. Check the settings and your organization's documentation.

## Organization policies
at: In an organization, the owners decide who may use Copilot
Owners decide **who** gets Copilot, **which features** are on, which models may be chosen, and whether matches to public code are blocked. Ask what is already decided.

## What not to paste
at: Anything you send to a tool leaves your computer
It all **leaves your computer**. Never paste **secrets**, **personal data** or **confidential** material. Swap real values for obvious fakes, and close the `.env` file first.

## Review like a pull request
at: A suggestion that compiles is not a suggestion that is right
Read every line, run it, test the edges. Watch for **hard-coded keys**, leftover debug lines, missing checks and invented functions. The person who commits it owns it.

## GitHub Models
at: is a place on GitHub where you can try and compare AI models
Run one prompt against several models side by side. Use it for **experiments and choosing a model**, not for editing your repo. Access and limits depend on your account.

## Why it matters
at: Speed without review is how mistakes reach
Review matters more with AI, data leaks are real, a **policy beats a guess**, and comparing models early avoids a poor choice.

## In your repo
at: Nothing here changes a setting.
Ask what the company allows, look at recent merged pull requests, and search with `git grep` for what must never be pasted.

## Questions for the team
at: Which AI tools may we use, for which kinds of code
Which tools and for what? What may never be pasted? Do authors say when a pull request was written with AI help?
