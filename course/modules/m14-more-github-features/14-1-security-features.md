# Lesson 14.1 · Security features

**Covers:** `SECURITY.md` and private vulnerability reporting; Dependabot alerts, security updates and version updates; secret scanning and push protection; code scanning with CodeQL; the dependency graph and dependency review; signed commits and tags, and the Verified badge. **Does not cover:** keeping workflow actions current and pinning them (Lesson [11.7](../m11-github-actions/11-7-workflow-status-and-marketplace-actions.md)), secrets inside workflows (Lesson [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md)), removing a leaked secret from history (Lesson [9.7](../m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md)), or who may do what in the organization (Lesson [8.1](../m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)).

## 1 · The idea

Think of a building. You fit locks, but you also put a sign on the door saying whom to call about a broken window, an alarm that goes off when someone leaves a key in the lock, an inspector who checks each new delivery, and a seal on every parcel you send out. GitHub has a tool for each of these. This lesson names them, and you practise two you can do on your own computer.

**`SECURITY.md`** is the sign on the door. It is a file in the repository root (or in `docs/` or `.github/`) that tells people how to report a vulnerability and what to expect. GitHub shows it under the repository's Security tab. **Private vulnerability reporting** is a repository setting that adds a "Report a vulnerability" button: the reporter writes to the maintainers in private, and the two sides can discuss and prepare a fix before anything is public. Without it, people either stay silent or post the problem in a public issue.

**Dependabot** is GitHub's helper for the packages you use. It does three different jobs, and people mix them up:

- **Dependabot alerts** tell you that a package you depend on has a known vulnerability. They use the dependency graph (below) and GitHub's advisory database.
- **Dependabot security updates** open a pull request that moves the package to a fixed version, when an alert has one.
- **Dependabot version updates** open pull requests on a schedule to keep packages and actions current, with or without a vulnerability. You switch them on with the file `.github/dependabot.yml`. **Grouping** puts many small updates into one pull request, so the team reviews one pull request, not twenty.

**Secret scanning** looks through the repository, including its history, for strings that look like real keys and tokens, and raises an alert. **Push protection** works earlier: it stops a `git push` that contains such a string, and tells the pusher which file and line. A person can bypass it by giving a reason, so decide who reviews bypasses. A secret that has been pushed is burned: rotate it first, clean the history later.

**Code scanning** checks your own code for common flaws. **CodeQL** is GitHub's engine for it: it treats code as data and runs queries over it. The easy route is **default setup**, in the repository's Settings, in the security area under Code scanning: GitHub picks the languages it finds and runs the scan on pushes, pull requests and a schedule, with no file to write. **Advanced setup** is a workflow file you own and edit. Findings appear in the Security tab and as notes on pull requests.

**The dependency graph** lists the packages your repository uses, read from manifests and lock files. It is the base of Dependabot alerts. **Dependency review** shows, on a pull request, which dependencies it adds or changes and whether they have known vulnerabilities, before you merge.

**Signed commits and tags.** Anyone can type any name and email into Git, so a commit's author line proves nothing. A **signature** is a cryptographic stamp made with a private key that only you hold. Git can sign with an SSH key (the easiest, used here), a GPG key, or an X.509 certificate. To check a signature Git needs the matching public key, kept in an **allowed signers** file for SSH. On GitHub you add the public key to your account as a **signing key** (Settings, SSH and GPG keys; the same key may also serve as an authentication key, but each is added separately). Commits and tags that verify then show a **Verified** badge. A signature proves who made a commit, not that its code is safe.

As of December 2026, which of these features are on by default, and which need a paid plan for private repositories, depends on your plan. Look at the repository's Settings (the security area) rather than assuming.

## 2 · Why it matters

- **A reporting path turns a finder into a helper.** Without `SECURITY.md`, a stranger who finds a hole has no safe place to say so.
- **Most breaches come through a dependency or a leaked key,** not through clever attacks on your own code. Alerts, grouped updates and push protection are cheap and catch the common cases.
- **Signing makes "who did this" checkable.** It matters most where releases and tags are trusted by others.
- **Every feature needs an owner.** An alert nobody reads is the same as no alert.

## 3 · Try it

Twenty-five minutes, in a new practice folder. Nothing here touches GitHub or your own Git settings: the script makes a throwaway key and uses repository-local settings only.

1. Build the lab and go in:

```bash
bash ~/git-github-course/practice/m14-security-lab.sh
cd ~/git-practice/security-lab
git config --local --list | grep -E 'gpg|signing'
```

2. Write `SECURITY.md` with four headings, and commit it:

```bash
cat > SECURITY.md <<'EOF'
# Security policy

## Supported versions

Only the latest release of security-lab gets security fixes.

## Reporting a vulnerability

Please do not open a public issue for a security problem. Use "Report a vulnerability" under the
Security tab, or email security@example.com.

## What to expect

We reply within 3 working days, and we tell you when a fix is planned.

## Disclosure

We ask you to keep the details private until a fix is released.
EOF
git add SECURITY.md
git commit -m "Add SECURITY.md"
```

3. Write `.github/dependabot.yml` for actions and npm, with grouping, and commit it:

```bash
cat > .github/dependabot.yml <<'EOF'
version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly

  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
    open-pull-requests-limit: 5
    groups:
      minor-and-patch:
        update-types: ["minor", "patch"]
EOF
git add .github/dependabot.yml
git commit -m "Add Dependabot for actions and npm"
git log --format='%h %G? %s'
```

4. Turn on signing for this repository only, make a signed commit, and read its signature:

```bash
git config commit.gpgsign true
echo "Commits here are signed." >> README.md
git add README.md
git commit -m "Describe signing in the README"
git log --show-signature -1
git verify-commit HEAD
git log --format='%h %G? %s'
```

5. Sign a tag and verify it:

```bash
git tag -s v0.1.0 -m "First signed tag"
git tag -v v0.1.0
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 14.1`. It looks at `~/git-practice/security-lab`: `SECURITY.md` has its four headings and a contact, `.github/dependabot.yml` is valid with `github-actions`, a second ecosystem and grouping, the latest commit is signed and verifies against the lab's allowed signers file, and tag `v0.1.0` verifies.

**What you should see:** (1) the lab folder, and three local settings, `user.signingkey=...`, `gpg.format=ssh` and `gpg.ssh.allowedsignersfile=...` (Git prints the name in lower case), with the two paths pointing into `.git/lab-keys`. (2) `[main a1b2c3d] Add SECURITY.md` and `1 file changed`; your hash differs. (3) The same for the Dependabot file, then three lines such as `a1b2c3d N Add Dependabot for actions and npm`: `N` means "no signature". (4) A commit line, then `Good "git" signature for practice@example.com with ED25519 key SHA256:...` (the fingerprint is yours alone) followed by the usual author, date and message. `git verify-commit` prints the same `Good "git" signature` line, and the last log has `G` ("good") on the new commit and `N` on the three older ones. (5) `git tag -v` prints `Good "git" signature` and then the tag message. The older commits stay unsigned: signing is not retroactive.

## 4 · In your repo

Read-only first. Nothing below changes a setting.

```bash
git log --format='%h %G? %an %s' -10
git config --get commit.gpgsign
```

- Which letters do you see: `G` (good), `N` (none), `E` (cannot check, usually because no allowed signers file is set up) or `B` (bad)? If your repository has no signatures at all, that is normal; the next question is whether the team wants them.
- Open the repository's **Security** tab, then Settings and its security area. For each feature in this lesson, note whether it is on, off, or not available on your plan: security policy, private vulnerability reporting, dependency graph, Dependabot alerts, security updates, secret scanning, push protection, code scanning.
- Open `.github/dependabot.yml` if there is one (Module [11](../m11-github-actions/README.md) added the `github-actions` entry). Does it cover your language's packages too?

Switching a feature on, or requiring signed commits on `main`, changes work for everyone: agree it with your team first, and name who reads the alerts. Questions to bring to the team:

- Who gets the alerts, and how fast do we want to react to a critical one?
- Do we sign commits and tags, or only tags and releases? Who sets up the keys?
- Where do security reports go today, and does `SECURITY.md` say so?

## 5 · Check yourself

1. What is the difference between a Dependabot alert and a Dependabot version update? **An alert says a package you use has a known vulnerability; a version update is a scheduled pull request that keeps packages current, vulnerable or not.**
2. What does push protection do that secret scanning alone does not? **It blocks the push before the secret reaches the repository, instead of reporting it afterwards.**
3. A secret was pushed and then deleted in the next commit. Is it safe? **No: it stays in the history and may be copied, so rotate it first.**
4. What do you need to add on GitHub so that your signed commits show Verified? **The public key, added to your account as a signing key, with an email address GitHub knows for you.**
5. Does a signature prove the code is safe? **No, it proves which key holder made the commit.**

## 6 · Playbook note

In section 14 of your team Git playbook, write the security baseline decision you can make today: who owns security alerts, and which of the lesson's features your team will switch on first. Mark it decided, guess (?) or open, and name who to ask. The [Security baseline](../../kit/security-baseline.md) has the full checklist.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs, "Code security" (security policies, private vulnerability reporting, Dependabot, secret scanning, code scanning, dependency review).
- GitHub Docs, "Signing commits" and "About commit signature verification".
- Git documentation: `git-commit` (`-S`), `git-tag` (`-s`), `git-verify-commit`, and the `gpg.format` and `gpg.ssh.allowedSignersFile` settings in `git-config`; `ssh-keygen` (`-Y sign`, allowed signers).
- roadmap.sh, "Git and GitHub": topic names under security (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a building. You fit locks, sure. But you also put a sign on the door saying who to call about a broken window. You fit an alarm. You inspect every delivery. And you put a seal on every parcel you send out. GitHub has a tool for each.

The sign is the file SECURITY.md. It says how to report a vulnerability and what to expect. Turn on private vulnerability reporting, and a finder gets a button that writes to you in private, instead of a public issue.

Dependabot is three things. Alerts tell you a package you use has a known problem. Security updates open a pull request with the fix. Version updates, from a small file called dependabot.yml, keep everything current on a schedule. Grouping bundles the small ones into a single pull request, so people actually review them.

[ pause ]

Secret scanning looks for keys and tokens in your code and history. Push protection stops the push before the secret gets in. And if one gets in anyway, rotate it first. Clean up later.

Code scanning uses CodeQL to look for flaws in your own code. Default setup needs no file at all. The dependency graph lists what you use, and dependency review shows what a pull request adds.

[ pause ]

Last, signing. Anyone can type any name into Git. A signature is a stamp made with a private key only you hold. SSH keys are the easiest way. Git checks it against an allowed signers file. Add the public key to GitHub as a signing key, and your commits show Verified.

In the practice lab you'll write a security policy, a Dependabot file, then sign a commit and a tag with a throwaway key. A signature proves who made a commit. It doesn't prove the code is safe.

</details>
