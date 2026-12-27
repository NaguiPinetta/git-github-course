# Lesson 7.3 · Pull request guidelines

**Covers:** the team's written rules for a pull request: small and with one purpose; a description that says what, why and how to test; screenshots for visible changes; a link to the issue; opening as a draft until ready; reading your own diff first; keeping the branch up to date with `main`. **Does not cover:** how a pull request works on GitHub: opening, merging and the buttons (Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md)), the pull request template file (the [issue and PR templates](../../kit/issue-and-pr-templates.md) kit tool), how reviewers read it (Lesson [7.4](7-4-code-reviews.md)), or which merge button to press (Lesson [4.6](../m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md)).

## 1 · The idea

Think of handing a colleague a parcel to inspect. A small parcel with a clear label ("one broken lamp, replace the bulb") gets looked at at once. A huge unlabelled box gets put on the floor "for later". A **pull request** (PR) is a parcel for review: your branch, offered to the team. How you pack it decides how fast and how well it is reviewed.

Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md) showed the mechanics. The rules below are the team's habits on top of them.

- **Small.** Keep it small enough to be reviewed in one sitting. Your team picks a rough limit, for example "about a screen's worth of changed lines, or a few files". Large work is split into a chain of small pull requests. Small ones get reviewed sooner, more carefully and are easier to undo.
- **One purpose.** One pull request fixes one bug or adds one feature. If the title needs "and", it is two. Do not slip in unrelated clean-ups: they hide in the diff and make the review harder.
- **A description that does the reviewer's first job.** Say three things:
  - **What** changed, in a few lines.
  - **Why**: the problem, or a link to the issue.
  - **How to test**: the steps a reviewer can follow, and what they should see.
- **Screenshots for anything visible.** A picture of the page before and after saves a reviewer from running your branch.
- **Link the issue.** Write `Closes #31` (or `Fixes #31`) in the description. When the pull request is merged into the default branch, GitHub closes that issue. Use `Refs #31` if the work is only part of it.
- **Open it as a draft until it is ready.** A **draft pull request** shows work in progress and asks for early feedback, without asking anyone to approve. Mark it ready when you want a review.
- **Review your own diff first.** Read the diff as a reviewer would, before anyone else does. You will find leftover debug lines, stray files and half-finished ideas. This is the cheapest review there is.
- **Keep it up to date with `main`.** If `main` moved on, bring your branch up to date (merge or rebase `main` into it, as your team chose in Lesson [4.6](../m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md)) before asking for review, and again if conflicts appear. Say in a comment if you do, so reviewers are not surprised.

Also check that the automatic checks pass (Module [11](../m11-github-actions/README.md)) before you ask a person to read it.

## 2 · Why it matters

- **Review time is the team's scarcest time.** A clear, small pull request respects it, and gets a faster answer.
- **Small pull requests are safer.** Fewer changes mean fewer places for a bug to hide, and a simple undo.
- **The description is the history.** Months later, the pull request is where people look to learn why a change was made.
- **Self-review catches the cheap mistakes**, so reviewers can spend their attention on the design.

## 3 · Try it

Fifteen minutes. You are the author of a small change and you prepare its pull request.

1. Build the practice repository. It has a branch with one commit ahead of `main`:

```bash
bash ~/git-github-course/practice/m07-review-me.sh
cd ~/git-practice/review-me
```

2. Measure the pull request, the way GitHub will show it (three dots: what the branch added since it left `main`):

```bash
git log --oneline main..HEAD
git diff --stat main...HEAD
```

3. Review your own diff, as a reviewer would:

```bash
git diff main...HEAD
```

4. Write the description in a file named `pr-description.md` in the same folder, with a title line and the sections `What`, `Why`, `How to test` and `Linked issue`. This is a template to adapt. (On GitHub, the title goes in its own box and the description in another; the title line here is only so the file can be checked. Headings of the third level, `###`, look better than big ones inside a pull request.)

```markdown
# Add a percentage discount to the order total

### What
`orderTotal` takes an optional second argument, a discount in per cent.

### Why
Customers with a voucher should pay less.

### How to test
1. Call `orderTotal` with one item that costs 10.
2. Pass 10 as the discount.
3. You should get 9.

### Linked issue
Closes #31
```

Do not change `order.js` yet and do not commit `pr-description.md`. In real work you would also remove anything you do not want a reviewer to see; here, leave the code as it is for Lesson [7.4](7-4-code-reviews.md).

**Check your work:** run `node ~/git-github-course/practice/check.mjs 7.3`. It looks at `~/git-practice/review-me`: the branch is still one commit ahead of `main`, and `pr-description.md` has the sections What, Why and How to test and a line such as `Closes #31`.

**What you should see:** (1) The script prints `Ready: ` and the path of the new folder. (2) One line, `c06c934 Add discount to the order total` (your ID differs), and `order.js | 7 ++++++-` followed by `1 file changed, 6 insertions(+), 1 deletion(-)`. (3) A diff of `order.js`: you can see a `console.log` line that was added with the discount; a reviewer would ask about it. (4) No output: the file is only created. `git status --short` would show `?? pr-description.md`.

## 4 · In your repo

Look at recent pull requests, read-only, in the browser on GitHub (the repository's Pull requests tab, then Closed), and in the terminal:

```bash
git log --oneline --merges -10
git diff --stat origin/main...HEAD
```

- Open three recently merged pull requests. How many changed files and lines does each show? Does the description say what, why and how to test?
- Is the issue linked? Does the title say what the change does?
- Is there a pull request template already (Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md))? Do people fill it in?

Questions to bring to the team:

- What is "too big" for us, in lines or files, and who may say "please split this"?
- When must a pull request be a draft, and who moves it to ready?
- Who brings the branch up to date with `main` when it falls behind: the author, always?

## 5 · Check yourself

1. Why keep a pull request to one purpose? **It is faster to review and safer to undo; a mixed change hides problems.**
2. What three things should a description say? **What changed, why, and how to test it.**
3. What does `Closes #31` do? **When the pull request is merged into the default branch, GitHub closes issue 31.**
4. What is a draft pull request for? **Showing work in progress and asking for early feedback without asking for approval.**
5. What is a self-review? **Reading your own diff as a reviewer would, before asking anyone else, to catch leftovers and mistakes.**

## 6 · Playbook note

In section 7 of your team Git playbook, write the pull request rules: the size limit, whether a description with what, why and how to test is required, when to use a draft, and who brings a branch up to date. Mark each decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About pull requests", "Linking a pull request to an issue" and "Creating a pull request" (the draft option).
- Git documentation: `git-diff` manual page, the section on `<commit>...<commit>`.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 5, "Distributed Git".
- roadmap.sh, "Git and GitHub": topic name "Pull request guidelines" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of handing a colleague a parcel to inspect. A small parcel with a clear label gets looked at right away. A huge unlabelled box gets put on the floor for later. A pull request is a parcel for review. How you pack it decides how fast it's reviewed, and how well.

Here are the team's habits.

Small. Small enough to review in one sitting. If the work is big, split it into a chain of small pull requests.

One purpose. One bug, or one feature. If the title needs the word "and", it's two pull requests.

A description that does the reviewer's first job. What changed. Why, or a link to the issue. And how to test it: the steps, and what they should see. For anything you can see on screen, add a screenshot.

[ pause ]

Link the issue. Write "Closes number thirty-one" in the description, and GitHub closes the issue when the pull request is merged into the default branch.

Open it as a draft while it's not ready. A draft says: work in progress, early feedback welcome, no approval yet.

Read your own diff first. You'll find the debug line you forgot, the stray file, the half idea. It's the cheapest review there is.

And keep the branch up to date with main, so the reviewer sees what will really be merged.

[ pause ]

Try it. Build the practice repo, measure the change with git diff stat, read your own diff, and write the description in a file. Then look at three merged pull requests at work. Do they tell you what, why, and how to test?

</details>
