# Key points · 14.5 GitHub Pages

## What this lesson covers
at: what GitHub Pages hosts
**Pages** serves a repository's files as a **static website**: user and project sites, publishing from a branch or Actions, custom domains with HTTPS, and Jekyll.

## A shop window
at: A shop window shows what is inside
Pages is a **shop window**: HTML, CSS, JavaScript and images served at an address under `github.io`. No server code runs.

## User and project sites
at: A **user or organization site** comes from a repository named exactly
- **User or organization site**: repo `<owner>.github.io`, served at the root. One per account.
- **Project site**: any repo, served at `/<repository>/`.

## Relative links
at: The second address has a
A project site has a **path prefix**, so a link such as `/style.css` breaks. Use **relative links** like `style.css`.

## Publishing from a branch
at: Both are set in the repository's Settings
Set in Settings, Pages. From a **branch**: pick a branch and folder, and each change is published. No workflow file.

## Publishing with Actions
at: Choose the source "GitHub Actions"
Choose source **GitHub Actions** when something must be built. Three actions: `configure-pages`, `upload-pages-artifact`, `deploy-pages`. The job needs `pages: write` and `id-token: write`, and the `github-pages` environment.

## Least permission
at: Give only these three to this workflow
Give the workflow only `contents: read`, `pages: write` and `id-token: write`. Version numbers are examples: check each action's page.

## Jekyll and .nojekyll
at: When you publish from a branch, GitHub first runs
From a branch, GitHub runs **Jekyll**, which skips names starting with `_` or `.`. An empty **`.nojekyll`** file turns it off. With your own workflow, only your steps run.

## Custom domains and HTTPS
at: You can serve the site from your own domain
Enter the domain in Pages settings and add the **DNS records** GitHub shows (CNAME or A). **Verify the domain**, then tick **Enforce HTTPS**. DNS can take a while.

## Who can see it
at: A Pages site is a public website for anyone who has the address
A Pages site is **public**, even when the repository is private on most plans. Do not publish what you would not put on a poster. Plan limits differ.

## Why it matters
at: A quick home for documentation
A quick home for docs, a **wrong source setting** shows nothing, absolute links break project sites, and public means public.

## In your repo
at: Does your repository already publish a site
Check Settings, Pages for source, address and custom domain. Look for a Pages workflow. Decide whether docs deserve a site.

## Questions for the team
at: May we publish a site from company repositories
May we publish from company repos, which address and domain, and branch or workflow?
