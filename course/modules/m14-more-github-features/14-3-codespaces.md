# Lesson 14.3 · Codespaces

**Covers:** what a codespace is (a development environment in the cloud, made from a repository); describing it with a `devcontainer.json` file; prebuilds, mentioned; stopping and deleting codespaces to save usage; Codespaces secrets; when a codespace is the right tool. **Does not cover:** the GitHub CLI commands that manage codespaces (Module [12](../m12-github-cli-api-and-apps/README.md)), Actions secrets for workflows (Lesson [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md)), plans, prices and included hours, which change and are not taught here, or Docker and containers in depth.

## 1 · The idea

Imagine you could borrow a ready-made desk in a workshop: the right tools laid out, the project open, nothing to install. When you leave, the desk is put away, and you pay only for the time you used it. A **codespace** is that desk. It is a development environment that runs on a computer in GitHub's cloud, created from a repository and a branch. You work in it through your browser or through your desktop editor, and the terminal inside runs on the cloud machine, not on yours.

A codespace is made of a **container**: a small, isolated computer-in-a-box that starts from an **image** (a packaged starting point, such as "Linux with Node 22 installed"). Your repository is cloned into it and you edit files there.

**`devcontainer.json`** describes the environment, so every person gets the same one. It lives in the repository, at `.devcontainer/devcontainer.json` (or `.devcontainer.json` in the root), and is plain JSON with one allowed extra: `//` comment lines. The common settings:

- `name`: a label.
- `image`: the starting image. Instead of an image you can give a `build` section that points to your own Dockerfile.
- `features`: ready-made add-ons, such as a language tool or the GitHub CLI.
- `forwardPorts`: ports of a web server running inside, so you can open it in your browser.
- `postCreateCommand`: a command to run once after the container is made, for example `npm install`.
- `customizations`: editor settings and extensions for everyone who opens it.

```json
{
  // A cloud computer for site-lab: Node 22 and a preview port.
  "name": "site-lab",
  "image": "mcr.microsoft.com/devcontainers/javascript-node:22",
  "forwardPorts": [8000],
  "postCreateCommand": "npm install"
}
```

The image name above is an example; check the dev containers project's list of images for the current tags. If a repository has no such file, GitHub uses a default image that has common tools.

**Prebuilds.** Creating a codespace can take minutes while the image is built and the command runs. A **prebuild** does that work ahead of time, whenever the repository changes, so a new codespace starts fast. It is a repository setting and uses some storage and compute; consider it for big projects many people open.

**Stopping and deleting.** A codespace that is running uses compute, and one that exists uses storage; both count towards your usage. As of December 2026, personal accounts get some free usage each month and organizations can set budgets, but the amounts depend on your plan, so read your account's billing page. A codespace stops itself after a period of inactivity, and you can stop it by hand from the Codespaces list. **Stopping** keeps your files; **deleting** removes the environment and everything in it that was never pushed. Commit and push first.

**Codespaces secrets.** A secret your code needs (an API key for testing, say) must never go in `devcontainer.json` or the repository. Add it in your account's settings under Codespaces, or in the repository or organization settings, and choose which repositories may use it. Inside the codespace it appears as an environment variable. It is separate from the Actions secrets of Lesson [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md), which only workflows read.

**When to use one.**

- You help someone get started, and "install these six things" would take a day.
- You fix something from a tablet, a borrowed computer or a locked-down laptop.
- You want to test a pull request in a clean environment without touching your own.
- You teach a workshop where every machine must behave the same.

It is a weaker fit when you need special hardware or a very large local dataset, must work offline, or your company's rules do not allow code in a cloud environment. Ask before you move work there.

## 2 · Why it matters

- **"Works on my machine" gets rarer.** The file in the repository defines the environment for all.
- **Onboarding shrinks** from a day of installing to opening a link.
- **A forgotten codespace costs money and may hold unpushed work.** Stop and delete with care.
- **Secrets stay out of the repository** when they live in the right place.

## 3 · Try it

Fifteen minutes, in a new practice folder. You write the file on your own computer; the cloud part is optional.

1. Build the lab and look at it:

```bash
bash ~/git-github-course/practice/m14-site-lab.sh
cd ~/git-practice/site-lab
git ls-files
```

2. Create the dev container file, with a comment line:

```bash
mkdir .devcontainer
cat > .devcontainer/devcontainer.json <<'EOF'
{
  // A cloud computer for site-lab: Node 22 and a preview port.
  "name": "site-lab",
  "image": "mcr.microsoft.com/devcontainers/javascript-node:22",
  "forwardPorts": [8000],
  "postCreateCommand": "npm install",
  "customizations": {
    "vscode": {
      "extensions": ["editorconfig.editorconfig"]
    }
  }
}
EOF
```

3. Check that it is valid JSON. Plain JSON tools reject `//` lines, so the command below drops the comment lines first:

```bash
node -e "const t=require('fs').readFileSync('.devcontainer/devcontainer.json','utf8').replace(/^\s*\/\/.*$/gm,''); const j=JSON.parse(t); console.log(j.name, j.image, j.forwardPorts)"
```

4. Commit it:

```bash
git add .devcontainer
git commit -m "Add a dev container"
git status --short
```

5. **Optional, on GitHub, with your own `practice-sandbox`:** copy `.devcontainer/` into it, commit and push. In the repository, open the Code button's Codespaces tab and create a codespace on `main`. In its terminal run `node --version`. Then stop it from the Codespaces list, and delete it when you are finished. Skip this step if your plan or your company does not allow it.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 14.3`. It looks at `~/git-practice/site-lab`: `.devcontainer/devcontainer.json` is committed, parses as JSON once `//` comment lines are removed, has a `name`, and has an `image` or a `build` section.

**What you should see:** (1) `Ready: ...` from the script, then the files `README.md`, `package.json`, `site/index.html` and `site/style.css`. (2) No output. (3) One line: `site-lab mcr.microsoft.com/devcontainers/javascript-node:22 [ 8000 ]`. If you see `SyntaxError`, look for a missing comma or quote. (4) `[main a1b2c3d] Add a dev container` and `1 file changed`; your hash differs; then a clean `git status --short`. (5) In the codespace, a Node version starting with `v22`.

## 4 · In your repo

Read-only first.

```bash
git ls-files | grep -i devcontainer
```

- Does the repository already have a dev container file? If so, read it: which image, which commands, which ports?
- Look at the repository's Code button for a Codespaces tab, and at your account settings for Codespaces. Is the feature on, and does your organization pay for it?
- Does the README tell new people how to set up a machine? Would a dev container replace that page, or only add to it?

Adding `.devcontainer/` changes the setup of everyone who uses it, and prebuilds and billing are organization decisions: agree with your team first. Questions to bring to the team:

- Are we allowed to use cloud development environments with company code?
- Who pays, and who stops and deletes forgotten codespaces?
- Which secrets could a developer need in a codespace, and who creates them?

## 5 · Check yourself

1. What is a codespace? **A development environment in a container on a cloud computer, made from a repository and a branch, which you use through a browser or desktop editor.**
2. Which file describes it, and where does it live? **`devcontainer.json`, in `.devcontainer/` (or as `.devcontainer.json` in the repository root).**
3. What does a prebuild do? **It prepares the environment ahead of time, so a new codespace starts quickly.**
4. What is the difference between stopping and deleting a codespace? **Stopping keeps the files and uses little; deleting removes the environment, including anything not pushed.**
5. Where does a secret for a codespace belong? **In the Codespaces secrets settings, never in `devcontainer.json` or the repository.**

## 6 · Playbook note

In section 14 of your team Git playbook, write one line: do we use Codespaces or dev containers, who pays for them, and who creates the shared secrets? Mark it decided, guess (?) or open, and name who to ask.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs, "GitHub Codespaces" (creating, stopping and deleting codespaces; prebuilds; secrets; billing).
- The Development Containers specification (containers.dev): `devcontainer.json` properties and the list of images and features.
- roadmap.sh, "Git and GitHub": topic name "Codespaces" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Imagine you could borrow a ready-made desk in a workshop. The right tools laid out. The project already open. Nothing to install. When you leave, the desk is put away, and you pay only for the time you used it.

A codespace is that desk. It's a development environment that runs on a computer in GitHub's cloud, made from your repository and a branch. You use it from your browser or your desktop editor, and the terminal inside runs on the cloud machine.

What describes it? A small file, devcontainer dot json, in a folder called dot devcontainer. It names a starting image, maybe some add-ons, which ports to forward, and a command to run once, like npm install. It's plain JSON, and it even allows comment lines.

[ pause ]

Creating a codespace can take a few minutes. A prebuild does that work ahead of time, so the next one starts fast.

Now the money and the safety part. A running codespace uses compute. An existing one uses storage. It stops by itself after a while, and you can stop it by hand. Stopping keeps your files. Deleting removes everything that was never pushed. So commit and push first.

Secrets go in the Codespaces secrets settings. Never in the devcontainer file. Never in the repo.

When is it a good idea? Onboarding. Quick fixes from a borrowed computer. Testing a pull request in a clean place. Workshops. When is it not? When you need special hardware, must work offline, or your company's rules forbid it.

In the practice repo, you'll write a devcontainer file and check that it parses.

</details>
