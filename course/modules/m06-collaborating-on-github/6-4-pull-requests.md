# Lesson 6.4 · Pull requests

**Covers:** the pull request (PR) flow: branch, push, open the request; the description and reviewers; draft pull requests; the Files changed tab; the review states comment, approve and request changes; suggestions; the three merge methods on GitHub; deleting the branch afterwards; the pull request template `.github/pull_request_template.md`. **Does not cover:** choosing the team's merge method (Lesson [4.6](../m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md)), pull requests from a fork (Lesson [6.5](6-5-pull-requests-from-a-fork-and-collaborators.md)), how a team reviews well (Lesson [7.4](../m07-team-practices/7-4-code-reviews.md)), and required reviews and branch protection (Module [8](../m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)).

## 1 · The idea

A **pull request** is a proposal: "my branch has changes, please look and then merge them into yours." It is not a Git feature but a GitHub one, built on top of branches. Git alone could merge the branches in one command (Lesson [2.4](../m02-branches/2-4-merging-basics.md)). The pull request adds what teams actually need before that command: a page where people see exactly what changes, discuss it, ask for fixes and approve it.

**The flow, in order:**

1. **Branch.** Make a branch for one piece of work (Lesson [2.2](../m02-branches/2-2-creating-and-switching-branches.md)) and commit on it.
2. **Push.** `git push -u origin <branch>` sends the branch to GitHub and links the two (Lesson [3.5](../m03-remotes/3-5-tracking-branches-and-staying-in-sync.md)). GitHub often answers with a link, and shows a banner on the repository page, offering to open a pull request for the branch you just pushed.
3. **Open.** Choose the **base** (the branch that receives the work, usually `main`) and the **compare** branch (yours). Give it a title and a description.
4. **Review.** People read, comment and approve. You push more commits to the same branch; the pull request updates by itself.
5. **Merge.** Someone merges it; the pull request closes.
6. **Clean up.** The branch is deleted, and everyone updates `main`.

**The description** is the part people skip and regret. Say what changed, why, and how to check it. Link the issue with a closing keyword, such as `Fixes #1` (Lesson [6.2](6-2-issues.md)), so the issue closes by itself on merge. In the side panel of the page you can also pick **reviewers** (people you ask to look), **assignees**, **labels** and more.

**A pull request template** fills the description box with your team's questions. Save a Markdown file as `.github/pull_request_template.md` on the default branch, and every new pull request starts from it. (A `pull_request_template.md` in the repository root or in `docs/` also works.) Keep it short: a template with twenty boxes is ticked without reading. The [kit](../../kit/issue-and-pr-templates.md) has one with four sections.

**Draft pull requests.** If your work is not ready but you want early feedback, or want the page to exist as a visible "work in progress", open it as a **draft**. A draft cannot be merged, and it tells people it is not yet ready for review. When you are ready, press the button on the page that marks it ready for review.

**The tabs.** The pull request page has a Conversation tab (the description and talk), a Commits tab, a Checks tab (automatic tests, Module 11) and the one that matters most: **Files changed**. It shows the diff of the whole branch against the base, the same kind of diff as in Lesson [1.6](../m01-repository-basics/1-6-viewing-diffs.md). Read it as a reviewer would, even on your own pull request: you will catch things you missed in the editor. Hover over a line number to comment on that line, or drag over several lines to comment on a block.

**Review states.** A reviewer finishes a review with one of three choices:

- **Comment:** feedback with no verdict.
- **Approve:** "this is good to merge."
- **Request changes:** "this must change first." Repositories can be set so that merging is blocked until the change is made (Module 8).

You cannot approve or request changes on your own pull request. A reviewer can also write a **suggestion**: a comment containing a replacement for the highlighted lines, shown as a small diff. The author presses one button to commit it to the branch, so a typo fix takes seconds instead of a round trip.

**Merge methods.** When it is time, GitHub offers up to three ways to merge, and the repository's settings decide which are available:

- **Create a merge commit:** like `git merge --no-ff`. All the branch's commits stay, plus a merge commit.
- **Squash and merge:** all the branch's commits become one new commit on the base branch (Lesson [4.3](../m04-merge-strategies-and-conflicts/4-3-squash.md)). The branch's own commits are not part of `main`'s history.
- **Rebase and merge:** the branch's commits are replayed on top of the base, one by one, with no merge commit (Lesson [4.2](../m04-merge-strategies-and-conflicts/4-2-rebase.md)). The commits get new IDs.

Which one is right is a team choice (Lesson [4.6](../m04-merge-strategies-and-conflicts/4-6-choosing-the-teams-strategy.md)).

**Delete the branch.** After the merge the page offers to delete the branch. Do it: the work is in `main`, and a deleted branch can be restored from the same page while it is still fresh. A repository setting can delete merged branches automatically.

## 2 · Why it matters

- **The pull request is where teams decide.** Everything before the merge (review, tests, discussion) happens on one page with a permanent record.
- **A short, well-described pull request gets reviewed.** One idea, a clear description and a linked issue turn "later" into "now".
- **A template asks the same good questions every time.** Nobody has to remember what to include.
- **The merge method shapes your history.** The button you press decides whether `main` keeps every commit, one commit per pull request, or a straight line.

## 3 · Try it

Twenty-five minutes in `practice-sandbox`. You will add the pull request template through a pull request, and close the issue "Add a pull request template" from Lesson [6.2](6-2-issues.md). Replace the number `1` below with that issue's number if it differs.

1. Branch from an up-to-date `main`:

```bash
cd ~/git-practice/practice-sandbox
git switch main
git pull
git switch -c add-pr-template
```

2. Copy in the template, look at it, and commit it:

```bash
cp ~/git-github-course/course/kit/files/.github/pull_request_template.md .github/pull_request_template.md
git status -s
git add .github/pull_request_template.md
git commit -m "Add pull request template"
```

3. Push the branch and link it to GitHub:

```bash
git push -u origin add-pr-template
git branch -vv
```

4. **On GitHub:** open the repository page and use the banner for your new branch, or the Pull requests area, to open a pull request into `main`. Make it a **draft** first. In the description, write `Fixes #1`.
5. **On GitHub:** open the Files changed tab. Comment on one line of the template. Mark the pull request ready for review. Add yourself as assignee. Then leave a review on your own pull request: you will find you can comment but not approve it.
6. **On GitHub:** merge the pull request with the method your Lesson 4.6 notes prefer (any works), and delete the branch. Check that issue #1 closed by itself.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 6.4`. It reads only your repository, and expects the state after step 3: the branch `add-pr-template` exists and holds `.github/pull_request_template.md` with the headings What changed, Why, How to test and Checklist and at least one checklist item; the branch follows `origin/add-pr-template` and GitHub has its latest commit. It cannot see the pull request itself. Run it before the cleanup below, because the cleanup deletes the branch.

**What you should see:** (1) `Switched to a new branch 'add-pr-template'`. (2) `git status -s` shows `?? .github/pull_request_template.md`; the commit prints `[add-pr-template a1b2c3d] Add pull request template` (your ID differs). (3) The push lists ` * [new branch]      add-pr-template -> add-pr-template` and `branch 'add-pr-template' set up to track 'origin/add-pr-template'.`; GitHub may add lines starting `remote:` with a link for opening the pull request. `git branch -vv` shows `* add-pr-template a1b2c3d [origin/add-pr-template] Add pull request template` above your `main`. (4) The description box is empty now, because the template is not on `main` yet: that is why the template needs its own pull request. (6) The page says the pull request was merged, the issue shows "closed", and the branch is deleted.

**Afterwards, clean up on your computer:**

```bash
git switch main
git pull
git fetch --prune
git branch -d add-pr-template
```

`git pull` brings the merged template into `main`; `--prune` forgets `origin/add-pr-template`, which no longer exists. If you chose squash, `git branch -d` refuses with "not fully merged", because squashing made a new commit. Check with `git log --oneline` that your change is in `main`, then use `git branch -D add-pr-template` (Lesson [4.3](../m04-merge-strategies-and-conflicts/4-3-squash.md)). Open a new pull request to see your template prefill the description.

## 4 · In your repo

Read only. Adding a template at work changes every pull request for everybody, so agree first.

- Open three recently merged pull requests. Could a newcomer tell from each description what changed, why and how to check it?
- Which merge methods does the repository allow (Settings, then the General area), and which do people actually use?
- Is there a pull request template? Is every box on it ticked on every pull request?

Questions to bring to the team:

- What must every pull request description say?
- When do we use drafts, and who is asked to review what?
- Do we delete branches automatically after merge?

## 5 · Check yourself

1. What does `git push -u origin add-pr-template` do for a pull request? **It sends the branch to GitHub and links it to `origin/add-pr-template`, so GitHub can open a pull request for it.**
2. Which tab shows the whole branch's diff? **Files changed.**
3. What are the three review states? **Comment, approve and request changes.**
4. What does a draft pull request mean? **The work is not ready to merge; it cannot be merged until marked ready for review.**
5. Where does the template file go, and when does it take effect? **At `.github/pull_request_template.md`, on the default branch; pull requests opened after that start from it.**

## 6 · Playbook note

In section 6 of your team Git playbook, add a row "Pull request rules": what the description must contain, how big a pull request may be, how many approvals before merge, and whether drafts are used. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About pull requests", "Creating a pull request", "Reviewing proposed changes in a pull request", "Incorporating feedback in your pull request" and "Creating a pull request template for your repository" (check the current pages).
- Git documentation: `git-push` manual page.
- roadmap.sh, "Git and GitHub": topic names for pull requests (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A pull request is a proposal: my branch has changes, please look, then merge them into yours.

It is not a Git feature. It is a GitHub feature, built on branches. Git could merge in one command. The pull request adds what teams need first: a page where people see what changes, discuss it, ask for fixes and approve.

The flow has six steps. One: make a branch and commit on it. Two: push it with git push dash u origin and the branch name. Three: open the pull request. Choose the base, the branch that receives the work, and the compare, which is yours. Four: review. Five: merge. Six: delete the branch and update main.

[ pause ]

The description is the part people skip and regret. Say what changed, why, and how to check it. Link the issue: Fixes hash one. In the side panel pick reviewers, assignees and labels. To save writing the same questions each time, add a template: a Markdown file called pull request template, in the dot github folder, on the default branch.

Not ready? Open a draft. It cannot be merged, and it tells people you want early eyes, not a verdict.

The tab that matters is Files changed. It is the diff of the whole branch. Read it yourself first. Hover a line number to comment on that line.

A review ends in one of three ways. Comment. Approve. Or request changes. You cannot approve your own. And a reviewer can write a suggestion: a replacement for the highlighted lines that the author commits with one button.

[ pause ]

Merging gives three choices, depending on the repository's settings. A merge commit keeps every commit and adds one. Squash turns the whole branch into a single commit. Rebase replays the commits in a line. Which one is right is a team choice, from lesson four point six.

After the merge, delete the branch. The work is in main.

Try it now. Make a branch, add the template, push, open a draft, comment on a line, merge, and watch the issue close by itself.

[ pause ]

At work, ask: what must every description say, and how big may a pull request be? Small pull requests get reviewed. Huge ones get approved without being read.

</details>
