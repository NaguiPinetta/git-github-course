# Lesson 6.5 · Pull requests from a fork, and collaborators

**Covers:** contributing to someone else's repository through a fork: syncing, branching from `upstream/main`, pushing to your fork and opening a pull request across repositories; the "allow edits by maintainers" option; inviting collaborators to a personal repository and what they can do; how pull requests from forks differ for automation (Actions secrets, mentioned for Module 11). **Does not cover:** forking and the `upstream` remote themselves (Lesson [6.1](6-1-forking-and-cloning.md)), the pull request page in general (Lesson [6.4](6-4-pull-requests.md)), organization roles and teams (Module [8](../m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)) or GitHub Actions in detail (Module [11](../m11-github-actions/11-1-workflows-and-yaml-syntax.md)).

## 1 · The idea

Lesson [6.4](6-4-pull-requests.md) had two branches in one repository. A pull request from a **fork** has the same page, but its two branches live in two different repositories: the **base** is a branch of the original (the receiving side) and the **head** is a branch of your fork (the side that holds your work). The maintainer never gives you access. You send a request, and they decide.

**The contribution recipe.** Assume you forked, cloned your fork and added `upstream` (Lesson [6.1](6-1-forking-and-cloning.md)).

1. **Read first.** Look for a `CONTRIBUTING` file and for open issues on the same topic. For anything larger than a small fix, open an issue to ask whether the change is wanted, before you spend days on it.
2. **Fetch.** `git fetch upstream`, so you know where the original is today.
3. **Branch from `upstream/main`,** not from your old `main`: `git switch -c <name> upstream/main`. Your work then starts exactly where the project is now, and the pull request contains only your commits.
4. **Commit,** one idea per commit, in the style the project asks for.
5. **Push to your fork:** `git push -u origin <name>`. The `-u` also replaces the branch's link to `upstream/main` with a link to your fork, which is what you want: you can only push to your own copy.
6. **Open the pull request.** On your fork's page, GitHub offers a banner for the branch you pushed. Check that the base repository is the original and its base branch is `main`, and that the compare side is your fork and branch. Write the description for a stranger and link the issue (`Fixes #12`).
7. **Answer the review.** Add commits to the same branch and push; the pull request updates. If `main` moved on and your branch now conflicts, bring it up to date: fetch, then merge or rebase `upstream/main` into your branch.

**Allow edits by maintainers.** In the side area of a pull request from a fork there is a checkbox that lets people with write access to the original push to your branch in your fork. It is meant for small fixes the maintainer would rather make than ask for. Leave it on unless you have a reason; you can turn it off at any time. It does not give them access to anything else in your fork.

**Collaborators.** Forks are for people you do not give access to. For people you trust with a repository of yours, you can invite them as **collaborators**. On a personal repository, you do this in the repository's Settings, in the area for collaborators and access, by searching for a GitHub user name or email address. The person receives an invitation and must accept it; until then they have no access. As of December 2026 an unaccepted invitation expires after a while, so re-invite if it lapses.

What can a collaborator do on a personal repository? A collaborator can read, clone and **push** to the repository, so they can create branches, open and merge pull requests, and manage issues and labels. They cannot change the repository's settings, add or remove other collaborators, change its visibility or delete it: those stay with the owner. Personal repositories have only these two levels. Organizations offer more roles, such as triage, maintain and admin, and teams (Module 8). Because a personal collaborator can push, a collaborator can also push straight to `main` unless you protect it, which is another reason to agree on a pull request habit first.

**Fork or collaborator?** The same question as in Lesson 6.1, with a person attached. For a stranger or a one-off contribution, a fork. For a regular teammate, a collaborator (or, at work, an organization team), so they push branches and open pull requests inside one repository.

**Pull requests from forks and automation.** GitHub Actions can run tests on pull requests (Module 11). For a pull request from a fork, the workflow runs with limited rights: by default it does not get the repository's **secrets**, and its token is read-only. The reason is simple: otherwise anyone could fork, change the workflow to print the secrets, and open a pull request. For the same reason, first-time contributors' workflows may wait for a maintainer to approve them. This is why a test that needs a secret can pass on a team branch and be skipped on a fork. Module 11 shows how to handle it safely.

## 2 · Why it matters

- **This is how open-source and cross-team work happens.** The original's owner stays in control, and you still get your change reviewed and merged.
- **Branching from `upstream/main` keeps the pull request clean.** A branch built on a stale `main` drags old differences into the review.
- **Pushing is the owner's right.** Knowing that a collaborator can push explains why teams add branch rules before they add collaborators.
- **Secrets and forks do not mix.** Understanding this early prevents both leaked secrets and puzzling "why did the test not run" questions.

## 3 · Try it

Twenty minutes, on your computer, in the `fork-lab` from Lesson [6.1](6-1-forking-and-cloning.md). If you did not do 6.1, build it and add `upstream` first (the first step below).

1. Skip this if `fork-lab/my-clone` already has an `upstream` remote:

```bash
bash ~/git-github-course/practice/m06-fork.sh
cd ~/git-practice/fork-lab/my-clone
git remote add upstream ../upstream.git
git fetch upstream
```

2. Let the maintainer move on, then fetch:

```bash
cd ~/git-practice/fork-lab/my-clone
bash ~/git-github-course/practice/m06-upstream-moves.sh
git fetch upstream
```

3. Make your contribution branch from the original's latest `main`:

```bash
git switch -c add-vegetarian-note upstream/main
git branch -vv
```

4. Make one change and commit it:

```bash
printf '\nVegetarian dishes are marked (V).\n' >> README.md
git add README.md
git commit -m "Explain the (V) mark in the README"
```

5. Push to your fork, and see where the branch landed:

```bash
git push -u origin add-vegetarian-note
git branch -vv
git ls-remote --heads upstream
git ls-remote --heads origin
```

6. **On GitHub, as a reading step:** open any public repository you like, look for the fork button and the "contributing" link in its tabs, and imagine opening a pull request from your fork's branch. Find the checkbox for edits by maintainers in a pull request form, without submitting anything. Then, in `practice-sandbox`'s Settings, open the collaborators area and read what an invitation offers. Do not invite anyone you do not know.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 6.5`. It reads only `fork-lab/my-clone`: `origin` and `upstream` are two different remotes, the branch `add-vegetarian-note` exists, starts from the latest `upstream/main`, has a commit of its own, follows `origin/add-vegetarian-note`, and is on your fork; and nothing was pushed to the original.

**What you should see:** (2) `Maintainer pushed to upstream.git: Add Thursday menu` (or Wednesday, if you skipped the merge in Lesson 6.1) and a fetch line `a3d90ec..267fd3a  main -> upstream/main` (your IDs differ). (3) `Switched to a new branch 'add-vegetarian-note'`, `branch 'add-vegetarian-note' set up to track 'upstream/main'.`, then `git branch -vv` shows your new branch tracking `[upstream/main]` and `main` tracking `[origin/main]`, still at the older commit. (4) `[add-vegetarian-note 483dabd] Explain the (V) mark in the README` and ` 1 file changed, 2 insertions(+)`. (5) The push prints ` * [new branch]      add-vegetarian-note -> add-vegetarian-note` and `branch 'add-vegetarian-note' set up to track 'origin/add-vegetarian-note'.`; `git branch -vv` now shows `[origin/add-vegetarian-note]`; `ls-remote` for `upstream` lists only `refs/heads/main`, and the one for `origin` lists `main` and `add-vegetarian-note`, each with a long ID.

## 4 · In your repo

Read only. Everything about access at work is a decision for the team.

- Does your team use forks, or collaborators and branches? Look at the "forked from" line and at the list of people with access (a repository's Settings, collaborators or access area, if you may see it).
- Open a pull request from a fork, if the repository has any (or an open-source project you use). What did the maintainer ask for?
- Does any workflow use a secret? Would it work on a pull request from a fork?

Questions to bring to the team:

- Who may be a collaborator on repositories in a personal account, and who approves it?
- Do outside contributors use forks, and who reviews their pull requests?
- Do pull requests from forks need a maintainer's approval before automation runs?

## 5 · Check yourself

1. Why branch from `upstream/main` and not from your old `main`? **Your branch then starts exactly where the original is today, so the pull request holds only your commits.**
2. Where do you push your contribution, and why not to `upstream`? **To your fork (`origin`); you have no right to push to the original.**
3. What does "allow edits by maintainers" do? **It lets people with write access to the original push to the branch of your pull request in your fork.**
4. What can a collaborator on a personal repository not do? **Change settings, manage other collaborators, change visibility or delete the repository.**
5. Why might a workflow secret be missing on a pull request from a fork? **By default GitHub does not give secrets to workflows triggered from forks, so a fork's author cannot read them.**

## 6 · Playbook note

In section 6 of your team Git playbook, add a row "Outside contributors and access": who may contribute through forks, who may be a collaborator, and who approves both. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Creating a pull request from a fork", "Allowing changes to a pull request branch created from a fork", "Inviting collaborators to a personal repository" and "Permission levels for a personal account repository" (check the current pages).
- GitHub Docs: the page on using secrets in GitHub Actions, for the rule about forks (Module 11 uses it).
- roadmap.sh, "Git and GitHub": topic names for forks and collaborators (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A pull request from a fork has the same page as any other, but its two branches live in two different repositories. The base is a branch of the original, the side that receives. The head is a branch of your fork, the side that holds your work. The maintainer never gives you access. You send a request. They decide.

The recipe has seven steps. Read first: look for a contributing file and for open issues. For big changes, ask in an issue before you spend days. Fetch upstream. Branch from upstream slash main, not from your old main. Commit. Push to your fork, with dash u. Open the pull request, and check the base is the original. Then answer the review by pushing more commits to the same branch.

[ pause ]

Why branch from upstream slash main? Because then your branch starts exactly where the project is today, and the pull request holds only your work. Branch from a stale main, and old differences sneak into the review.

There is a checkbox on a fork pull request: allow edits by maintainers. It lets people with write access to the original push to your branch. It is for small fixes they would rather make themselves. Leave it on unless you have a reason.

[ pause ]

Collaborators are the other path. On a personal repository you invite a person in Settings. They accept. Then they can push, open and merge pull requests, and manage issues. They cannot change settings, add people or delete the repository. Personal repositories have only these two levels. Organizations add more.

One more thing. Automation. On a pull request from a fork, workflows run with limited rights. No secrets, and a read-only token. Otherwise anyone could fork, print your secrets in a workflow, and send a pull request. Module eleven shows how to handle this.

Try it now. In the fork lab, let the maintainer move on, fetch, branch from upstream slash main, commit, push to your fork, and check that the original did not change.

[ pause ]

At work, decide who may be a collaborator and who may contribute through a fork. Write it down.

</details>
