# Security baseline

**Question it answers:** which security features does every repository of ours switch on, who reads the alerts and how fast, and what do we decide about signing commits and using AI tools? Module 14 builds it. It lands in your work repository as `SECURITY.md` and `.github/dependabot.yml`, and its answers fill section 14 of the [team Git playbook](team-playbook.md).

Copy the ready files from [`files/`](files/): [`SECURITY.md`](files/SECURITY.md) to the repository root (or `.github/`), and [`.github/dependabot.yml`](files/.github/dependabot.yml). Change only the lines marked `CHANGE`, and put them in through a pull request. Mark every answer **decided**, **guess (?)** or **open**, and put a name next to every open item. As of December 2026, which features exist on which plan differs, so for each one write "on", "off" or "not on our plan".

## Features to switch on

Open the repository's Settings, in the security area (Code security or Advanced Security). Do the switching with the person who owns the repository (Lesson [14.1](../modules/m14-more-github-features/14-1-security-features.md)).

| Feature | What it gives you | Switch on? | Owner of its alerts |
|---|---|---|---|
| Security policy (`SECURITY.md`) | Tells people how to report a problem | Always | |
| Private vulnerability reporting | A private "Report a vulnerability" button | Yes, if someone will read the reports | |
| Dependency graph | The list of packages you use; the base for alerts | Yes | |
| Dependabot alerts | A warning when a package has a known vulnerability | Yes | |
| Dependabot security updates | A pull request with the fix | Yes, for repositories with good tests | |
| Dependabot version updates (`dependabot.yml`) | Scheduled pull requests that keep packages and actions current | Yes, with grouping | |
| Secret scanning | An alert when a key or token is found in code or history | Yes | |
| Push protection | Blocks a push that contains a secret | Yes | |
| Code scanning (CodeQL, default setup) | Finds common flaws in your own code | Yes, for supported languages | |
| Dependency review on pull requests | Shows new dependencies and their known problems before merge | Yes, if available | |
| Branch rule: require signed commits | Only verified commits can be merged | Only after the decision below | |

## Decisions

**Who owns alerts and how fast?** An alert nobody owns is the same as none. Name one person or team per repository, and a backup.

| Severity | Look at it within | Fix or decide within |
|---|---|---|
| Critical | 1 working day | A few days, or a written reason |
| High | 3 working days | About 2 weeks |
| Medium and low | Weekly review | Next planned work |

These times are a starting point, not a rule: write the ones your team can keep. Put the same promise, in plain words, under "What to expect" in `SECURITY.md`.

**Push protection.** Decide who may bypass it, with which reason, and who reviews the bypasses. A secret that gets through is rotated first, the history cleaned later (Lesson [9.7](../modules/m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md)).

**Signed commits.** Options: (1) nobody signs, (2) tags and releases are signed, (3) every commit is signed and `main` requires it. Each step costs setup for every person: a key, a place to add it on GitHub, and an editor that signs. Start with the tags that become releases (Lesson [10.1](../modules/m10-tags-releases-and-hooks/10-1-tags.md)). Require signed commits only when the team is ready to support everyone. A signature shows who made a commit; it does not review the code.

**AI tools (Lesson [14.2](../modules/m14-more-github-features/14-2-copilot-and-github-models.md)).** Answer these in the playbook before people decide alone:

- Which AI tools may be used on company code, and who decided?
- What may never be pasted: secrets, personal data, customer data, code with a licence that forbids sharing?
- Is AI-written code reviewed like any other code, and does the author say when AI helped?
- Who owns the organization's Copilot settings, if the company uses it?

## Using the ready files

1. **`SECURITY.md`.** Change the supported versions, the contact (a mailbox a team reads), the response times and the disclosure rule. Keep the four headings; the course checks look for them.
2. **`.github/dependabot.yml`.** Keep `github-actions`. Keep the `npm` block only if the repository has a `package.json` and a lock file (change `directory` if they are in a folder); otherwise change the ecosystem to yours (`pip`, `maven`, `gradle`, `gomod`, `cargo`, `docker`) or remove the block. Keep the grouping, so people review one pull request, not twenty.
3. **Name a reviewer** for Dependabot pull requests (a code owner works, Lesson [8.3](../modules/m08-teams-organizations-and-projects/8-3-teams-and-code-owners.md)) and check after a week that the first pull requests arrived.

## Fill-in table for playbook section 14

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Who owns security alerts per repository, and in what time do we look at critical and high ones? | | | |
| Which security features are on (alerts, security updates, secret scanning, push protection, code scanning), and which are not on our plan? | | | |
| Who may bypass push protection, and who reviews it? | | | |
| Do we sign commits, only tags, or nothing, and who sets up the keys? | | | |
| Which AI tools may be used, what may never be pasted, and how is AI-written code reviewed? | | | |
| Who approves Marketplace apps and third-party actions, and do we use Codespaces, Pages or Packages? | | | |

## Done when

- [ ] `SECURITY.md` is on `main` with its four headings and a contact that a team reads, and the Security tab shows it.
- [ ] `.github/dependabot.yml` lists `github-actions` and your language's ecosystem, and a person is named for its pull requests and for alerts.
- [ ] Dependency graph, Dependabot alerts, secret scanning with push protection and code scanning are on, or the playbook says why not and who decided.
- [ ] The playbook states the signed-commits decision and the AI-use rules.
- [ ] Every answer in playbook section 14 is marked decided, guess (?) or open, and every open item has a name next to it.
