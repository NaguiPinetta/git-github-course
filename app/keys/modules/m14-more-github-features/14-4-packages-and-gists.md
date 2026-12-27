# Key points · 14.4 Packages and Gists

## What this lesson covers
at: GitHub Packages and its container registry
**Packages** and the container registry `ghcr.io`, image names, visibility, signing in with `GITHUB_TOKEN`, and **gists** you can clone with Git.

## Warehouse and pinboard
at: A warehouse keeps finished goods ready to ship
**Packages** are the warehouse: built things other projects and machines fetch. **Gists** are the pinboard: small snippets you share.

## The container registry
at: GitHub Packages can host several kinds of package
Packages hosts npm, Maven, NuGet, RubyGems and **container images**. The image registry is `ghcr.io`.

## Image names
at: is your account or organization, written in lower case
`ghcr.io/<owner>/<image>:<tag>`. The owner is lower case. A tag can be moved; a **digest** (`@sha256:...`) names exactly one build.

## Visibility
at: A package has its own visibility
A package has its **own visibility**. New container packages start **private**. Public ones can be pulled by anyone. A source label links a package to its repository.

## Two ways to sign in
at: Two ways to prove who you are to the registry
From a **workflow** or from your **computer**.

## From a workflow or a computer
at: use the automatic `GITHUB_TOKEN`
- **Workflow**: `GITHUB_TOKEN` with `packages: write`. Pass it through `env:`.
- **Computer**: a token with package scopes, piped to `docker login --password-stdin`, never in a file.

## What a gist is
at: A **gist** is a tiny repository
A **gist** is a small repository at `gist.github.com`. Each save is a commit, so it has history, forks and stars.

## Public and secret
at: A **public** gist is listed on your profile
**Public**: listed and searchable. **Secret**: **unlisted**, but anyone with the address can open it. Not private. Use a private repository for that.

## Cloning a gist
at: Because a gist is a Git repository
`git clone https://gist.github.com/<gist-id>.git`, then commit and push. Gists have no pull requests or issues. Never put secrets in one.

## Why it matters
at: One place for built things
One place for built things, **no new password** for CI, "secret" is a trap word, and Git skills work on gists.

## In your repo
at: Open the repository's front page
Check the Packages section, search workflows with `git grep` for registry logins, and review your own secret gists.

## Questions for the team
at: Where do we publish images and packages
Where do we publish, who may make a package public, which token CI uses, and what never goes into a gist.
