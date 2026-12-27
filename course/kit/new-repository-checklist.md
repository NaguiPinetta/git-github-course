# New repository checklist

**Question it answers:** what must we decide, and write down, every time we create a repository? Module 5 builds it. It lands in your work repository as a `README.md` (from the [README template](files/README-template.md)) and the checklist itself fills section 5 of the [team Git playbook](team-playbook.md).

Use it before you press the create button, and again for a repository that already exists but was never checked. Mark every answer **decided**, **guess (?)** or **open**, and put a name next to every open item. Visibility, the owner and the license are decisions for the team, not for one person (Lesson [5.5](../modules/m05-github-essentials/5-5-creating-repositories-private-and-public.md)).

## The checklist

- [ ] **Name.** Short, lower case, words joined with hyphens, and it says what the repository is for. Check that no repository with that name exists already.
- [ ] **Owner.** A personal account or an organization (Lesson [8.2](../modules/m08-teams-organizations-and-projects/8-2-organizations.md)). Work repositories belong to the organization, so they outlive any one person.
- [ ] **Visibility decision.** Public, private or (in organizations that offer it) internal. Who decided, and where is it written down? Making a repository public later shows its entire history.
- [ ] **Description.** One line, shown in search results and at the top of the page.
- [ ] **README.** Written from the [template](files/README-template.md), with all six sections and no `[FILL IN` marker left (Lesson [5.6](../modules/m05-github-essentials/5-6-the-project-readme.md)).
- [ ] **`.gitignore`.** Started from the [.gitignore and never-commit list](gitignore-and-never-commit.md) or a GitHub template, cut down to your stack (Lesson [1.4](../modules/m01-repository-basics/1-4-ignoring-files-with-gitignore.md)).
- [ ] **License.** The license that applies, in a `LICENSE` file, or a plain internal-use statement in the README. Ask your company; it is a legal choice.
- [ ] **Default branch.** Named `main` (or the name your [branching policy](branching-policy.md) says).
- [ ] **Branch protection.** Decided in Module 8 (Lesson [8.1](../modules/m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)); until then write "open".
- [ ] **Templates.** Issue and pull request templates come from Module 6 (Lesson [6.4](../modules/m06-collaborating-on-github/6-4-pull-requests.md)); or start from a template repository if your team has one.
- [ ] **CODEOWNERS.** Who must review which files (Lesson [8.3](../modules/m08-teams-organizations-and-projects/8-3-teams-and-code-owners.md)).
- [ ] **Security.** Secret scanning, dependency alerts and a security contact come from Module 14 (Lesson [14.1](../modules/m14-more-github-features/14-1-security-features.md)).
- [ ] **Empty or not.** If a local repository already exists, create the GitHub repository empty, then `git remote add origin ...` and `git push -u origin main`.

## Fill-in table for playbook section 5

Copy the rows into section 5 of the [team Git playbook](team-playbook.md).

| # | Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | How do people sign in from Git: HTTPS with a credential manager, or SSH? | | | |
| 2 | Work account or personal account, and which email on commits? | | | |
| 3 | Who may create repositories, under which owner? | | | |
| 4 | Visibility: what is the default, and who may approve public? | | | |
| 5 | Which license, or internal-use line, applies to our repositories? | | | |
| 6 | Who owns each README and keeps it current? | | | |
| 7 | Which notification level should people watch the main repository at? | | | |
| 8 | Do new repositories start from a template? Which? | | | |
| 9 | Default branch name for new repositories | | | |

## Done when

- [ ] The repository has a `README.md` that answers what it is, why it exists, how to install and run it, how to contribute, who to ask and which license applies, with no `[FILL IN` marker left.
- [ ] Someone who did not write the README followed its install steps on a fresh clone and they worked.
- [ ] This checklist is filled in for the repository: owner, visibility decision, description, `.gitignore`, license and default branch.
- [ ] The team agreed how people sign in (HTTPS or SSH) and which email appears on commits.
- [ ] Every answer in playbook section 5 is marked decided, guess (?) or open, and every open item has a name next to it.
