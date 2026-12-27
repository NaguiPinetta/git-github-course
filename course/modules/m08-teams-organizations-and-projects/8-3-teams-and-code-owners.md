# Lesson 8.3 · Teams and code owners

**Covers:** teams and nested teams in an organization; mentioning a team and requesting its review; giving a team access to repositories; the `CODEOWNERS` file (where it lives, its syntax, the rule that the last matching line wins, teams as owners); requiring code-owner review for `main`. **Does not cover:** creating the organization (Lesson [8.2](8-2-organizations.md)), the roles themselves (Lesson [8.1](8-1-collaborators-and-members.md)), how to review well (Lesson [7.4](../m07-team-practices/7-4-code-reviews.md)) or ignore patterns (Lesson [1.4](../m01-repository-basics/1-4-ignoring-files-with-gitignore.md)), whose pattern style is close to CODEOWNERS.

## 1 · The idea

Giving a role to each person, one by one, does not scale. A hospital does not give each nurse a separate key list: it has wards, and a ward has access to the ward's rooms. A **team** is the same idea: a named group of organization members that you give access to repositories once, and that people join or leave.

**Teams.** Teams live in an organization (Lesson [8.2](8-2-organizations.md)), in the area for teams. A team has a name, a description and members. You give it a role on each repository it needs (read, triage, write, maintain or admin), so adding a person to the team gives them that role everywhere the team has it. **Nested teams** make a tree: a child team, such as `web-team`, sits under a parent such as `engineering`. The child inherits the repository access of its parent, and a mention of the parent also reaches the child's members. Keep the tree shallow.

**Mentioning and review requests.** Writing `@example-org/web-team` in an issue or pull request comment notifies every member of that team. Asking a team to review a pull request puts the request on the team, and GitHub can then notify the whole team or pick one or two members for you, depending on the team's notification settings. Use a team mention for "someone here should look", and a personal mention for "I need you".

**Code owners.** A **code owner** is a person or team that is responsible for part of the code. You write the list in a file named `CODEOWNERS`. GitHub then asks the owners for review automatically on every pull request that touches their files.

**Where it lives.** Put it in `.github/CODEOWNERS`, or in the repository root, or in `docs/`. If more than one exists, GitHub reads the first one it finds, looking in `.github/` first, then the root, then `docs/`. The file used is the one on the branch the pull request targets.

**Syntax.** Each line is a path pattern, then one or more owners. Lines starting with `#` are comments.

```
# Default owner for everything
*          @example-org/maintainers

# One folder
/docs/     @example-org/docs-team

# Every file with an extension, anywhere
*.js       @example-org/web-team

# Two owners: both are asked
/scripts/  @example-org/maintainers @sam-example
```

Patterns look like those in `.gitignore`, with limits: a leading `/` anchors to the repository root, a trailing `/` means a folder and everything below it, `*` is a wildcard, and `**` crosses folders. You cannot negate with `!` and you cannot use `[ ]` ranges. An owner is `@username`, `@organization/team` or an email address of a user.

**The last matching line wins.** If a file matches several lines, only the **last** one counts, and earlier ones are ignored for that file, they are not added together. That is why the broad rule `*` goes first and narrower rules come after it. If you want two owners for a path, write both on its line.

**Owners must be able to write.** An owner who has no write access to the repository is ignored, and a team has to be visible and have write access. GitHub shows errors in the file's view, so open the file after you commit it.

**Making it count.** A file alone only *requests* a review. To make it required, turn on **require review from code owners** in the branch protection rule or ruleset for `main` (repository Settings, Branches or Rules, inside the pull request requirement; Lesson [8.1](8-1-collaborators-and-members.md)). Then the merge button waits for an owner's approval. As of December 2026, the availability of this setting on private repositories depends on the plan.

## 2 · Why it matters

- **Teams make access one decision, not twenty.** Add a person to the team, and everything follows.
- **Code owners put the right eyes on the right change.** Nobody has to remember who knows the deploy script.
- **The last-match rule is a classic trap.** A narrow rule that forgets a second owner silently removes the first.
- **A CODEOWNERS file is code.** It is reviewed, versioned and fixed like any other file, and it protects itself if you list `/.github/` in it.

## 3 · Try it

Twenty minutes in `team-lab`. The teams below are placeholders: a real organization would have its own.

1. In `~/git-practice/team-lab`, preview what each pattern would touch. Git's own path matching is close to CODEOWNERS' (not identical, and GitHub's rules decide):

```bash
cd ~/git-practice/team-lab
git ls-files docs
git ls-files '*.js' '*.css'
git ls-files scripts .github
```

2. Write the CODEOWNERS file, with the broad rule first:

```bash
cat > .github/CODEOWNERS <<'OWNERS'
# Everything has a default owner. Later lines win over earlier ones.
*            @example-org/maintainers

# Documentation
/docs/       @example-org/docs-team

# Front-end code
*.js         @example-org/web-team
*.css        @example-org/web-team

# Automation and deployment: tighter control
/.github/    @example-org/maintainers
/scripts/    @example-org/maintainers
OWNERS
```

3. Commit it:

```bash
git add .github/CODEOWNERS
git commit -m "Add CODEOWNERS"
git log --oneline
```

4. **On GitHub, in your practice organization from Lesson 8.2:** open the area for teams, create a team called `web-team` and a child team under it, add yourself, and give the team read access to your sandbox repository. Then open the repository's rule area for `main` and read where "require review from code owners" is, without saving anything.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 8.3`. It reads `.github/CODEOWNERS` in `~/git-practice/team-lab` and checks that it is committed, is valid, starts with a `*` rule, names a team, protects the `.github/` folder and that every pattern matches a file that exists. Use the Check it card after this one to try the syntax in the browser.

**What you should see:** (1) two files for `docs`, then `src/app.js` and `src/styles.css`, then `.github/workflows/ci.yml` and `scripts/deploy.sh`. (3) `[main 7a8b9c0] Add CODEOWNERS` and `1 file changed, 13 insertions(+)`, then `Add CODEOWNERS` at the top of `git log --oneline`. (4) The team page lists you as a member; the child team appears under its parent. Your commit codes will differ.

## 4 · In your repo

Read only. Do not add or change teams, the file or the rule at work without agreement.

- Look for `.github/CODEOWNERS`, `CODEOWNERS` or `docs/CODEOWNERS` in your work repository. Is there one? Does GitHub show errors on it?
- List your top-level folders with `ls`. Which of them has a clear owner in your head, and which does not?
- Open the teams area of your organization. Which teams exist, and who is on them?

Questions to bring to the team:

- Who should own the deploy and CI files?
- Do we want code-owner review to be required, or only requested?
- Who keeps the team lists current?

## 5 · Check yourself

1. What is a team for? **To give a named group of people access once, so adding a person to the team gives them that access.**
2. Where may a CODEOWNERS file live? **In `.github/`, the repository root or `docs/`; GitHub uses the first one it finds in that order.**
3. If a file matches three CODEOWNERS lines, which counts? **The last matching one.**
4. Why does the `*` rule go first? **Because later, narrower rules override it; at the end it would override everything.**
5. How do you make owner review required? **Turn on "require review from code owners" in the branch protection rule or ruleset for `main`.**

## 6 · Playbook note

In section 8 of your team Git playbook, add a row "Code owners": which folders have owners, which team owns them, and whether the review is required or only requested. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About teams", "About code owners" and "Managing a branch protection rule" or "About rulesets" (check the current pages).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Giving a role to each person, one by one, does not scale. A hospital does not give each nurse a list of keys. It has wards, and a ward has access to its rooms.

A team is that idea. A named group of organization members. You give the team a role on a repository once, and people join or leave the team. Teams can be nested: a web team under an engineering team, and the child inherits what the parent has.

Write the team name with an at sign and the organization in front, and everyone on the team is notified. Ask a team for review, and GitHub can notify them all, or pick someone.

[ pause ]

Now code owners. A file called CODEOWNERS says who is responsible for which files. It lives in the dot github folder, the root, or docs. Each line is a path pattern, then the owners. Star is everyone. A slash docs slash is the docs folder. Star dot J S is every JavaScript file.

And here is the rule people forget: the last matching line wins. They are not added up. So the broad rule, star, goes first, and narrower rules go below it.

[ pause ]

The file alone only requests a review. To require it, turn on require review from code owners in the protection rule or ruleset for main. Then the merge waits for an owner.

One more thing. Owners must have write access, and teams must be visible, or they are ignored. After you commit the file, open it on GitHub. It shows errors.

Now try it. Write a CODEOWNERS for the practice project, commit it, and create a team in your practice organization.

</details>
