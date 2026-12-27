# Key points · 5.1 Your GitHub account

## What this lesson covers
at: creating a free personal GitHub account
Creating your **account**, protecting it, and the two ways Git proves who you are: HTTPS or SSH. Also tokens and the email on your commits.

## What GitHub is
at: Until now everything happened on your computer
**GitHub** hosts Git repositories so a team can share them. Your **account** is the identity that owns repositories and is credited for commits.

## One person, one account
at: A free personal account is enough for everything
A free personal account is enough. If your company issues its own accounts, ask before creating another. One account can hold several email addresses.

## Choosing a username
at: It appears in every URL and every pull request
Pick something colleagues can recognise. It is in every address and is hard to change without breaking links.

## Two doors
at: Two different doors lead into your account
The **website** and **Git on your computer** are two separate doors, each with its own sign-in.

## The website
at: You sign in with a password or, better, a passkey
Use a **passkey** plus **two-factor authentication**. As of December 2026, GitHub requires 2FA for people who contribute code. Keep your recovery codes safe.

## HTTPS
at: Git asks a helper for your credentials
Git cannot use your website password. With **HTTPS**, a credential manager or the GitHub CLI signs you in once through the browser and remembers it.

## SSH keys
at: You make a key pair
A **key pair** is a private key that never leaves your computer and a public key you give to GitHub. Never commit the private key.

## Tokens
at: A personal access token is a long generated string
A **personal access token** works like a password for tools. Prefer **fine-grained**: chosen repositories, narrow permissions, an expiry date. Real tokens are secrets.

## Commit email
at: Every commit carries an email address
GitHub links commits to your account by email. The **noreply address** (`ID+username@users.noreply.github.com`) keeps your real address out of history.

## Why it matters
at: A stolen account is a stolen repository
2FA protects the account. The right sign-in method explains most "Authentication failed" errors. The wrong email means commits are not credited to you.

## In your repo
at: These commands only read.
`git remote -v` shows HTTPS or SSH. Compare the email in your log with the one you want at work. Agree the method with your team.
