# Lesson 12.1 · Installing and signing in to the GitHub CLI

**Covers:** what the GitHub CLI (`gh`) is and how it differs from `git`; installing it on macOS, Windows and Linux; signing in with `gh auth login`; where the token is kept; checking the state with `gh auth status`; letting Git reuse the same login with `gh auth setup-git`; `GH_TOKEN` for scripts; several accounts and signing out. **Does not cover:** day-to-day commands for repositories, issues and pull requests (Lesson [12.2](12-2-repositories-issues-and-pull-requests-from-gh.md)), using `gh` in scripts and in Actions (Lesson [12.3](12-3-gh-in-automation.md)), the API behind it (Lesson [12.4](12-4-the-github-api-rest-and-graphql.md)), or Apps and the kinds of token in depth (Lesson [12.5](12-5-github-apps-and-oauth-apps.md)).

## 1 · The idea

Think of two tools in one drawer. `git` is the tool for your files and history: it works on your computer and needs no account. **`gh`**, the **GitHub CLI** (command line interface), is the tool for GitHub itself: pull requests, issues, releases, workflow runs. It is a separate program, made by GitHub, and it talks to GitHub over the network. You can open a pull request without leaving the terminal, and you can put the same command in a script.

**Installing it.** Use the install page at cli.github.com for your system, which is kept up to date. In short: on macOS, `brew install gh` (Homebrew); on Windows, `winget install --id GitHub.cli`; on Linux, your distribution's package manager, or GitHub's own package repository described on the install page. Then close and reopen the terminal and run `gh --version`. As of December 2026, `gh` is also already installed on GitHub's hosted Actions runners.

**Signing in.** Run `gh auth login`. It asks a few questions:

- **Which host?** `github.com`, or a GitHub Enterprise Server address if your company runs its own.
- **HTTPS or SSH** for Git operations? Pick the one you already use (Lesson [5.1](../m05-github-essentials/5-1-your-github-account.md) sets one of them up).
- **Authenticate Git with your GitHub credentials?** Answer yes if you use HTTPS: it sets `gh` up as Git's credential helper (more below).
- **How to authenticate?** The default is the browser: `gh` shows a one-time code, opens a GitHub page, you type the code and approve. The other choice is to paste a personal access token.

When it finishes, `gh` holds a **token** (a long secret string that proves who you are, and what you may do, without your password). **Where it lives:** in the system's credential store, such as the macOS Keychain, when there is one. If there is none, `gh` falls back to a plain-text file in its own settings folder; the `--insecure-storage` flag asks for that on purpose. Either way, treat the token like a password.

**Checking.** `gh auth status` lists each host and account you are signed in with, which protocol is used and which **scopes** (permissions) the token carries. It also tests the token, and it exits with a non-zero status when something is wrong, so a script can use it. `gh auth refresh --scopes <scope>` adds a scope later. `gh auth token` prints the token itself; use it only when a tool needs it on standard input, and never paste its output into a chat, a ticket or a file.

**One login for Git as well.** `gh auth setup-git` writes a **credential helper** (a small program Git asks for a password) into your Git configuration. After that, `git push` over HTTPS uses the `gh` login, with no second token to manage. To see exactly what it wrote, run `git config --global --list --show-origin` and look for lines that start with `credential`.

**For automation.** If the environment variable **`GH_TOKEN`** is set (`GITHUB_TOKEN` also works, with lower priority), `gh` uses it and does not need `gh auth login` at all. That is how it runs in scripts and in Actions (Lesson [12.3](12-3-gh-in-automation.md)). `GH_HOST` and `GH_REPO` choose the host and the repository when you are not inside a clone.

**More than one account.** You can sign in again with `gh auth login` to add a second account (a personal one and a work one, for example). `gh auth switch` changes the active account, and `gh auth logout` removes one. `gh auth status` shows which is active.

**If a token leaks.** A token pasted in a chat, a screenshot, a commit or a log is burned: anyone who saw it can use it. Revoke it on GitHub (your account's Settings, then Developer settings, or the Applications area), and sign in again.

## 2 · Why it matters

- **You stay where you work.** Opening a pull request or checking a run from the terminal saves the switch to the browser, and the same commands run in scripts.
- **One login for `gh` and Git.** The credential helper means fewer tokens in more places, and fewer tokens to leak.
- **The token decides what a script may do.** Knowing where it is stored, what scopes it has and how to replace it is the base for everything else in this module.
- **Automation needs a plan, not your login.** A script that borrows your personal token stops working when you leave and acts as you; Lesson [12.5](12-5-github-apps-and-oauth-apps.md) shows the better choices.

## 3 · Try it

Fifteen minutes. Steps 1, 2 and 4 are offline. Step 3 signs in to GitHub with your own account (optional).

1. Install `gh` if you have not (see above), then build the lab folder and record the version:

```bash
bash ~/git-github-course/practice/m12-gh-lab.sh
cd ~/git-practice/gh-lab
gh --version > gh-version.txt
cat gh-version.txt
```

2. Read the help of the sign-in command. This reads local text only:

```bash
gh auth login --help > auth-login-help.txt
grep -n -- "--with-token" auth-login-help.txt
```

3. Optional, online. Sign in in the browser, check, and let Git use the same login:

```bash
gh auth login
gh auth status
gh auth setup-git
git config --global --list --show-origin
```

Choose `github.com`, your usual protocol and the browser. Do not paste a token anywhere. If `gh auth status` shows scopes you do not understand, leave them for now.

4. Write your setup notes in `notes/setup-notes.md`, with these three sections (one or two sentences each, in your own words): **Sign in** (how you signed in), **Git credentials** (what `gh auth setup-git` changed, or why you skipped it) and **Automation** (how a script would get a token).

**Check your work:** run `node ~/git-github-course/practice/check.mjs 12.1`. It looks at `~/git-practice/gh-lab`: the saved version line, the saved help, your notes sections, and that no file contains something that looks like a token. It never contacts GitHub.

**What you should see:** (1) The script prints `Ready:` and the folder. `gh-version.txt` holds two lines such as `gh version 2.87.0 (2026-02-18)` and a release link; your number will differ. (2) Four numbered lines that mention `--with-token`, among them `47:      --with-token            Read token from standard input` (the numbers may differ with your version). (3) Online: a code to type into the browser, then `Logged in as` and your account name; `gh auth status` lists `github.com`, the active account, the protocol and the token scopes; the last command shows lines starting `credential` coming from your `.gitconfig`. (4) No output; the check reports all steps done.

## 4 · In your repo

Read-only, and nothing here shows a secret.

```bash
gh --version
gh auth status
git config --global --get-regexp '^credential'
```

- Is `gh` installed on every developer machine and on the CI runners you use? Which version?
- Are people signed in with a personal token they created by hand, with wide scopes? Does anyone keep a token in a file?
- Which scripts at work call `gh` or the API, and whose token do they use?

Questions to bring to the team:

- Do we all use `gh auth login` in the browser, so no token is ever copied by hand?
- Who may create a token for automation, and where is it stored?

## 5 · Check yourself

1. What is the difference between `git` and `gh`? **`git` manages files and history on your computer; `gh` works with GitHub itself (pull requests, issues, releases, runs) over the network.**
2. What does `gh auth setup-git` do? **It makes `gh` Git's credential helper, so `git push` over HTTPS uses the same login.**
3. How does a script use `gh` without logging in? **It sets the `GH_TOKEN` environment variable.**
4. Where does `gh` keep your token? **In the system credential store when there is one; otherwise in a plain-text file in its settings folder.**
5. A token appeared in a chat message. What now? **Treat it as burned: revoke it on GitHub and make a new one.**

## 6 · Playbook note

In section 12 of your team Git playbook, write one line: how do we sign in to `gh` (browser login, never a pasted token), and where does a script get its token? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- GitHub CLI manual (cli.github.com/manual): `gh auth login`, `gh auth status`, `gh auth setup-git`, and `gh help environment`.
- GitHub Docs: "Managing your personal access tokens" and "Authenticating to the REST API".
- Local `gh help` pages for `auth`, `environment` and `exit-codes`, which are the source of the flags named here.
- roadmap.sh, "Git and GitHub": the topic name "GitHub CLI" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of two tools in one drawer. Git is the tool for your files and your history. It works on your own computer, and it needs no account.

GH, the GitHub CLI, is the tool for GitHub itself. Pull requests, issues, releases, workflow runs. It is a separate program, and it talks to GitHub over the network.

[ pause ]

You install it from the page at cli.github.com. On a Mac, brew install gh. On Windows, winget. On Linux, your package manager. Then you run gh dash dash version, and if you see a version number, you're done.

To sign in, run gh auth login. It asks which host, which protocol, and how to authenticate. The default is the browser. GH shows a one-time code, you type it on a GitHub page, and you approve.

[ pause ]

At the end, GH holds a token. A token is a long secret string that says who you are and what you may do, without your password. It is stored in your system's credential store when there is one. Treat it like a password.

Gh auth status shows who you are signed in as, and which scopes the token has. And one more command is worth knowing: gh auth setup-git. It makes GH the credential helper for Git, so git push over HTTPS uses the same login. One login, not two.

[ pause ]

Scripts don't log in. They set an environment variable called GH underscore TOKEN, and GH uses it. That's how it works in automation, and we'll use it in the next lessons.

You can sign in with several accounts, and switch with gh auth switch.

One rule to remember. A token that appears in a chat, a screenshot, a commit or a log is burned. Revoke it, and make a new one.

[ pause ]

Now try it. Install GH, save its version to a file, read the help of the login command, and, if you want, sign in with your own account. Write three notes about how you signed in, and how a script would get its token.

</details>
