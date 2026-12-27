# Lesson 12.4 · The GitHub API: REST and GraphQL

**Covers:** what the GitHub API is; the REST API (resources, verbs, the authorization header, pagination, rate limits and conditional requests in general terms); the GraphQL API (one address, queries and mutations, variables, node IDs, paging with a cursor); choosing between them; calling both with `gh api`. **Does not cover:** `gh` commands that wrap the API (Lessons [12.2](12-2-repositories-issues-and-pull-requests-from-gh.md) and [12.3](12-3-gh-in-automation.md)), who or what may call the API (Lesson [12.5](12-5-github-apps-and-oauth-apps.md)), being called by GitHub (Lesson [12.6](12-6-webhooks.md)), or every endpoint: the API reference on docs.github.com is the place for those.

## 1 · The idea

Think of a library with two ways to ask for books. With the **catalogue desk** (REST), you ask for one thing by its exact name: "the book at shelf 12, number 4". You get the whole book, and you walk back for the next one. With the **research desk** (GraphQL), you write down exactly which chapters from which books you want, and you get one parcel with only those. Both desks serve the same library. Everything you do on github.com, and everything `gh` does, goes through one of them.

**REST.** The REST API has a **resource** for each kind of thing, at an address (a **path**) under `https://api.github.com`, and the HTTP **verb** says what to do:

- `GET /repos/{owner}/{repo}` reads a repository. `GET /repos/{owner}/{repo}/issues` lists its issues.
- `POST /repos/{owner}/{repo}/issues` creates an issue. `PATCH` changes part of something, `PUT` replaces or sets it, `DELETE` removes it.

The answer is JSON. A request names its token in the **`Authorization`** header (`Authorization: Bearer <token>`), asks for the usual format with `Accept: application/vnd.github+json`, and can pin the behaviour it expects with the `X-GitHub-Api-Version` header (look up the current value in the docs). A status code says how it went: 200 worked, 201 created, 401 no valid token, 403 not allowed (or a limit hit), 404 not found (also what you get for a private thing you may not see), 422 the request was well formed but invalid.

**Pages.** Lists come in pages. A request can set `per_page` and `page`, and the answer carries a **`Link`** header that names the next page (`rel="next"`) and the last. Programs follow it until there is no next link.

**Rate limits.** GitHub limits how much one token may ask for, so one script cannot slow everyone down. As of December 2026, there is a main limit per hour, higher for signed-in requests than anonymous ones, and separate **secondary limits** against bursts of fast requests. The answer headers `x-ratelimit-remaining` and `x-ratelimit-reset` tell you where you stand, and `GET /rate_limit` reads it. A request over the limit fails (403 or 429); wait until the reset time, and do not retry in a tight loop. Numbers change, so the docs, not this lesson, give them.

**Conditional requests.** The answer to a `GET` has an **`ETag`**. Send it back in `If-None-Match` next time: if nothing changed, GitHub answers `304 Not Modified` with no body, which is cheap, and the docs say how it counts against your limit. A script that polls the same list should use this.

**GraphQL.** GraphQL has **one address**, `POST /graphql`, and you send a **query** that describes the data you want:

```graphql
query($owner: String!, $name: String!) {
  repository(owner: $owner, name: $name) {
    pullRequests(states: OPEN, first: 20) {
      nodes { number title reviewDecision }
    }
  }
}
```

The answer has the same shape as the question, and only the fields you asked for. **Variables** (`$owner`) keep values out of the query text. A query reads; a **mutation** changes something, such as `addComment` or `closeIssue`. Paging uses a **cursor**: ask for `pageInfo { hasNextPage endCursor }` and pass `endCursor` as `after:` in the next call. Everything has a **node ID**, a global identifier (REST answers include it as `node_id`, and `gh pr view 12 --json id` prints one), and mutations take it instead of a number. GraphQL has its own limit, counted in points by how big the query is.

**Choosing.** REST is the better start when you need one thing, a simple action, or an answer that is easy to cache and test. GraphQL is better when you need related data in one trip (pull requests with their review decision and labels, without a request per pull request), or a field REST does not give. Some newer features arrived in one API first, so check the docs for the feature you want. You can mix them.

**Both through `gh api`.** `gh api` handles the token, the headers and the paging:

```bash
gh api repos/{owner}/{repo}
gh api repos/{owner}/{repo}/issues --paginate --jq '.[].title'
gh api repos/{owner}/{repo}/issues -f title="Check the opening hours" -f body="Sunday looks wrong."
gh api graphql -F owner='{owner}' -F name='{repo}' -f query="$(cat queries/open-prs.graphql)"
```

`{owner}` and `{repo}` are filled from the current repository. Adding `-f` (a text field) or `-F` (a typed field, or `@file`) turns a `GET` into a `POST`; `--method GET` keeps it a query string. Add `--paginate` and, for GraphQL, make the query accept `$endCursor: String` and ask for `pageInfo`. The second command reads data, the third **creates an issue** on GitHub, so run it only in the sandbox.

## 2 · Why it matters

- **The API is the real interface.** The website, `gh`, the Actions and most apps all use it; knowing it explains why something works or fails.
- **Limits and pages decide whether a script is correct.** A script that reads only page 1, or hammers the API, gives wrong answers or gets blocked.
- **Choosing well saves requests.** One GraphQL query can replace dozens of REST calls; one REST call can be simpler than any query.
- **`gh api` is the safe way in.** It keeps the token out of your command line and out of your shell history.

## 3 · Try it

Twenty-five minutes in `~/git-practice/gh-lab`. Steps 1 to 4 are offline and use the saved files. Step 5 is optional and read-only against your sandbox. The numbers in the saved headers are made up and much smaller than real limits.

1. Read the headers of a saved REST answer:

```bash
cd ~/git-practice/gh-lab
cat sample/response-headers.txt
```

2. Pull out the pieces a script uses: the next page, the remaining requests and the ETag:

```bash
grep -o 'page=[0-9]*>; rel="next"' sample/response-headers.txt
grep -i "x-ratelimit-remaining" sample/response-headers.txt
grep -i "^etag" sample/response-headers.txt
```

3. Do by hand what `--paginate` does: read both saved pages, join them into one list, and print one line per issue:

```bash
mkdir -p out
node -e '
const fs = require("node:fs");
const all = ["sample/issues-page-1.json", "sample/issues-page-2.json"].flatMap((f) => JSON.parse(fs.readFileSync(f, "utf8")));
for (const i of all) console.log("#" + i.number + " " + i.title);
' > out/issue-titles.txt
cat out/issue-titles.txt
```

4. Write the GraphQL query from this lesson into `queries/open-prs.graphql`, so that it can page: it needs `$endCursor: String`, `after: $endCursor` and `pageInfo { hasNextPage endCursor }`:

```bash
mkdir -p queries
cat > queries/open-prs.graphql <<'EOF'
query($owner: String!, $name: String!, $endCursor: String) {
  repository(owner: $owner, name: $name) {
    pullRequests(states: OPEN, first: 20, after: $endCursor) {
      nodes {
        number
        title
        author { login }
        reviewDecision
      }
      pageInfo { hasNextPage endCursor }
    }
  }
}
EOF
```

5. Optional, online, from a clone of your sandbox (read-only): `gh api repos/{owner}/{repo} --jq .full_name`, then `gh api rate_limit --jq .resources.core`, then `gh api graphql --paginate -F owner='{owner}' -F name='{repo}' -f query="$(cat ~/git-practice/gh-lab/queries/open-prs.graphql)"`.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 12.4`. It reads `out/issue-titles.txt` and `queries/open-prs.graphql` in `gh-lab`. It checks the five lines in order and the query's variables, its fields, its cursor and its braces; it does not run the query. The Check it card after the choosing paragraph is a short writing task.

**What you should see:** (1) Eight lines: `HTTP/2 200`, a content type, an `etag`, a `link` with a `next` and a `last` address, and four `x-ratelimit-` lines. (2) `page=2>; rel="next"`, `x-ratelimit-remaining: 97` and the ETag line. (3) Five lines, newest first: `#12 Menu is hard to read on a phone`, `#11 Add a vegan section`, `#10 Opening hours are wrong on Sunday`, `#9 Typo in the about page`, `#8 Photos load slowly`. (4) No output. (5) The repository name as `OWNER/practice-sandbox`; the `core` limit as a small object with `limit`, `remaining`, `reset` and `used` (numbers differ); then the pull requests as JSON, one object per page.

## 4 · In your repo

Read-only, and only if you are signed in:

```bash
gh api rate_limit --jq .resources.core
gh api repos/{owner}/{repo} --jq '{name: .name, private: .private, default_branch: .default_branch}'
```

- Which scripts or tools at work already call the API, and with which token?
- Does any of them read only the first page of a list? Does any retry in a loop after an error?
- Where would one GraphQL query replace many `gh` or REST calls?

Questions to bring to the team:

- What is our rule for choosing between `gh` commands, REST (`gh api`) and GraphQL in team scripts?
- Who watches for rate-limit failures, and what should a script do when it hits one?

## 5 · Check yourself

1. Name two things a REST request needs to say. **The path of the resource and the verb (`GET`, `POST`, `PATCH`, `PUT` or `DELETE`); a token goes in the `Authorization` header.**
2. How does a program read all the pages of a list? **It follows the `rel="next"` address in the `Link` header (or `gh api --paginate`) until there is none.**
3. What does an `ETag` with `If-None-Match` give you? **A `304 Not Modified` answer with no body when nothing changed.**
4. What is the difference between a GraphQL query and a mutation? **A query reads data; a mutation changes it.**
5. When is GraphQL the better choice? **When you need related data in one trip, or a field that REST does not offer.**

## 6 · Playbook note

In section 12 of your team Git playbook, write one line: when do our scripts use `gh` commands, `gh api` (REST) or GraphQL, and what do they do when they hit a rate limit? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "REST API" (getting started, pagination, rate limits, conditional requests) and "GraphQL API" (forming calls, pagination, node IDs).
- GitHub CLI manual: `gh api`, and the local `gh api --help`.
- Fielding, "Architectural Styles and the Design of Network-based Software Architectures" (2000), chapter 5, for the idea of REST.
- roadmap.sh, "Git and GitHub": the topic names "REST API" and "GraphQL" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture a library with two ways to ask for books. At the catalogue desk, you name one thing exactly, shelf twelve, number four, and you get the whole book. For the next one, you walk back. At the research desk, you write down which chapters of which books you want, and you get one parcel with just those.

That's REST and GraphQL. Everything you do on GitHub, and everything GH does, goes through one of them.

[ pause ]

REST has an address for each kind of thing. Get repos, owner, repo, reads a repository. Post to the issues address creates an issue. Patch changes part of something, delete removes it. The answer is JSON, and your token goes in the Authorization header.

Lists come in pages. The answer has a Link header that names the next page. You follow it until it's gone.

GitHub also limits how much a token may ask for, with a main limit per hour and extra limits against bursts. The headers tell you how much is left. When you hit it, wait until the reset. Don't retry in a loop.

[ pause ]

For a request you repeat, use the ETag. Send it back, and if nothing changed, you get a three oh four with no body.

GraphQL has one address. You send a query that describes the data you want, and the answer has the same shape as your question. A query reads. A mutation changes. Things have node IDs, and paging uses a cursor.

How to choose? REST for one thing, a simple action, easy to cache. GraphQL when you need related data in one trip, like pull requests with their review decision.

[ pause ]

And GH api does both. It adds the token, the headers and, with dash dash paginate, the paging for you.

Try it now on saved answers: read the headers, join two pages by hand, and write a GraphQL query that can page. Then, if you like, ask your sandbox, read-only.

</details>
