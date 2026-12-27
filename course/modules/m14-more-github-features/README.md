# Module 14 · More GitHub features

This module is a tour of the GitHub features around the code: the security tools, an AI assistant and a place to compare models, cloud development environments, packages and gists, websites with GitHub Pages, and the Marketplace with its programmes for giving back and learning. You practise in two small repositories, `security-lab` and `site-lab`, plus a few optional steps in your own `practice-sandbox`; nothing here touches a work repository.

| | Page | Time |
|---|---|---|
| 14.1 | [Security features](14-1-security-features.md) | 30 min |
| 14.2 | [Copilot and GitHub Models](14-2-copilot-and-github-models.md) | 20 min |
| 14.3 | [Codespaces](14-3-codespaces.md) | 20 min |
| 14.4 | [Packages and Gists](14-4-packages-and-gists.md) | 25 min |
| 14.5 | [GitHub Pages](14-5-github-pages.md) | 25 min |
| 14.6 | [Marketplace, Sponsors and Education](14-6-marketplace-sponsors-and-education.md) | 15 min |

**By the end of this module** you can write a security policy and a Dependabot file, explain what each repository security feature does and who should own its alerts, sign a commit and a tag and check the signature, set rules for AI tools (what they may do, what is never pasted, how their code is reviewed), describe an environment in a `devcontainer.json`, publish an image with the automatic token and use a gist safely, publish a small static site with a Pages workflow, and review a Marketplace action before your team uses it. You will have `SECURITY.md` and `dependabot.yml` ready to copy to work.

**Adds to the work kit:** the [Security baseline](../../kit/security-baseline.md).

## Milestone: use it at work

- **At work you can now:** tell people how to report a security problem, find vulnerable and outdated dependencies early, stop secrets before they are pushed, and say plainly what your team does about signing and AI tools.
- **Tool:** [Security baseline](../../kit/security-baseline.md), copied into your repository as `SECURITY.md` (from [files/SECURITY.md](../../kit/files/SECURITY.md)) and `.github/dependabot.yml` (from [files/.github/dependabot.yml](../../kit/files/.github/dependabot.yml)).
- **Playbook section:** 14, which now holds who owns security alerts and how fast they are handled, which security features are on, whether commits are signed, the AI-use rules, and who approves Marketplace apps.
- **Done when:**
  - [ ] `SECURITY.md` is on `main` with its four headings and a contact that a team reads, and the Security tab shows it.
  - [ ] `.github/dependabot.yml` lists `github-actions` and your language's ecosystem, and a person is named for its pull requests and for alerts.
  - [ ] Dependency graph, Dependabot alerts, secret scanning with push protection and code scanning are on, or the playbook says why not and who decided.
  - [ ] The playbook states the signed-commits decision and the AI-use rules.
  - [ ] Every answer in playbook section 14 is marked decided, guess (?) or open, and every open item has a name next to it.

**Team session (optional, about an hour):** open the repository's Security tab together and walk through every feature in the baseline: on, off, or not on your plan? Pick the oldest open alert and decide who fixes it and by when. Then try the push protection on purpose, with a fake token in a test branch, to see what a developer sees. Finish by reading the AI-use questions aloud and writing the first answers in the playbook.
