# Key points · 6.4 Pull requests

## What this lesson covers
at: the pull request (PR) flow
The pull request flow, descriptions, reviewers, drafts, reviews, suggestions, merge methods, branch deletion and the template.

## A proposal
at: A pull request is a proposal
A **pull request** is a GitHub feature built on branches: a page to see, discuss, fix and approve a change before it merges.

## The flow
at: Branch. Make a branch for one piece of work
Branch, push, open, review, merge, clean up.

## Push and open
at: sends the branch to GitHub and links the two
`git push -u origin <branch>` sends the branch. Open the pull request with a base (receiving) branch and a compare (yours).

## The description
at: The description is the part people skip and regret
Say what changed, why and how to check it. Link the issue with `Fixes #1`. Pick reviewers, assignees and labels in the side panel.

## The template
at: A pull request template fills the description box
Save `.github/pull_request_template.md` on the default branch and every new pull request starts from it. Keep it short.

## Draft pull requests
at: Draft pull requests. If your work is not ready
A draft cannot be merged. Use it for early feedback; mark it ready when it is.

## The tabs
at: The tabs. The pull request page has a Conversation tab
Files changed shows the diff of the whole branch. Read it yourself first. Comment on a line or a block.

## Review states
at: A reviewer finishes a review with one of three choices
Comment, approve or request changes.

## Suggestions
at: You cannot approve or request changes on your own pull request
You cannot approve your own pull request. A suggestion is a replacement the author commits with one button.

## Merge methods
at: Merge methods. When it is time, GitHub offers up to three ways
The repository's settings decide which methods are offered. The choice is a team decision (Lesson 4.6).

## Three ways to merge
at: Create a merge commit: like git merge --no-ff
Merge commit keeps all commits plus one. Squash makes one commit. Rebase replays commits in a line with new IDs.

## Delete the branch
at: Delete the branch. After the merge the page offers
Delete the branch after merging. It can be restored from the page, and a setting can do it automatically.

## Why it matters
at: The pull request is where teams decide
Review, tests and talk sit on one page. Small, well-described pull requests get reviewed. The merge method shapes your history.

## In your repo
at: Read only. Adding a template at work changes
Read three merged pull requests, check allowed merge methods and the template. Agree before changing the template.
