#!/bin/sh
# label-sync.sh: make a repository's labels match a list in a file.
# Creates a missing label and updates the colour and description of an existing one.
# It never deletes a label. Without --apply it only prints what it would do.
set -eu

usage() {
  cat <<'USAGE'
Usage: label-sync.sh [--apply] [-R OWNER/REPO] labels.tsv

  labels.tsv       one label per line: name <tab> colour (six hex digits, no #) <tab> description
                   lines that are empty or start with # are skipped
  --apply          really call GitHub (default: print the commands only)
  -R, --repo       repository to change (default: the repository of the current folder)
  -h, --help       show this help

Needs the GitHub CLI (gh) when --apply is used. Token: write access to issues
(fine-grained token: Issues, read and write; Actions token: issues: write).
Exit status: 0 done, 2 wrong usage or missing file or tool.
USAGE
}

apply=0
repo=""
while [ $# -gt 0 ]; do
  case "$1" in
    -h|--help) usage; exit 0 ;;
    --apply) apply=1; shift ;;
    -R|--repo) [ $# -ge 2 ] || { usage >&2; exit 2; }; repo=$2; shift 2 ;;
    -*) echo "unknown option: $1" >&2; usage >&2; exit 2 ;;
    *) break ;;
  esac
done
[ $# -eq 1 ] || { usage >&2; exit 2; }
list=$1
[ -r "$list" ] || { echo "error: cannot read $list" >&2; exit 2; }
if [ "$apply" -eq 1 ]; then
  command -v gh >/dev/null 2>&1 || { echo "error: the GitHub CLI (gh) is not installed" >&2; exit 2; }
fi

tab=$(printf '\t')
count=0
while IFS="$tab" read -r name colour description || [ -n "$name" ]; do
  case "$name" in ''|'#'*) continue ;; esac
  if [ -z "$colour" ]; then echo "error: no colour for label '$name'" >&2; exit 2; fi
  count=$((count + 1))
  if [ "$apply" -eq 1 ]; then
    if [ -n "$repo" ]; then
      gh label create "$name" --color "$colour" --description "$description" --force --repo "$repo"
    else
      gh label create "$name" --color "$colour" --description "$description" --force
    fi
  else
    echo "would run: gh label create \"$name\" --color $colour --description \"$description\" --force${repo:+ --repo $repo}"
  fi
done < "$list"

if [ "$apply" -eq 1 ]; then echo "Synced $count labels."; else echo "Dry run: $count labels. Add --apply to make the changes."; fi
