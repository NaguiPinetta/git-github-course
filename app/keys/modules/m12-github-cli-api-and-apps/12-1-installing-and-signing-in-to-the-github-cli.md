# Key points · 12.1 Installing and signing in to the GitHub CLI

## What this lesson covers
at: installing it on macOS, Windows and Linux
**`gh`** is GitHub's own command line tool. You install it, sign in with `gh auth login`, check with `gh auth status`, and let Git share the login with `gh auth setup-git`.

## Two tools in one drawer
at: Think of two tools in one drawer.
`git` works on your files and history, on your computer, with no account. **`gh`** works with GitHub itself (pull requests, issues, releases, runs) over the network, and also runs inside scripts.

## Installing
at: Use the install page at cli.github.com
Follow the install page for your system: Homebrew on macOS, `winget` on Windows, a package manager on Linux. Then run `gh --version`.

## The questions at sign-in
at: It asks a few questions:
`gh auth login` asks for the **host**, HTTPS or SSH, whether Git should use the login, and how to authenticate.

## Browser or token
at: Answer yes if you use HTTPS
Answer yes to the Git question if you use HTTPS. The default login is the **browser**: you type a one-time code on a GitHub page and approve.

## Where the token lives
at: in the system's credential store, such as the macOS Keychain
`gh` then holds a **token**, a secret that proves who you are. It is kept in the system **credential store** when there is one, else in a plain-text file. Treat it like a password.

## Checking
at: lists each host and account you are signed in with
`gh auth status` lists accounts, protocol and **scopes**, tests the token, and exits non-zero when something is wrong. `gh auth refresh` adds scopes. Never paste the output of `gh auth token` anywhere.

## One login for Git
at: To see exactly what it wrote
`gh auth setup-git` makes `gh` Git's **credential helper**, so HTTPS pushes use the same login. Read the result with `git config --global --list --show-origin`.

## For automation
at: If the environment variable
Set **`GH_TOKEN`** and `gh` uses it with no login at all. That is how scripts and Actions run it. `GH_HOST` and `GH_REPO` pick the host and repository.

## More accounts
at: You can sign in again with
Sign in again to add an account, `gh auth switch` to change the active one, `gh auth logout` to remove one.

## A leaked token
at: A token pasted in a chat, a screenshot, a commit or a log is burned
A token that appears in a chat, screenshot, commit or log is **burned**. Revoke it on GitHub and make a new one.

## Why it matters
at: You stay where you work.
Terminal-first work, **one login** for `gh` and Git, and a clear picture of what a script's token may do. Scripts should not borrow a person's login.

## In your repo
at: Read-only, and nothing here shows a secret.
Check `gh --version` and `gh auth status`. Ask who has hand-made tokens, which scripts call `gh`, and whose token they use.
