# CI workflow

**Question it answers:** how do we make sure that every change is built and tested on a clean machine before it is merged, without giving the automation more power than it needs? Module 11 builds it. It lands in your work repository as `.github/workflows/ci.yml` (plus `.github/dependabot.yml` to keep its actions current), and its questions fill section 11 of the [team Git playbook](team-playbook.md).

Copy the ready files from [`files/.github/`](files/.github/), change only the lines marked `CHANGE`, and put them in through a pull request (the first run happens on that pull request). Mark every answer **decided**, **guess (?)** or **open**, and put a name next to every open item.

## What the CI must run

CI runs **the same commands a developer runs on a laptop**, and nothing special. If a person cannot reproduce a CI failure locally, the workflow is doing too much.

| Step | Why | In `ci.yml` |
|---|---|---|
| Get the code | The runner starts empty | `actions/checkout` |
| Set up the language | Same version as the team | `setup-node`, `setup-python` or another `setup-*` action |
| Install dependencies from the lock file | Same packages as everyone | `npm ci`, `pip install -r requirements.txt` |
| Run the tests | The reason CI exists | `npm test`, `python -m pytest` |
| Lint and build (if the team has them) | Catches style and build errors early | Add one `run:` step each, after the tests or as a second job |

Keep it to one job called `test` until you need more. Every extra job is another check name to maintain.

## Decisions

| Question | Options | A safe start |
|---|---|---|
| **Trigger.** When does it run? | Pull requests, pushes to `main`, by hand, on a schedule | `pull_request`, `push` on `main` only, and `workflow_dispatch` (Lesson [11.2](../modules/m11-github-actions/11-2-triggers-and-scheduled-workflows.md)) |
| **Path filters.** Skip it for docs-only changes? | Yes, saving time; or no | **No** for the workflow whose check is required: a skipped workflow leaves the required check waiting forever |
| **Runner.** Which machine? | `ubuntu-latest`, a pinned image such as `ubuntu-24.04`, a matrix of systems, self-hosted | `ubuntu-latest` for one system; a matrix only if users run the code on several (Lesson [11.3](../modules/m11-github-actions/11-3-runners.md)). No self-hosted runner on a public repository |
| **Permissions.** What may the token do? | Default, read-only, per job | `permissions: contents: read` at the top; extra rights for the one job that needs them (Lesson [11.5](../modules/m11-github-actions/11-5-secrets-and-environment-variables.md)) |
| **Secrets.** Does CI need any? | Usually none for tests | None. If one is needed, pass it through `env:` and never print it |
| **Caching.** Which dependencies? | Built-in cache of `setup-*`, `actions/cache`, none | `cache: npm` (or `pip`) on the setup action (Lesson [11.6](../modules/m11-github-actions/11-6-caching-dependencies-and-artifacts.md)) |
| **Old runs.** What happens when you push again? | Let both finish, or cancel the old one | Cancel on pull requests; never cancel runs on `main` |
| **Time limit.** | The default is very long | `timeout-minutes` on every job, about twice the normal time |
| **Third-party actions.** | Allowed, or only `actions/*` | Only `actions/*` to start; any other pinned to a full commit SHA, with the version in a comment (Lesson [11.7](../modules/m11-github-actions/11-7-workflow-status-and-marketplace-actions.md)) |

## Adapting `ci.yml`

1. **Node.** Works as it is. Set `node-version` to your project's version. `npm ci` needs a `package-lock.json` in the repository; for `yarn` or `pnpm` use `cache: yarn` or `cache: pnpm` and the matching install command.
2. **Python.** Use the commented block: `setup-python` with `cache: pip`, install from `requirements.txt`, run `python -m pytest`. Quote the version (`"3.12"`).
3. **Anything else.** Keep checkout and the settings above. Install the tools (a `setup-*` action if one exists), then run your usual test command, for example `make test`, `./gradlew test` or `go test ./...`.
4. **Monorepo or tests in a sub-folder.** Add `defaults: run: working-directory: <folder>` to the job (or set `cache-dependency-path` for the cache).
5. **Run it once on a branch** and read the log before you merge: the first run is the real test of the file.

## The required check

The check you require on `main` is named after the **job**: in the ready file it is `test`. Choose it in the repository's Settings, under Rules (rulesets) or Branches (branch protection), after the workflow has run once on the repository (Lesson [8.1](../modules/m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)). Write the exact name in the table below. If you rename the job or add a matrix, update the rule.

## Keeping actions current

Copy [`files/.github/dependabot.yml`](files/.github/dependabot.yml) to `.github/dependabot.yml`. Dependabot then opens a pull request when an action used in your workflows has a newer version. Add a block for your language's packages if the team wants those too.

## Fill-in table for playbook section 11

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Which events run CI (pull requests, pushes to `main`, schedule, by hand)? | | | |
| Which command does CI run to test, and is it the same as on a laptop? | | | |
| Which runner label, and is the image pinned? Are self-hosted runners allowed? | | | |
| What is the default token permission, and which jobs get more? | | | |
| Which secrets does CI use, who owns rotating them, and which targets need an environment with a reviewer? | | | |
| What do we cache, and how long do we keep artifacts? | | | |
| What is the exact name of the required check on `main`? | | | |
| Who may add a third-party action, and how is it pinned and updated? | | | |
| Who reviews changes to `.github/workflows/`? | | | |

## Done when

- [ ] `.github/workflows/ci.yml` is on `main`, runs on pull requests and on pushes to `main`, and its last run on `main` is green.
- [ ] It sets `permissions: contents: read`, has `concurrency` and a `timeout-minutes` on every job, and any third-party action is pinned to a full commit SHA.
- [ ] The CI check is required on `main`, under the exact name in the table, and a test pull request with a failing test cannot be merged.
- [ ] `.github/dependabot.yml` lists `github-actions`, and someone is named to review its pull requests.
- [ ] Every answer in playbook section 11 is marked decided, guess (?) or open, and every open item has a name next to it.
