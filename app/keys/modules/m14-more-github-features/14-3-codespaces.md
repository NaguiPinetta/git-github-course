# Key points · 14.3 Codespaces

## What this lesson covers
at: what a codespace is
A **codespace** is a cloud development environment made from a repository. Described by `devcontainer.json`; prebuilds, stopping to save usage, secrets, and when to use it.

## A borrowed desk
at: Imagine you could borrow a ready-made desk in a workshop
A ready desk, tools laid out, project open. When you leave it is put away and you pay for the **time used**. A codespace is that desk, running in GitHub's cloud; its terminal runs there, not on your machine.

## Containers and images
at: A codespace is made of a
It runs in a **container** started from an **image**, a packaged starting point such as "Linux with Node 22". Your repository is cloned into it.

## The devcontainer file
at: describes the environment, so every person gets the same one
`.devcontainer/devcontainer.json` is plain JSON that also allows `//` comment lines. It lives **in the repository**, so everyone gets the same environment.

## Common settings
at: a label.
`name`, `image` (or a `build` with your Dockerfile), `features` add-ons, `forwardPorts`, `postCreateCommand` (runs once) and `customizations` for editor extensions.

## Example and defaults
at: The image name above is an example
The image name is an example: check the list of images for current tags. With **no file**, GitHub uses a default image with common tools.

## Prebuilds
at: Creating a codespace can take minutes while the image is built
A **prebuild** does the build work ahead of time, so a new codespace starts fast. It is a repository setting that uses storage and compute.

## Stopping and deleting
at: A codespace that is running uses compute
Running uses compute, existing uses storage. It stops when idle, or you stop it. **Stopping keeps files; deleting removes everything not pushed.** Commit and push first. Allowances depend on your plan.

## Codespaces secrets
at: A secret your code needs
Never put a secret in `devcontainer.json`. Add it under **Codespaces secrets** in settings. It appears as an environment variable, and is separate from Actions secrets.

## When to use one
at: You help someone get started
Good for onboarding, quick fixes from any computer, testing a pull request cleanly, and workshops. Weak for special hardware, offline work, or rules against cloud code.

## Why it matters
at: "Works on my machine" gets rarer.
The file defines the environment for all, onboarding shrinks, forgotten codespaces cost money and hold unpushed work, and secrets stay out of the repo.

## In your repo
at: Does the repository already have a dev container file
Look for an existing dev container file, check whether Codespaces is on and who pays, and ask whether it would replace or add to the setup page.

## Questions for the team
at: Are we allowed to use cloud development environments
May we use cloud environments with company code? Who pays and cleans up? Which secrets do developers need?
