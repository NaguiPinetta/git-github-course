# Lesson 14.4 · Packages and Gists

**Covers:** GitHub Packages and its container registry at `ghcr.io`; image names and tags; who may see a package (visibility); signing in to the registry, and publishing from a workflow with the automatic `GITHUB_TOKEN`; Gists, public and secret, and cloning and pushing a gist with Git. **Does not cover:** writing Dockerfiles or running containers in depth, the `permissions:` key and secrets in general (Lesson [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md)), releases and their files (Lesson [10.2](../m10-tags-releases-and-hooks/10-2-github-releases.md)), or creating gists with the GitHub CLI (Module [12](../m12-github-cli-api-and-apps/README.md)).

## 1 · The idea

A warehouse keeps finished goods ready to ship; a pinboard holds a note you want to show someone. **GitHub Packages** is the warehouse: a place on GitHub to store built things (packages and container images) so that other projects and machines can fetch them. **Gists** are the pinboard: a place for a small snippet or a few files you want to keep or share.

**Packages.** GitHub Packages can host several kinds of package, including npm, Maven, NuGet and RubyGems packages, and container images. The **container registry** is the part for images, and its address is `ghcr.io`. A **container image** is a packaged program with everything it needs to run, built from a Dockerfile (Lesson [14.3](14-3-codespaces.md)). An image has a full name:

```
ghcr.io/<owner>/<image>:<tag>
```

The **owner** is your account or organization, written in lower case. The **tag** labels a version, for example `v1.0.0` (matching the Git tag of Lesson [10.1](../m10-tags-releases-and-hooks/10-1-tags.md)) or `latest`. A tag, like a Git tag, can be moved; a **digest** (`@sha256:...`) names exactly one build.

**Visibility.** A package has its own visibility, not always the same as the repository's. As of December 2026, a new container package is private to its owner by default; you can make it public in the package's settings, and then anyone can pull it without signing in. Connecting a package to a repository (a label named `org.opencontainers.image.source` in the Dockerfile does it) lets it share that repository's permissions and shows it on the repository page. Check who can read a package before you publish anything from a work repository.

**Signing in and publishing.** Two ways to prove who you are to the registry:

- **From a workflow**, use the automatic `GITHUB_TOKEN` (Lesson [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md)). It needs `packages: write`, and nothing else beyond `contents: read`. No secret to create, copy or rotate. Pass it through `env:`, never inside the script text.
- **From your computer**, use a personal access token with the package scopes (check the GitHub Docs for the token types the registry accepts). Pipe it to `docker login ghcr.io -u <username> --password-stdin` so it never appears in your shell history, and never write it in a file in the repository.

**Gists.** A **gist** is a tiny repository, at `gist.github.com`, with one or more files. Each save is a commit, so a gist has history, can be forked and starred, and renders Markdown. Two kinds:

- A **public** gist is listed on your profile and found by search.
- A **secret** gist is **unlisted**: not on your profile and not in search, but **anyone who has the address can open it**. It is not private. Anything you must keep private belongs in a private repository.

Because a gist is a Git repository, you can clone it and push to it like any other:

```bash
git clone https://gist.github.com/<gist-id>.git
```

A gist has no pull requests and no issues, only comments. People use gists for snippets, config files, short scripts and notes. If something grows, move it into a repository. Never put secrets in a gist, secret or not.

## 2 · Why it matters

- **One place for built things** means the same image runs on a laptop, in CI and in production.
- **No new password for CI.** The automatic token, limited by `permissions:`, replaces a stored one.
- **"Secret" is a trap word.** Many people paste a key into a secret gist thinking it is private.
- **A gist is a repository,** so the skills of this course (clone, commit, push) work on it.

## 3 · Try it

Twenty minutes. If you built `site-lab` in Lesson 14.3, go into it; otherwise build it first. Docker is not needed. The GitHub parts are optional.

1. Get the lab:

```bash
cd ~/git-practice
bash ~/git-github-course/practice/m14-site-lab.sh
cd site-lab
```

(If it says the folder exists, you built it before: just run `cd ~/git-practice/site-lab`.)

2. Write a Dockerfile that serves the `site/` folder:

```bash
cat > Dockerfile <<'EOF'
FROM nginx:alpine
COPY site/ /usr/share/nginx/html/
EOF
```

3. Write a workflow that publishes the image when you push a tag that starts with `v`. The token goes through `env:`; the image name is made lower case in the script:

```bash
mkdir -p .github/workflows
cat > .github/workflows/publish-image.yml <<'EOF'
name: Publish image
on:
  push:
    tags: ["v*"]
  workflow_dispatch:

permissions:
  contents: read
  packages: write

jobs:
  publish:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v5
      - name: Log in to ghcr.io
        env:
          TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: echo "$TOKEN" | docker login ghcr.io -u "$GITHUB_ACTOR" --password-stdin
      - name: Build and push
        run: |
          IMAGE="ghcr.io/${GITHUB_REPOSITORY,,}"
          docker build -t "$IMAGE:$GITHUB_REF_NAME" .
          docker push "$IMAGE:$GITHUB_REF_NAME"
EOF
git add Dockerfile .github
git commit -m "Add a Dockerfile and a publish workflow"
```

4. Practise a gist without GitHub. A bare repository stands in for the gist, and you clone, commit and push to it:

```bash
cd ~/git-practice
git init --bare -b main gist-origin.git
git clone gist-origin.git gist-demo
cd gist-demo
echo 'echo "hello from a gist"' > hello.sh
git add hello.sh
git commit -m "Add hello.sh"
git push -u origin main
echo 'echo "second line"' >> hello.sh
git commit -am "Add a second line"
git push
git log --oneline
```

5. **Optional, on GitHub:** open `gist.github.com`, create a **secret** gist with one file of harmless text, copy its address, and open it in a private browser window where you are not signed in. Then delete the gist from its page.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 14.4`. It looks at `~/git-practice/site-lab` (the `Dockerfile` and `publish-image.yml` are committed, the workflow has `packages: write` and no wider token rights, and the token comes from `secrets.GITHUB_TOKEN` through `env:`) and at `~/git-practice/gist-demo` (two commits, both pushed).

**What you should see:** (2) No output. (3) `[main a1b2c3d] Add a Dockerfile and a publish workflow` and `2 files changed`; your hash differs. (4) `Cloning into 'gist-demo'...` and a warning that you cloned an empty repository: that is expected. The first push prints `* [new branch]      main -> main` and `branch 'main' set up to track 'origin/main'.`; the second prints a line such as `a5b4a65..a4f9882  main -> main`. The log has two lines: `a4f9882 Add a second line` and `a5b4a65 Add hello.sh` (your hashes differ). (5) The secret gist opens in the private window without signing in. That is what "unlisted, not private" means.

## 4 · In your repo

Read-only first.

- Open the repository's front page: is there a **Packages** section on the right? Which packages are listed, who owns them, and are they public?
- Search the workflows for registry logins: `git grep -n -E 'docker login|ghcr.io|npm publish' -- .github`. Is a long-lived token used where `GITHUB_TOKEN` would do?
- Search your own gists (your profile, Gists). Is any "secret" gist holding something that should not be shared by link?

Publishing a package, or changing a package's visibility, is a team decision: agree with your team first. Questions to bring to the team:

- Where do we publish images and packages, and who may make one public?
- Which token does CI use to publish, and who reviews that workflow?
- May people use gists for work snippets, and what must never go into one?

## 5 · Check yourself

1. What is `ghcr.io`? **GitHub's container registry, the place for container images in GitHub Packages.**
2. Which permission lets a workflow publish a package with `GITHUB_TOKEN`? **`packages: write` (with `contents: read` for the checkout).**
3. Is a secret gist private? **No, it is unlisted: anyone with the address can read it.**
4. How do you copy a gist to your computer? **With `git clone` and the gist's address, because a gist is a Git repository.**
5. Why write the owner of an image in lower case? **Image names must be lower case, and account names may have capitals.**

## 6 · Playbook note

In section 14 of your team Git playbook, write one line: where do we publish packages or images, who may make one public, and what may never go into a gist? Mark it decided, guess (?) or open, and name who to ask.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs, "GitHub Packages", "Working with the Container registry" and "Creating gists".
- Docker documentation: `docker login` (`--password-stdin`), `docker build` and `docker push`.
- roadmap.sh, "Git and GitHub": topic names "GitHub Packages" and "Gists" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A warehouse keeps finished goods ready to ship. A pinboard holds a note you want to show someone. GitHub has both.

GitHub Packages is the warehouse. It stores built things so other projects and machines can fetch them. The container registry is the part for images, and its address is ghcr dot io. An image's full name is ghcr dot io, then the owner in lower case, then the image, then a tag, like version one point zero.

A package has its own visibility. A new container package starts private. Make it public, and anyone can pull it.

[ pause ]

To publish from a workflow, use the automatic GitHub token with one permission: packages write. No new secret to create or rotate. Pass it through env, never inside the script text. From your own computer, use a token with package scopes and pipe it to docker login with password-stdin, so it never lands in your history.

Now gists. A gist is a small repository with a few files. Every save is a commit. Public gists are listed and searchable. Secret gists are unlisted. That sounds private. It isn't. Anyone with the address can read it. If it must stay private, use a private repository.

And since a gist is a repository, git clone works on it. Edit, commit, push.

In the practice folder you'll write a Dockerfile and a publish workflow, then use a local repository to rehearse cloning and pushing a gist.

</details>
