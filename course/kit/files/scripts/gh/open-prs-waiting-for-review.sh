#!/bin/sh
# open-prs-waiting-for-review.sh: list open pull requests that still wait for a review.
# A pull request is "waiting" when it is open, not a draft, and has neither an approval
# nor a "changes requested" review. One line per pull request, oldest first:
#   #NUMBER <tab> title <tab> author <tab> date opened
set -eu

usage() {
  cat <<'USAGE'
Usage: open-prs-waiting-for-review.sh [-R OWNER/REPO] [--limit N] [--file prs.json]

  -R, --repo OWNER/REPO  repository to read (default: the repository of the current folder,
                         or the one named in the GH_REPO variable)
  --limit N              how many open pull requests to read (default 100)
  --file prs.json        read a saved `gh pr list --json ...` file instead of calling GitHub
                         (needs jq; for practice and tests, no sign-in needed)
  -h, --help             show this help

Needs the GitHub CLI (gh), signed in or with GH_TOKEN set, unless --file is used.
Token: read access to pull requests. Exit status: 0 done, 2 wrong usage or missing tool.
USAGE
}

repo=""
limit=100
file=""
while [ $# -gt 0 ]; do
  case "$1" in
    -h|--help) usage; exit 0 ;;
    -R|--repo) [ $# -ge 2 ] || { usage >&2; exit 2; }; repo=$2; shift 2 ;;
    --limit) [ $# -ge 2 ] || { usage >&2; exit 2; }; limit=$2; shift 2 ;;
    --file) [ $# -ge 2 ] || { usage >&2; exit 2; }; file=$2; shift 2 ;;
    *) echo "unknown option: $1" >&2; usage >&2; exit 2 ;;
  esac
done

fields="number,title,author,createdAt,isDraft,reviewDecision"
filter='map(select(.isDraft == false and (.reviewDecision == null or .reviewDecision == "" or .reviewDecision == "REVIEW_REQUIRED")))
  | sort_by(.createdAt) | .[]
  | ["#\(.number)", .title, .author.login, .createdAt[0:10]] | @tsv'

if [ -n "$file" ]; then
  command -v jq >/dev/null 2>&1 || { echo "error: --file needs jq (https://jqlang.org)" >&2; exit 2; }
  [ -r "$file" ] || { echo "error: cannot read $file" >&2; exit 2; }
  result=$(jq -r "$filter" "$file")
else
  command -v gh >/dev/null 2>&1 || { echo "error: the GitHub CLI (gh) is not installed" >&2; exit 2; }
  if [ -n "$repo" ]; then
    result=$(gh pr list --repo "$repo" --state open --limit "$limit" --json "$fields" --jq "$filter")
  else
    result=$(gh pr list --state open --limit "$limit" --json "$fields" --jq "$filter")
  fi
fi

if [ -z "$result" ]; then
  echo "Nothing is waiting for review." >&2
else
  printf '%s\n' "$result"
fi
