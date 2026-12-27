#!/bin/sh
# release-notes.sh: draft release notes from the pull requests merged since a date.
# Prints Markdown to the screen. It changes nothing on GitHub; paste the text into a draft release.
set -eu

usage() {
  cat <<'USAGE'
Usage: release-notes.sh --since YYYY-MM-DD [-R OWNER/REPO] [--file merged.json]

  --since DATE           include pull requests merged on or after this day
  -R, --repo OWNER/REPO  repository to read (default: the repository of the current folder)
  --file merged.json     read a saved `gh pr list --state merged --json number,title,author,mergedAt`
                         file instead of calling GitHub (needs jq; for practice and tests)
  -h, --help             show this help

Needs the GitHub CLI (gh), signed in or with GH_TOKEN set, unless --file is used.
Token: read access to pull requests. Exit status: 0 done, 2 wrong usage or missing tool.
USAGE
}

since=""
repo=""
file=""
while [ $# -gt 0 ]; do
  case "$1" in
    -h|--help) usage; exit 0 ;;
    --since) [ $# -ge 2 ] || { usage >&2; exit 2; }; since=$2; shift 2 ;;
    -R|--repo) [ $# -ge 2 ] || { usage >&2; exit 2; }; repo=$2; shift 2 ;;
    --file) [ $# -ge 2 ] || { usage >&2; exit 2; }; file=$2; shift 2 ;;
    *) echo "unknown option: $1" >&2; usage >&2; exit 2 ;;
  esac
done
[ -n "$since" ] || { usage >&2; exit 2; }
case "$since" in
  [0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]) ;;
  *) echo "error: --since must look like 2026-12-01" >&2; exit 2 ;;
esac

fields="number,title,author,mergedAt"
filter='sort_by(.mergedAt) | .[] | "- \(.title) (#\(.number), @\(.author.login))"'

if [ -n "$file" ]; then
  command -v jq >/dev/null 2>&1 || { echo "error: --file needs jq (https://jqlang.org)" >&2; exit 2; }
  [ -r "$file" ] || { echo "error: cannot read $file" >&2; exit 2; }
  lines=$(jq -r --arg since "$since" 'map(select(.mergedAt[0:10] >= $since)) | '"$filter" "$file")
else
  command -v gh >/dev/null 2>&1 || { echo "error: the GitHub CLI (gh) is not installed" >&2; exit 2; }
  if [ -n "$repo" ]; then
    lines=$(gh pr list --repo "$repo" --state merged --search "merged:>=$since" --limit 200 --json "$fields" --jq "$filter")
  else
    lines=$(gh pr list --state merged --search "merged:>=$since" --limit 200 --json "$fields" --jq "$filter")
  fi
fi

echo "## Changes since $since"
echo
if [ -z "$lines" ]; then echo "No pull requests were merged in this period."; else printf '%s\n' "$lines"; fi
