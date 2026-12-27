# Lesson 8.1 · Collaborators and members

**Covers:** who can reach a repository on GitHub: collaborators on a personal repository, members and outside collaborators of an organization; the five repository roles (read, triage, write, maintain, admin); least privilege; reviewing who has access; and the three branch protection choices for `main` (who may push, required reviews, required checks). **Does not cover:** creating an organization and its base permission (Lesson [8.2](8-2-organizations.md)), teams and code owners (Lesson [8.3](8-3-teams-and-code-owners.md)), the pull request itself (Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md)) or how reviews are done (Lesson [7.4](../m07-team-practices/7-4-code-reviews.md)).

## 1 · The idea

Think of a building with keys. A visitor can look through the window. A colleague has a key to the office. The caretaker has a key to the boiler room too. Nobody needs every key, and a good building manager knows who holds which one. GitHub works the same way, and the keys are called **roles**.

**Personal repository.** A repository under your own account has one owner (you) and **collaborators** you invite. Personal repositories have only these two levels, so a collaborator can push code but cannot change the repository's settings.

**Organization repository.** An organization (Lesson [8.2](8-2-organizations.md)) has **members**, who belong to the organization, and **outside collaborators**, who do not belong to it but were given access to one or more of its repositories. Contractors and people from other companies are usually outside collaborators, because they should see only what their job needs.

**The five repository roles** in an organization, from least to most:

- **Read**: look at the code, open issues, comment. For people who only follow the work.
- **Triage**: read, plus manage issues and pull requests (labels, assignees, closing) without writing code.
- **Write**: push branches and merge pull requests, as far as the rules for `main` allow.
- **Maintain**: write, plus manage the repository without the dangerous settings, such as releases and some project settings.
- **Admin**: everything, including changing visibility, deleting the repository and changing branch protection.

As of December 2026, some plans also allow custom roles, and a few settings depend on the plan. The names and the order above stay the same.

**Least privilege** means giving each person the smallest role that lets them do their job. Most people need write, some need triage, very few need admin. If someone only comments, read is enough. Extra access costs nothing today and a lot on the day an account is stolen, or someone clicks the wrong button.

**Who has access?** Open the repository's Settings, then the area for collaborators and teams (called Access, or Collaborators and teams, depending on the version). It lists every person and team with their role. In an organization, the people list of the organization also shows members and outside collaborators. Look at it on a schedule, for example every quarter, and remove who no longer needs access.

**Protecting `main`.** Roles say who *can* write. A **branch protection rule** (or a **ruleset**, its newer and more flexible form) says what *anyone*, even an admin by default, must do to change a branch. Find it in the repository's Settings, under Branches or Rules. Three choices matter first:

- **Who may push.** Turn on "require a pull request before merging" so nobody pushes straight to `main`. Some plans can also restrict who may merge or bypass the rule.
- **Required reviews.** Ask for at least one approving review, and decide whether new commits cancel old approvals.
- **Required checks.** Choose the status checks (tests, a build) that must pass before the merge button works (Module [11](../m11-github-actions/11-1-workflows-and-yaml-syntax.md)).

As of December 2026, whether these rules work on private repositories depends on the plan, so check yours before you promise the team anything.

## 2 · Why it matters

- **A short key list limits mistakes and theft.** One compromised account can only do what its role allows.
- **Roles replace guesswork.** "Can Kim label issues?" is answered by one word: triage.
- **Protected `main` keeps the shared line stable.** A required review and a green build catch most mistakes before they reach everyone.
- **A written access map survives people.** When someone leaves or joins, you know what to remove or give.

## 3 · Try it

Twenty minutes. The local part builds an access map file; the GitHub part is read-only unless you have a second account of your own.

1. Make the practice repository for this module:

```bash
bash ~/git-github-course/practice/m08-team-lab.sh
cd ~/git-practice/team-lab
git ls-files
```

2. **On GitHub, in your browser:** open your `practice-sandbox` repository's Settings and find the area that lists collaborators. Note who is there (probably only you). If you have a second account of your own, invite it with the read role, then remove it again. Next open the area for branch protection or rulesets and read the options, without saving anything.
3. Write an access map for `team-lab`. Use the names below, or your own invented names, and keep the four columns:

```bash
cat > access-map.md <<'MAP'
# Access map for team-lab

Last reviewed: 2026-12-14

| Person or team | Role | Why | Review date |
|---|---|---|---|
| @sam-example | admin | Owns the repository and its settings | 2027-03-14 |
| @robin-example | write | Core developer, merges reviewed pull requests | 2027-03-14 |
| @kim-example | triage | Sorts issues and labels, does not change code | 2027-03-14 |
| @lee-example | read | Contractor, reads code and comments | 2027-03-14 |

### Main branch protection

- Who may push to main: nobody directly; every change arrives by pull request.
- Required reviews: one approving review, from someone other than the author.
- Required checks: the CI check named "build" must pass before merge.
MAP
```

4. Commit it and look at the result:

```bash
git add access-map.md
git commit -m "Add access map"
git status --short
git log --oneline
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 8.1`. It reads `~/git-practice/team-lab` and checks that the committed `access-map.md` has the four columns, at least three rows, valid roles, no more than half of the rows set to admin, review dates and a main-branch section. Use the Check it card after this one to try the same table in the browser.

**What you should see:** (1) the script prints `Ready:` and the folder, then seven file names, from `.github/workflows/ci.yml` to `src/styles.css`. (2) The collaborators area lists only you; the protection area shows its options. (4) `[main 1a2b3c4] Add access map` and `1 file changed, 16 insertions(+)`; `git status --short` prints nothing; `git log --oneline` shows `Add access map` above `Start team-lab`. Your commit codes will differ.

## 4 · In your repo

Read only. Do not change access, invite anyone or save a rule at work without agreement.

- Open your work repository's Settings, and look at the list of people and teams with access. Does every row have a reason you can name? Is anyone on the list who left the team?
- Count the admins. Is that number small on purpose?
- Look at the protection rules for `main` (you may only be able to see them, which is fine).

Questions to bring to the team:

- Who owns the access list, and when did anyone last review it?
- Can anyone push straight to `main` today? Should they?
- Which checks and how many approvals does a pull request need?

## 5 · Check yourself

1. What is the difference between a member and an outside collaborator? **A member belongs to the organization; an outside collaborator does not, and only has access to the repositories they were added to.**
2. Name the five repository roles from least to most access. **Read, triage, write, maintain, admin.**
3. What does least privilege mean? **Giving each person the smallest role that lets them do their job.**
4. Which three choices protect `main` first? **Who may push (pull request required), required reviews and required status checks.**
5. How often should you review who has access? **On a schedule the team sets, for example every quarter, and whenever someone joins or leaves.**

## 6 · Playbook note

In section 8 of your team Git playbook, add a row "Who reviews access, and how often": a name, a rhythm, and where the access map lives. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Repository roles for an organization", "Permission levels for a personal account repository", "Managing teams and people with access to your repository" and "About protected branches" (check the current pages).
- GitHub Docs: "About rulesets" for the newer form of branch protection.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a building with keys. A visitor can look through the window. A colleague has a key to the office. The caretaker also has the key to the boiler room. Nobody needs every key.

On GitHub, the keys are called roles.

On a personal repository there are two levels: you, the owner, and the collaborators you invite. In an organization there are members, who belong to it, and outside collaborators, who do not, but were given one or two repositories. Contractors are usually outside collaborators.

Five roles for a repository. Read: look and comment. Triage: manage issues and pull requests, no code. Write: push branches and merge. Maintain: write, plus running the repository. Admin: everything, including deleting it.

[ pause ]

The rule of thumb is least privilege. Give the smallest role that does the job. Most people need write. A few need triage. Very few need admin.

Then look at the list. In the repository settings, find who has access, and ask for each name: do they still need this? Do it every quarter, and whenever someone joins or leaves.

[ pause ]

Roles say who can write. A branch protection rule, or a ruleset, says what everyone must do to change main. Three choices first. Require a pull request, so nobody pushes straight to main. Require at least one approving review. And require the checks, the tests and the build, to pass before the merge button works.

Whether these rules work on private repositories depends on your plan. Check it before you promise anything.

Now try it. Build an access map in a file: person, role, why, and a review date. Commit it. That file is the start of the access map you will take to work.

</details>
