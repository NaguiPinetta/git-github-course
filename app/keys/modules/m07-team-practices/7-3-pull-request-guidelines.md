# Key points · 7.3 Pull request guidelines

## What this lesson covers
at: the team's written rules for a pull request
The team's **habits** on top of the PR mechanics: small, one purpose, a clear description, linked issue, draft first, self-review, up to date with `main`.

## A parcel for review
at: Think of handing a colleague a parcel to inspect.
A **pull request** is a parcel for review. How you pack it decides how fast and how well it is reviewed.

## Small
at: Keep it small enough to be reviewed in one sitting.
Small enough for **one sitting**. Your team picks a rough limit. Split big work into a chain of small PRs.

## One purpose
at: One pull request fixes one bug or adds one feature.
One bug or one feature per PR. If the title needs "and", it is two. Unrelated clean-ups hide in the diff.

## The description
at: A description that does the reviewer's first job.
Say **what** changed, **why** (or link the issue) and **how to test** it. Add a screenshot for anything visible.

## Link the issue
at: Write `Closes #31` (or `Fixes #31`) in the description.
`Closes #31` closes the issue when the PR merges into the default branch. Use `Refs #31` for partial work.

## Draft
at: A draft pull request shows work in progress
A **draft** pull request shows work in progress and asks for early feedback without asking for approval. Mark it ready when you want a review.

## Self-review
at: Read the diff as a reviewer would
Read your own diff first. You will find debug lines, stray files and half ideas. It is the cheapest review there is.

## Up to date
at: If `main` moved on, bring your branch up to date
Bring the branch up to date with `main` (merge or rebase, as chosen in Lesson 4.6) before review, and make sure automatic checks pass.

## Why it matters
at: Review time is the team's scarcest time.
Small, clear PRs get faster answers, hide fewer bugs, undo simply and become the record of why a change was made.

## In your repo
at: Look at recent pull requests, read-only
Open three merged PRs. Do they say what, why and how to test? Is the issue linked? Agree on a size limit and on who moves a draft to ready.
