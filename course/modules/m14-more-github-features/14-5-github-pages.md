# Lesson 14.5 · GitHub Pages

**Covers:** what GitHub Pages hosts; user or organization sites and project sites, and their addresses; publishing from a branch or with a GitHub Actions workflow (`configure-pages`, `upload-pages-artifact`, `deploy-pages` and the permissions they need); custom domains and HTTPS; Jekyll, the default builder, and `.nojekyll`. **Does not cover:** writing HTML and CSS in depth, documentation generators and static site tools, DNS in depth, workflow basics (Lessons [11.1](../m11-github-actions/11-1-workflows-and-yaml-syntax.md) and [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md)), or GitHub's plans and limits, which change.

## 1 · The idea

A shop window shows what is inside without letting anyone walk in. **GitHub Pages** is a shop window for a repository: it takes files you keep in the repository and serves them as a public website at an address under `github.io`. It hosts **static** sites: HTML, CSS, JavaScript, images, with no code running on a server. Documentation, a portfolio, a project page and a blog all fit.

**Two kinds of site.**

- A **user or organization site** comes from a repository named exactly `<owner>.github.io`, and is served at `https://<owner>.github.io/`. There is one per account.
- A **project site** comes from any other repository, and is served under the repository's name: `https://<owner>.github.io/<repository>/`. Every repository can have one.

The second address has a **path prefix** (`/<repository>/`). Links that start with a slash, such as `/style.css`, point at the account's root and break. Use relative links (`style.css`, `about.html`), as the lab does.

**Two ways to publish.** Both are set in the repository's Settings, under Pages, in the "Build and deployment" area.

- **From a branch.** Choose a branch (often `main`) and a folder (the root or `docs/`). GitHub publishes it each time that branch changes. Simple, and there is no workflow file.
- **With GitHub Actions.** Choose the source "GitHub Actions" and write a workflow that builds the files and hands them over. Use this when something must be built first, or when you want one workflow to do it all. The workflow uses three actions from GitHub: `actions/configure-pages` (prepares the settings), `actions/upload-pages-artifact` (packs the folder you name) and `actions/deploy-pages` (publishes the pack). The job needs two extra permissions: `pages: write`, to publish, and `id-token: write`, so GitHub can confirm the deploy really comes from this workflow. The job also names the environment `github-pages`.

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

Give only these three to this workflow (Lesson [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md)). The version numbers in the files of this lesson are examples; check each action's page for the current one.

**Jekyll and `.nojekyll`.** When you publish from a branch, GitHub first runs **Jekyll**, a tool that turns Markdown into pages. Jekyll skips any file or folder whose name starts with an underscore or a dot, which surprises people whose site has a folder called `_assets`. An empty file named `.nojekyll` in the published folder turns Jekyll off, so your files are served as they are. When you publish with your own workflow, only your workflow's steps run; there is no Jekyll unless you add it.

**Custom domains and HTTPS.** You can serve the site from your own domain, for example `docs.example.com`. In Pages settings you enter the domain, and at your domain provider you add the DNS records GitHub shows: usually a CNAME record for a name like `docs`, or A records for a bare domain. When publishing from a branch, GitHub stores the name in a `CNAME` file. **Verify the domain** in your account or organization settings, so nobody else can claim it. GitHub issues a certificate for you; once it is ready, tick "Enforce HTTPS". DNS changes can take a while to spread.

**Who can see it.** A Pages site is a public website for anyone who has the address, even when the repository is private on most plans. Do not publish anything you would not put on a poster. As of December 2026, whether a private repository can publish Pages, and whether access control for the site exists, depends on your plan.

## 2 · Why it matters

- **A quick home for documentation and project pages,** kept next to the code and updated by a push.
- **The wrong source setting is the usual reason a site shows nothing.** Branch and folder, or Actions: it must match how you publish.
- **Absolute links break project sites,** a mistake that appears only after publishing.
- **Public means public.** A private repository does not make its Pages site private.

## 3 · Try it

Twenty minutes in `site-lab`, the folder from Lesson 14.3. The GitHub part at the end is optional.

1. Go into the lab (or build it if you have not):

```bash
cd ~/git-practice
bash ~/git-github-course/practice/m14-site-lab.sh
cd site-lab
```

(If the script says the folder exists, run `cd ~/git-practice/site-lab` instead.)

2. Add a second page, and a link to it on the home page:

```bash
cat > site/about.html <<'EOF'
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>About - Site lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>About</h1>
  <p>Built while learning GitHub Pages.</p>
  <p><a href="index.html">Home</a></p>
</body>
</html>
EOF
cat > site/index.html <<'EOF'
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Site lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Site lab</h1>
  <p>A tiny site for the Git and GitHub course.</p>
  <p><a href="about.html">About this site</a></p>
</body>
</html>
EOF
```

3. Add a page for addresses that do not exist, and an empty `.nojekyll`:

```bash
cat > site/404.html <<'EOF'
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Page not found</title>
</head>
<body>
  <h1>Page not found</h1>
  <p>That address does not exist on this site. Try the home page.</p>
</body>
</html>
EOF
touch site/.nojekyll
```

4. Preview it. Open `site/index.html` in your browser (double-click it in your file manager, or run `open site/index.html` on a Mac), and click the About link. Nothing needs a server.
5. Copy the Pages workflow from the course kit, read it, and commit everything:

```bash
mkdir -p .github/workflows
cp ~/git-github-course/course/kit/files/.github/workflows/pages.yml .github/workflows/pages.yml
grep -n -E 'permissions|pages:|id-token|path:' .github/workflows/pages.yml
git add -A
git commit -m "Add an about page, a 404 page and the Pages workflow"
git status --short
```

6. **Optional, on GitHub, with your own `practice-sandbox`:** copy the `site/` folder and `.github/workflows/pages.yml` into it, commit and push. In the repository's Settings, under Pages, set the source to **GitHub Actions**. Open the Actions tab and watch the "Pages" run; when it is green, the Pages settings show the site's address. Open it. As of December 2026 a private repository may not be allowed to publish, depending on your plan; if so, skip this step, or make a new public repository for it, after checking it contains nothing private. When you are done, unpublish the site in the Pages settings.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 14.5`. It looks at `~/git-practice/site-lab`: `site/index.html` links `style.css`, `site/404.html` and `site/.nojekyll` are committed, and `.github/workflows/pages.yml` is a valid workflow with `pages: write` and `id-token: write`, the three Pages actions, and an upload path that holds an `index.html`.

**What you should see:** (1) `Ready: ...`, or the folder-exists message. (2) and (3) No output. (4) The page in your browser with the heading "Site lab", and the About link opens the second page with the same styling. (5) The `grep` prints lines for `permissions:`, `pages: write`, `id-token: write` and `path: site`; then `[main a1b2c3d] Add an about page, a 404 page and the Pages workflow` with `5 files changed`; your hash differs; then a clean `git status --short`. (6) A green run, and an address of the form `https://<your-username>.github.io/practice-sandbox/`.

## 4 · In your repo

Read-only first.

- Does your repository already publish a site? Look in Settings, Pages: which source (branch and folder, or Actions) and which address? Is a custom domain set, and who owns the DNS?
- Search for a Pages workflow: `git ls-files .github/workflows | grep -i pages`.
- If you have documentation in the repository, would it be better as a site, or is the README enough?

Turning Pages on for a work repository makes a public website: agree with your team first, and with whoever owns the company's domain. Questions to bring to the team:

- May we publish a site from company repositories, and who approves the content?
- Which address and which custom domain, and who manages the DNS and the certificate?
- Do we publish from a branch or with a workflow, and who maintains it?

## 5 · Check yourself

1. What kind of site can GitHub Pages host? **A static site: HTML, CSS, JavaScript and files, with no server code.**
2. What is the address of a project site? **`https://<owner>.github.io/<repository>/`.**
3. Which two permissions does the Pages deploy job need besides reading the code? **`pages: write` and `id-token: write`.**
4. What does an empty `.nojekyll` file do? **It stops Jekyll from processing the published folder, so files and folders starting with `_` or `.` are served.**
5. Is a Pages site private when its repository is private? **Not on most plans: the site is public to anyone with the address.**

## 6 · Playbook note

In section 14 of your team Git playbook, write one line: do we publish any site with GitHub Pages, from which source and address, and who approves the content? Mark it decided, guess (?) or open, and name who to ask.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs, "GitHub Pages" (publishing sources, custom workflows, custom domains, HTTPS, Jekyll).
- The repositories of `actions/configure-pages`, `actions/upload-pages-artifact` and `actions/deploy-pages` (current versions and inputs).
- roadmap.sh, "Git and GitHub": topic name "GitHub Pages" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A shop window shows what's inside without letting anyone walk in. GitHub Pages is a shop window for a repository. It takes files you keep in the repo and serves them as a public website under github dot io.

It hosts static sites. HTML, CSS, JavaScript, images. No server code.

There are two kinds. A user or organization site comes from a repo named exactly your-name dot github dot io, and lives at the top of that address. A project site comes from any other repo, and lives under the repo's name. That extra part in the path is a trap. A link that starts with a slash points at the root, and breaks. Use relative links.

[ pause ]

You can publish two ways. From a branch: pick a branch and a folder, and GitHub publishes it each time it changes. Or with GitHub Actions: a workflow with three steps, configure pages, upload the folder, deploy. The job needs two extra permissions, pages write and id-token write.

If you publish from a branch, GitHub runs Jekyll first. It skips files and folders that start with an underscore or a dot. An empty file called dot nojekyll turns that off.

Custom domains work through DNS records at your provider. Verify the domain, then turn on Enforce HTTPS.

One warning. A Pages site is public, even when the repo is private on most plans. Don't publish what you wouldn't put on a poster.

In the practice repo you'll build a two-page site, add a 404 page and the Pages workflow, and preview it right in your browser.

</details>
