# Lesson 8.2 · Organizations

**Covers:** what a GitHub organization is and how it differs from a personal account; owners and members; base permission; creating a free organization for practice; the organization profile; moving a repository into an organization; enterprise accounts, mentioned only. **Does not cover:** repository roles and branch protection (Lesson [8.1](8-1-collaborators-and-members.md)), teams inside an organization (Lesson [8.3](8-3-teams-and-code-owners.md)), billing and plan choices, or security settings of the whole organization (Lesson [14.1](../m14-more-github-features/14-1-security-features.md)).

## 1 · The idea

A personal account is a person. A work project should not belong to one person, because people change jobs, go on holiday and forget passwords. An **organization** is a shared account that owns repositories, and people belong to it. Think of the difference between a flat you rent in your own name and a company that rents an office: the office stays when one employee leaves.

**What an organization has.**

- Its own name and address (`github.com/<organization>`), its own repositories, and its own profile page.
- **Members**, who are people with personal accounts that joined it. Nobody shares a login: each person keeps their own account and signs in with it (Lesson [5.1](../m05-github-essentials/5-1-your-github-account.md)).
- **Owners**, a special kind of member who can manage everything: people, settings, billing and every repository. Keep at least two owners, so the organization is never locked when one of them is away. Keep the number small, because an owner can do anything.
- **Outside collaborators**, as in Lesson [8.1](8-1-collaborators-and-members.md).
- **Teams**, groups of members (Lesson [8.3](8-3-teams-and-code-owners.md)).

**Base permission.** This is the role that every member gets on every repository of the organization, before any team or person adds more. It is set in the organization's Settings, in the area for member privileges, and the usual choices are none, read, write and admin. The safest start is **read** (or none, if members should not even see every repository). More access is then added on purpose, through teams. A base permission of write or admin hands every member the power to change every repository, including ones they have never seen.

**Other member privileges** live in the same area: who may create repositories, whether repositories may be public, whether members may invite outsiders and whether forking of private repositories is allowed. As of December 2026, some of these choices are available only on paid plans.

**Creating a free organization for practice.** As of December 2026, GitHub offers a free plan for organizations, so you can make one for the course at no cost and without payment details. Check that the screen you see says free before you continue, and stop if it asks for a card. The area to start in is the plus menu on any GitHub page, with the choice for a new organization. You pick a name (it is public and must be unique), a contact email that is yours, and whether the organization belongs to you or to a company. Choose the personal option for practice, and a name that does not contain your employer's name.

**The organization profile.** The organization page can show a name, a description, a link, a location and a public README for the profile. It is the first thing outsiders see, so keep it short and true. Look at it in the organization's Settings, under the profile area.

**Moving a repository into an organization.** A repository can be **transferred**: in its Settings, at the bottom, in the area for risky actions, there is a transfer option. You choose the new owner, and you need the right to create repositories there. The history, issues, pull requests, stars and watchers move with it. The old web address and the old clone address keep working for a while by redirecting, but update your remotes anyway (`git remote set-url origin ...`, Lesson [3.2](../m03-remotes/3-2-managing-remotes.md)). Transfer is possible in both directions, so a practice repository can be moved in and out.

**Enterprise accounts.** A company with many organizations can group them under an **enterprise account**, which adds policies and billing across all of them. This course does not set one up; if your company has one, ask who runs it, because some of your settings may be fixed from there.

## 2 · Why it matters

- **A shared owner outlives people.** Work that sits in someone's personal account is lost or stuck when they leave.
- **Base permission is the quiet default.** It decides what hundreds of members can do without anyone choosing it.
- **A few owners, never one and never many.** Two or three keep the organization reachable without handing out too much power.
- **Transfer is possible but not trivial.** Doing it early costs little; doing it after a year of links costs a lot.

## 3 · Try it

Twenty-five minutes. The GitHub part uses a practice organization of your own, never your employer's.

1. **On GitHub, in your browser:** create a free practice organization. Use a name such as `<your-username>-practice` and your own contact email. Look at the plan screen: it must say free. Open the organization's Settings and find three areas: the profile, the member privileges (base permission) and the people list. Set the base permission to read. Add a one-line description in the profile.
2. Optional: transfer your `practice-sandbox` repository into the new organization (the repository's Settings, risky actions, transfer), then look at the redirect. Only do this if you are happy to move it; you can move it back the same way. If you did, update your remote (replace the names with yours):

```bash
cd ~/git-practice/practice-sandbox
git remote set-url origin https://github.com/<practice-organization>/practice-sandbox.git
git remote -v
```

3. Back in the practice repository for this module, add the facts you found to the access map from Lesson 8.1:

```bash
cd ~/git-practice/team-lab
cat >> access-map.md <<'MAP'

### Organization owners

- @sam-example
- @robin-example

### Base permission

Base permission: read. Members see every repository and get more access through teams.
MAP
```

4. Commit it:

```bash
git add access-map.md
git commit -m "Add organization owners and base permission"
git log --oneline
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 8.2`. It reads the committed `access-map.md` in `~/git-practice/team-lab` and checks for an owners section with at least two names and a base permission of read or none.

**What you should see:** (1) the organization page opens with your description; the member privileges area shows the base permission you chose. (2) If you transferred it, the old address redirects to the new one, and `git remote -v` shows your new address twice, marked `(fetch)` and `(push)`. (4) `[main 4d5e6f7] Add organization owners and base permission` and `1 file changed, 9 insertions(+)`, then three commits in `git log --oneline`. Your codes will differ.

## 4 · In your repo

Read only. Do not change organization settings, move repositories or invite anyone at work without agreement.

- If you can see your organization's Settings, read the member privileges area. What is the base permission? Who may create repositories?
- Open the people list. How many owners are there? Do you know them all?
- Look at the profile page of your organization as an outsider would.

Questions to bring to the team:

- Who are the owners, and is there a second one on holiday cover?
- What should the base permission be, and who decides?
- Do any work repositories still live in someone's personal account?

## 5 · Check yourself

1. Why does a team project belong in an organization? **So it is owned by a shared account that outlives any one person.**
2. How many owners should an organization have? **A small number, at least two, so it is never locked and never over-powered.**
3. What is base permission? **The role every member gets on every repository before teams or individuals add more.**
4. Which base permission is the safest start? **Read (or none), with more access added through teams.**
5. What happens to issues and history when you transfer a repository? **They move with it, and the old address redirects for a while.**

## 6 · Playbook note

In section 8 of your team Git playbook, add two rows: "Organization owners" (names, and who is the cover) and "Base permission" (the level, and who may change it). Mark each decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About organizations", "Setting base permissions for an organization", "Transferring a repository" and "About enterprise accounts" (check the current pages).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A personal account is a person. A work project should not belong to one person, because people change jobs, go on holiday, and forget passwords. An organization is a shared account that owns repositories, and people belong to it.

Think of a company renting an office. The office stays when one employee leaves.

Everyone keeps their own personal account. They join the organization as members. A few members are owners. Owners manage everything: people, settings, billing. Keep at least two, so you are never locked out. Keep the number small, because an owner can do anything.

[ pause ]

The setting to know is base permission. It is the role every member gets on every repository, before any team adds more. Start with read, or none. Then give more access on purpose, through teams. A base permission of write gives every member the power to change every repository, even the ones they have never opened.

You can create a free organization to practice. Check that the screen says free, and stop if it asks for a card. Choose a name that does not include your employer.

[ pause ]

A repository can move into an organization with a transfer, in its settings under the risky actions. History, issues and pull requests come with it. The old address redirects for a while, but fix your remote with git remote set-url.

Companies with many organizations may have an enterprise account on top. If yours does, ask who runs it, because some settings may be fixed from there.

Now try it. Create the practice organization, set the base permission to read, and add the owners and base permission to your access map.

</details>
