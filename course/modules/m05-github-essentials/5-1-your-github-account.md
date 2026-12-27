# Lesson 5.1 · Your GitHub account

**Covers:** creating a free personal GitHub account and choosing a username for work; two-factor authentication and passkeys; the two ways Git proves who you are to GitHub (HTTPS with a credential manager or the GitHub CLI, or SSH keys); generating an SSH key pair safely; personal access tokens; the email address on your commits and GitHub's noreply address. **Does not cover:** the website itself (Lesson [5.2](5-2-finding-your-way-around-github.md)), organizations and company-managed accounts (Lesson [8.2](../m08-teams-organizations-and-projects/8-2-organizations.md)), signing in with the GitHub CLI in depth (Lesson [12.1](../m12-github-cli-api-and-apps/12-1-installing-and-signing-in-to-the-github-cli.md)), or signing commits.

## 1 · The idea

Until now everything happened on your computer. **GitHub** is a website that hosts Git repositories, so your team can share them. To use it you need an **account**: an identity that owns repositories, writes comments and is credited for commits.

**One person, one account.** A free personal account is enough for everything in this course. Create it in your browser from the GitHub home page, with an email address you can still read in a year. If your company hands out its own accounts (some do, and they are managed by the company), ask your lead before creating another one. Many people use one account for both work and personal projects and add more than one email address to it.

**Choosing a username.** It appears in every URL and every pull request, and it is hard to change without breaking links. For work, pick something people can recognise: your name or a clear form of it. Avoid jokes you will not want in a client meeting.

**Proving who you are.** Two different doors lead into your account.

- **The website.** You sign in with a password or, better, a **passkey**: a sign-in credential kept on your device or in your password manager, unlocked by your fingerprint, face or device PIN, that cannot be typed into a fake site. On top of that comes **two-factor authentication (2FA)**: a second proof, such as a code from an app or a security key. As of December 2026, GitHub requires 2FA for people who contribute code on github.com, so set it up now and store your recovery codes somewhere safe.
- **Git on your computer.** When `git push` talks to GitHub it cannot use your website password. You choose one of two methods.

**HTTPS** uses repository addresses like `https://github.com/name/repo.git`. Git asks a helper for your credentials. Use a **credential manager** (Git for Windows ships one, and macOS has a keychain helper) or the GitHub CLI (`gh auth login`, Lesson 12.1). They sign you in through the browser once and remember it.

**SSH** uses addresses like `git@github.com:name/repo.git`. You make a **key pair**: a private key that never leaves your computer and a public key you give to GitHub. GitHub can then recognise your computer without any password. The private key is like your house key. The public key is like a lock you can safely hand to anyone.

**Personal access tokens.** A **personal access token** is a long generated string that works like a password for scripts and tools. GitHub offers **fine-grained** tokens, limited to chosen repositories, chosen permissions and an expiry date, and older **classic** tokens with broad access. Prefer fine-grained, short-lived and narrow. Examples in this course use fake values such as `github_pat_EXAMPLE...`; a real token is a secret, never typed into a file in a repository.

**The email on your commits.** Every commit carries an email address (Lesson [0.3](../m00-orientation-and-setup/0-3-installing-and-configuring-git.md)). GitHub uses it to link the commit to your account. If you do not want your real address in public history, GitHub gives each account a **noreply address** that looks like `12345678+username@users.noreply.github.com`; the settings page for emails shows yours. As of December 2026, an option there can also block pushes that would reveal a private address.

## 2 · Why it matters

- **A stolen account is a stolen repository.** 2FA and a passkey make a leaked password worthless.
- **Pushes fail for confusing reasons without the right sign-in.** "Authentication failed" almost always means the wrong method or an expired token, not a broken repository.
- **Commits credited to the wrong email do not count as yours.** Your history and your team's reports become confusing.
- **A private key in a repository is a public key to your account.** Knowing which file is the secret one prevents the worst mistake.

## 3 · Try it

Fifteen minutes. The account steps happen in your browser; the key work happens in a practice folder, never in your real `~/.ssh` folder.

1. In your browser, create your account (or sign in to the one you have). Turn on 2FA and, if you like, add a passkey, in the account's security settings. Open the email settings and find your noreply address; note the number part.
2. Make a practice repository and a demo key pair. The empty passphrase (`-N ""`) is for this demo only; a real key should have a passphrase.

```bash
cd ~/git-practice
mkdir ssh-demo
cd ssh-demo
git init
ssh-keygen -t ed25519 -C "practice key, not for real use" -f id_ed25519_demo -N ""
ls
```

3. Look at what the two files are, and at Git's view of them:

```bash
cat id_ed25519_demo.pub
ssh-keygen -l -f id_ed25519_demo.pub
git status --short
```

4. The private key must never be committed. Tell Git to ignore it, and check:

```bash
echo "id_ed25519_demo" > .gitignore
git status --short
git check-ignore -v id_ed25519_demo
```

5. Set the commit email for this repository only, using a made-up noreply address, then commit the public key and look at the author:

```bash
git config user.email "12345678+example-user@users.noreply.github.com"
git add .gitignore id_ed25519_demo.pub
git commit -m "Add demo public key"
git log -1 --format='%an <%ae>'
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 5.1`. It looks at `~/git-practice/ssh-demo`: the key pair exists, the private key is ignored and not committed, the public key is committed, and the repository uses a noreply email.

**What you should see:** (2) `ls` lists `id_ed25519_demo` and `id_ed25519_demo.pub`. (3) The public key is one line that starts with `ssh-ed25519 AAAA` and ends with your comment; it is safe to share. The second command prints a fingerprint line starting `256 SHA256:` and ending `(ED25519)`; yours will differ. Git lists both keys as `??` (untracked). (4) After the ignore file, `??` remains for `.gitignore` and `id_ed25519_demo.pub`, but the private key is gone from the list, and `git check-ignore -v` prints `.gitignore:1:id_ed25519_demo	id_ed25519_demo`. (5) A line such as `[main (root-commit) 40d0589] Add demo public key` and `2 files changed`, with a different code on your computer, and then `Practice Person <12345678+example-user@users.noreply.github.com>` or your own name in front of the made-up address.

Your real key goes in `~/.ssh/` (on Windows, the `.ssh` folder in your user folder) and its public half is pasted into the SSH keys area of your GitHub settings. Do that only once your team agrees on SSH (below). Afterwards, `ssh -T git@github.com` is the usual test: GitHub answers with a greeting that names your account and says it gives no shell access.

## 4 · In your repo

These commands only read.

```bash
git remote -v
git config user.email
git log -5 --format='%an <%ae>'
```

- Does `git remote -v` show addresses starting `https://` or `git@`? That is the sign-in method your clone uses.
- Does the email in the log match the email you want on your work? Several different addresses for one person is common and worth fixing.
- Do not add keys or tokens to the account that belong to your employer's systems without asking.

Questions to bring to the team:

- Do we use HTTPS or SSH, and does anyone need help setting it up?
- Do we commit with a work email, a personal one or the noreply address?
- Is it acceptable to use a personal GitHub account for work, or does the company issue its own?

## 5 · Check yourself

1. Which two things protect your GitHub account beyond the password? **Two-factor authentication and, ideally, a passkey.**
2. Which half of an SSH key pair do you give to GitHub? **The public key; the private key never leaves your computer.**
3. What is wrong with a fine-grained token that has no expiry and access to every repository? **It is too broad and too long-lived; a leak would do far more damage than a narrow, short-lived token.**
4. What is a noreply address for? **It lets commits link to your account without showing your real email address.**
5. A push says "Authentication failed". What do you check first? **Which sign-in method the remote address uses (HTTPS or SSH) and whether your credential, key or token is still valid.**

## 6 · Playbook note

In section 5 of your team Git playbook, add a row "Account and sign-in": which method (HTTPS with a credential manager or SSH) your team uses, and whether people use a work or personal account. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Creating an account on GitHub", "About two-factor authentication", "Connecting to GitHub with SSH", "Managing your personal access tokens" and "Setting your commit email address" (check the current pages).
- Git documentation: `ssh-keygen` (OpenSSH manual) and `git-config` manual pages.
- roadmap.sh, "Git and GitHub": topic names for accounts and authentication (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

So far everything lived on your computer. GitHub is the website where a team shares its repositories, and to use it you need an account.

One person, one account. A free personal account is all this course needs. Pick a username people can recognise at work, because it ends up in every address and every pull request. If your company issues its own accounts, ask before you create another.

[ pause ]

There are two doors into your account. The website, and Git itself.

For the website, use a passkey if you can, plus two-factor authentication. As of December 2026, GitHub requires two-factor for people who contribute code. Save your recovery codes somewhere safe.

For Git, your website password does not work. You pick a method. HTTPS, with a credential manager or the GitHub command line signing you in through the browser. Or SSH.

SSH works with a key pair. The private key is your house key. It never leaves your computer. The public key is the lock. You paste it into GitHub, and GitHub then recognises your computer. Never commit the private key. In the lesson you make a demo pair in a practice folder, ignore the private half, and commit only the public half.

[ pause ]

Then tokens. A personal access token is a long string that works like a password for scripts. Prefer fine-grained tokens: narrow permissions, chosen repositories, an expiry date. The ones in this course are fake. Real ones are secrets.

Last, the email on your commits. GitHub links a commit to your account by email. If you do not want your real address in public history, use your noreply address. It looks like a number, a plus sign, your username, and the users dot noreply dot github dot com domain.

Try it now. Create the account, switch on two-factor, then make the demo key and look at which file is safe to share.

[ pause ]

A few habits make all of this easier. Write down which sign-in method your team uses, so the next person does not have to guess. Keep recovery codes somewhere only you can reach. Review your keys and tokens now and then, and delete the ones you no longer use. If a token or private key ever lands in a repository or a chat, treat it as burned: remove it, create a new one, and tell your lead. It costs ten minutes now and saves a very bad afternoon later.

</details>
