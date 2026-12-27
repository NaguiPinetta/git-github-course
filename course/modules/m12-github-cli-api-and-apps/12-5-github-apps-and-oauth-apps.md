# Lesson 12.5 · GitHub Apps and OAuth Apps

**Covers:** what a GitHub App and an OAuth App are and how they differ from a personal access token; App permissions and installation; installation tokens; why Apps are the better choice for team automation; fine-grained and classic personal access tokens; reviewing installed apps, authorized OAuth apps and tokens; least privilege. **Does not cover:** writing an App's code or registering one step by step (the GitHub Docs pages "Building GitHub Apps" do), the automatic job token in a workflow (Lesson [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md)), receiving the events an App subscribes to (Lesson [12.6](12-6-webhooks.md)), or security features such as secret scanning (Lesson [14.1](../m14-more-github-features/14-1-security-features.md)).

## 1 · The idea

Think of getting into an office building. A **personal access token** is your own key card, copied for a script: it opens every door you can open, and if you leave the company, the copy stops working or, worse, keeps working. An **OAuth App** is a visitor badge you sign for a third-party service, so it can enter as you. A **GitHub App** is a staff badge issued to a robot: it has its own name, opens only the doors on its list, only in the rooms where it was installed, and the key it is handed each morning expires by lunchtime.

**GitHub App.** An App is registered by a person or an organization (in the Settings area called "Developer settings"). The registration says:

- the **permissions** it needs, one by one, each as no access, read or write (for example issues: write, contents: read, pull requests: write, and nothing else);
- the **events** it wants to hear about (Lesson [12.6](12-6-webhooks.md));
- who may **install** it.

An owner of an account or organization then **installs** it, on all repositories or only the ones they pick. The App has its own identity: what it does shows up as `app-name[bot]`, not as a person.

**Installation tokens.** An App never keeps a long-lived token. It proves who it is with a **private key** (a file you download once when you register it) and asks GitHub for an **installation access token**: a token for one installation, with only that App's permissions and repositories, that expires after about an hour. A script asks for a new one each time it runs. The private key is the secret to guard: store it in a secret store, never in the repository, and replace it if it leaks. An App can also act on behalf of a user who authorizes it, limited to what both the App and the user may do.

**OAuth App.** An older design. A user clicks "Authorize", and the service receives a token that acts **as that user**, within coarse **scopes** such as `repo`, which covers every repository the user can reach. The token lasts until it is revoked. OAuth Apps have no "install on these repositories only". Organizations can restrict which OAuth Apps may see their data. Use one only when a service you trust offers nothing else.

**Personal access tokens (PATs).** A PAT is a token you make for yourself. A **fine-grained** PAT is limited to one owner, to repositories you select, to named permissions, and has an expiry date. A **classic** PAT has broad scopes and can reach everything you can. As of December 2026, fine-grained tokens are the better choice for a PAT, and some features may still need a classic one: read the docs for that feature before you fall back. Organizations can require approval for fine-grained tokens and can limit classic ones.

**Which one for team automation?** Roughly, from simplest to most flexible:

- **The job token** (`GITHUB_TOKEN`) for work inside one repository's workflow: temporary, repository-only, and its permissions are set in the workflow (Lesson [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md)). Start here.
- **A GitHub App** when automation must work across repositories, needs rights the job token cannot have, must start other workflows (events made with the job token do not), or should outlive any one person. It is owned by the team, short-lived, narrow, and visible in the audit log under its own name.
- **A fine-grained PAT** for a personal script or a short trial, with an expiry date and one repository. Not for the team's shared automation: it belongs to a person, runs as that person, and breaks or becomes a risk when they leave.
- **A classic PAT or an OAuth App**: only when nothing else works, with an owner and a review date.

**Reviewing what has access.** A short review is enough. Four times a year, in your account Settings and in the organization's Settings (look for the areas named Applications, Third-party access, GitHub Apps and Personal access tokens), list three things: the **installed GitHub Apps** (does each still need every permission it has, and on which repositories?), the **authorized OAuth Apps** (do we still use them?), and the **tokens** (whose, what scope, when does each expire?). Remove what nobody can explain. **Least privilege** means giving each App or token the smallest permission and the fewest repositories that do the job, and turning the rest off.

**If a key or token leaks,** revoke it at once (App private keys can be deleted in the App's settings; tokens in the owner's Settings), then make a new one. A token or key in a chat, a commit or a log is burned.

## 2 · Why it matters

- **Automation should not depend on one person.** An App's token does not vanish when someone leaves, and a person's token should not run the team's jobs.
- **Short and narrow beats long and broad.** An hour-long token on three repositories does little harm if it leaks; a classic token with `repo` scope can read everything its owner can.
- **Audits become readable.** `app-name[bot]` in the history says what happened and which automation did it.
- **Old access piles up.** Tokens and OAuth authorizations that nobody remembers are a common way into an account, so a short regular review pays for itself.

## 3 · Try it

Twenty minutes in `~/git-practice/gh-lab`, offline. Step 5 is optional and only looks at your own settings pages.

1. Read the permissions of a pretend App installation:

```bash
cd ~/git-practice/gh-lab
cat sample/app-installation.json
```

2. List the permissions that are **write**, one per line:

```bash
mkdir -p out
node -e '
const inst = JSON.parse(require("node:fs").readFileSync("sample/app-installation.json", "utf8"));
for (const [name, level] of Object.entries(inst.permissions)) if (level === "write") console.log(name);
' > out/write-permissions.txt
cat out/write-permissions.txt
```

3. The App is called `example-triage-bot`: it labels issues and comments on pull requests. Which write permission does it **not** need? Write the name (or names) to remove, one per line, in `out/remove.txt`:

```bash
echo "administration" > out/remove.txt
```

Decide for yourself first; the one above is not the only way to think about it, but the bot has no reason to administer a repository.

4. Start your access-review page in `notes/app-review.md`: a title line and three sections, Installed GitHub Apps, Authorized OAuth Apps and Personal access tokens, with one question under each:

```bash
mkdir -p notes
cat > notes/app-review.md <<'EOF'
# App review

## Installed GitHub Apps
- Does each app still need every permission it has?

## Authorized OAuth Apps
- Do we still use each one?

## Personal access tokens
- Is each token fine-grained, with an expiry date?
EOF
```

5. Optional, online. In your own GitHub account's Settings, open the areas for installed GitHub Apps, authorized OAuth Apps and Personal access tokens. Only look. Write in `notes/app-review.md` the names of any you do not recognise (names only, never a token value).

**Check your work:** run `node ~/git-github-course/practice/check.mjs 12.5`. It reads `out/write-permissions.txt`, `out/remove.txt` and `notes/app-review.md`, and checks that no file contains something that looks like a token. The Check it card after the review paragraph asks you to write your own version of the page.

**What you should see:** (1) A JSON object for `example-triage-bot` with a `permissions` object: `metadata` and `contents` and `actions` are `read`; `issues`, `pull_requests` and `administration` are `write`; and `events` of `issues` and `pull_request`. (2) Three lines: `issues`, `pull_requests` and `administration`. (3) No output. (4) No output. (5) Lists you recognise, and maybe a few you do not.

## 4 · In your repo

Read-only. Do not revoke or remove anything before you ask.

- In the organization's Settings, which GitHub Apps are installed, on which repositories, and with which permissions? Who installed each?
- Which OAuth Apps have been authorized, and is there a rule on which are allowed?
- Which scripts use a personal token? Who owns each, and could the job token or an App replace it?
- Are fine-grained tokens allowed or require approval? Do classic tokens still exist?

Questions to bring to the team:

- Who may install an App or approve a token request, and how do we record the reason?
- When do we do the access review, and who removes what nobody recognises?

## 5 · Check yourself

1. How is an App's installation token different from a classic personal access token? **It is for one installation, has only the App's permissions and repositories, and expires after about an hour; a classic token is broad and long-lived.**
2. Why is a personal token a poor choice for team automation? **It belongs to one person and acts as them, so it breaks or becomes a risk when they leave.**
3. What is the private key of a GitHub App for? **To prove the App's identity when it asks for a short-lived installation token. Guard it like a password.**
4. Which token do you try first for a job inside one repository's workflow? **The job token, `GITHUB_TOKEN`, with the smallest `permissions:`.**
5. What does least privilege mean for an App? **The smallest set of permissions and repositories that gets the job done.**

## 6 · Playbook note

In section 12 of your team Git playbook, write one line: which kind of token does our team automation use (job token, App or fine-grained token), and who reviews installed Apps, authorized OAuth Apps and tokens, and how often? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About creating GitHub Apps", "Authenticating as a GitHub App installation", "Managing your personal access tokens", and "About OAuth app access restrictions".
- GitHub Docs: "Reviewing your authorized applications" and "Reviewing your security log".
- OWASP, "Principle of Least Privilege" (general security reading).
- roadmap.sh, "Git and GitHub": the topic names "GitHub Apps" and "OAuth Apps" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of getting into an office building. A personal access token is your own key card, copied for a script. It opens every door you can open. If you leave the company, the copy either stops working, or worse, keeps working.

An OAuth App is a visitor badge you sign for a third-party service, so it can come in as you.

A GitHub App is a staff badge for a robot. It has its own name. It opens only the doors on its list, only in the rooms where it was installed. And the key it is handed each morning expires by lunchtime.

[ pause ]

When you register an App, you choose its permissions one by one: issues, write. Contents, read. Nothing else. Someone with the right to do so installs it, on all repositories or just a few.

The App keeps a private key. It uses the key to ask GitHub for an installation token, which lasts about an hour and covers only what the App was given. The private key is the secret to guard.

An OAuth App is the older design. The token acts as the user, with coarse scopes, and lasts until it is revoked.

[ pause ]

For personal access tokens, prefer fine-grained ones: selected repositories, named permissions, an expiry date.

For team automation, start with the job token inside a workflow. When you need more reach, or the automation must outlive a person, use a GitHub App. It's owned by the team, short-lived, narrow, and visible in the audit log under its own name.

[ pause ]

And every few months, review. List the installed Apps and what they can do. List the authorized OAuth Apps. List the tokens, and when they expire. Remove what nobody can explain.

If a key or token leaks, revoke it at once and make a new one.

Try it now on a pretend installation: list its write permissions, decide which one it doesn't need, and start your review page.

</details>
