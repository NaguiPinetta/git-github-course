#!/usr/bin/env bash
# Builds ~/git-practice/gh-lab: saved sample data shaped like what the GitHub CLI, the REST API and webhooks
# return, so you can practise filtering JSON, writing scripts and checking a webhook signature with no
# network and no sign-in. Everything in sample/ is made up. The webhook secret is a PRACTICE value.
# Needs Node 22 or later (it computes the practice signature). Used in Lessons 12.1 to 12.6.
. "$(dirname "$0")/lib.sh"

command -v node >/dev/null 2>&1 || { echo "This script needs Node (see the setup checklist)." >&2; exit 1; }

new_practice_repo gh-lab
mkdir -p sample

# --- a saved `gh pr list --json number,title,author,createdAt,isDraft,reviewDecision,url,labels` ---
cat > sample/prs.json <<'JSON'
[
  {"number": 41, "title": "Add opening hours page", "author": {"id": "U_example_1", "is_bot": false, "login": "sam-example", "name": "Sam Example"}, "createdAt": "2026-12-01T09:15:00Z", "isDraft": false, "reviewDecision": "REVIEW_REQUIRED", "url": "https://github.com/example-org/shop/pull/41", "labels": [{"id": "L_1", "name": "enhancement", "description": "A new feature or an improvement", "color": "a2eeef"}]},
  {"number": 42, "title": "Fix typo in README", "author": {"id": "U_example_2", "is_bot": false, "login": "lee-example", "name": "Lee Example"}, "createdAt": "2026-12-02T10:30:00Z", "isDraft": false, "reviewDecision": "APPROVED", "url": "https://github.com/example-org/shop/pull/42", "labels": [{"id": "L_2", "name": "documentation", "description": "Docs are missing, wrong or unclear", "color": "0075ca"}]},
  {"number": 43, "title": "WIP: new menu layout", "author": {"id": "U_example_1", "is_bot": false, "login": "sam-example", "name": "Sam Example"}, "createdAt": "2026-12-03T14:00:00Z", "isDraft": true, "reviewDecision": "", "url": "https://github.com/example-org/shop/pull/43", "labels": []},
  {"number": 44, "title": "Update coffee prices", "author": {"id": "U_example_3", "is_bot": false, "login": "robin-example", "name": "Robin Example"}, "createdAt": "2026-12-04T08:45:00Z", "isDraft": false, "reviewDecision": "CHANGES_REQUESTED", "url": "https://github.com/example-org/shop/pull/44", "labels": [{"id": "L_3", "name": "bug", "description": "Something is broken or behaves wrongly", "color": "d73a4a"}]},
  {"number": 45, "title": "Add parking info", "author": {"id": "U_example_2", "is_bot": false, "login": "lee-example", "name": "Lee Example"}, "createdAt": "2026-12-05T16:20:00Z", "isDraft": false, "reviewDecision": "REVIEW_REQUIRED", "url": "https://github.com/example-org/shop/pull/45", "labels": [{"id": "L_1", "name": "enhancement", "description": "A new feature or an improvement", "color": "a2eeef"}]},
  {"number": 46, "title": "Bump actions/checkout", "author": {"id": "B_example_1", "is_bot": true, "login": "dependabot[bot]", "name": ""}, "createdAt": "2026-12-07T06:05:00Z", "isDraft": false, "reviewDecision": "", "url": "https://github.com/example-org/shop/pull/46", "labels": []}
]
JSON

# --- a saved `gh pr list --state merged --json number,title,author,mergedAt` ---
cat > sample/prs-merged.json <<'JSON'
[
  {"number": 37, "title": "Add tea to the menu", "author": {"id": "U_example_3", "is_bot": false, "login": "robin-example", "name": "Robin Example"}, "mergedAt": "2026-11-26T12:00:00Z"},
  {"number": 39, "title": "List bank holidays", "author": {"id": "U_example_2", "is_bot": false, "login": "lee-example", "name": "Lee Example"}, "mergedAt": "2026-12-02T15:10:00Z"},
  {"number": 40, "title": "Show the phone number", "author": {"id": "U_example_1", "is_bot": false, "login": "sam-example", "name": "Sam Example"}, "mergedAt": "2026-12-04T09:40:00Z"}
]
JSON

# --- two pages of a REST answer, as `GET /repos/{owner}/{repo}/issues?per_page=3&page=N` would give them ---
cat > sample/issues-page-1.json <<'JSON'
[
  {"number": 12, "title": "Menu is hard to read on a phone", "state": "open", "user": {"login": "lee-example"}, "labels": [{"name": "bug"}]},
  {"number": 11, "title": "Add a vegan section", "state": "open", "user": {"login": "robin-example"}, "labels": [{"name": "enhancement"}]},
  {"number": 10, "title": "Opening hours are wrong on Sunday", "state": "open", "user": {"login": "sam-example"}, "labels": [{"name": "bug"}]}
]
JSON
cat > sample/issues-page-2.json <<'JSON'
[
  {"number": 9, "title": "Typo in the about page", "state": "open", "user": {"login": "lee-example"}, "labels": [{"name": "documentation"}]},
  {"number": 8, "title": "Photos load slowly", "state": "open", "user": {"login": "sam-example"}, "labels": []}
]
JSON
cat > sample/response-headers.txt <<'EOF2'
HTTP/2 200
content-type: application/json; charset=utf-8
etag: "a1b2c3d4e5f60718"
link: <https://api.github.com/repositories/1/issues?per_page=3&page=2>; rel="next", <https://api.github.com/repositories/1/issues?per_page=3&page=2>; rel="last"
x-ratelimit-limit: 100
x-ratelimit-remaining: 97
x-ratelimit-reset: 1796000000
x-ratelimit-resource: core
EOF2

# --- what an app installation can do: the "permissions" part of an installation record (made up) ---
cat > sample/app-installation.json <<'JSON'
{
  "id": 1001,
  "app_slug": "example-triage-bot",
  "target_type": "Organization",
  "repository_selection": "selected",
  "permissions": {
    "metadata": "read",
    "contents": "read",
    "issues": "write",
    "pull_requests": "write",
    "actions": "read",
    "administration": "write"
  },
  "events": ["issues", "pull_request"]
}
JSON

# --- a webhook delivery: payload, practice secret, and the signature header GitHub would send ---
printf '%s' '{"action":"opened","number":47,"pull_request":{"title":"Add parking info","user":{"login":"lee-example"},"draft":false},"repository":{"full_name":"example-org/shop"},"sender":{"login":"lee-example"}}' > sample/webhook-payload.json
printf '%s\n' 'practice-secret-not-a-real-secret' > sample/practice-secret.txt
node -e '
const { createHmac } = require("node:crypto");
const { readFileSync, writeFileSync } = require("node:fs");
const secret = readFileSync("sample/practice-secret.txt", "utf8").trim();
const body = readFileSync("sample/webhook-payload.json");
writeFileSync("sample/webhook-signature.txt", "sha256=" + createHmac("sha256", secret).update(body).digest("hex") + "\n");
'

cat > README.md <<'EOF2'
# gh-lab

Practice material for Module 12. Nothing here is real: every name, number and address is made up.

- `sample/prs.json`, `sample/prs-merged.json`: saved output shaped like `gh pr list --json ...`
- `sample/issues-page-1.json`, `sample/issues-page-2.json`, `sample/response-headers.txt`: two pages of a REST answer and its headers
- `sample/app-installation.json`: the permissions of a pretend GitHub App
- `sample/webhook-payload.json`, `sample/webhook-signature.txt`, `sample/practice-secret.txt`: one webhook delivery.
  The secret is a PRACTICE value. Never use it anywhere real.
EOF2

git add -A
git commit -q -m "Start gh-lab"

done_msg
