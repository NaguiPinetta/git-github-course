#!/usr/bin/env bash
# Plays your colleague: makes a commit in ~/git-practice/remotes/teammate and pushes it to shared.git.
#   bash m03-teammate-push.sh                 one new commit on main (a line added to tips.md)
#   bash m03-teammate-push.sh --branch spike  a new branch "spike" with one commit, pushed
# It changes only the remotes practice folder and never deletes anything. Used in Lessons 3.3 to 3.5.
. "$(dirname "$0")/lib.sh"

base="$PRACTICE_ROOT/remotes"
if [ ! -d "$base/teammate/.git" ]; then
  echo "$base/teammate not found. Build it first: bash $(dirname "$0")/m03-remotes.sh" >&2
  exit 1
fi
cd "$base/teammate"

if [ "${1:-}" = "--branch" ]; then
  name="${2:-}"
  if [ -z "$name" ]; then echo "Usage: bash $0 --branch <name>" >&2; exit 1; fi
  if git show-ref --verify -q "refs/heads/$name" || git ls-remote --exit-code --heads origin "$name" >/dev/null 2>&1; then
    echo "The branch $name already exists. Pick another name." >&2
    exit 1
  fi
  git switch -q main
  git -c pull.rebase=true pull -q
  git switch -q -c "$name"
  commit_file "$name.md" "Spike: $name" "Start $name"
  git push -q -u origin "$name"
  git switch -q main
  echo "Teammate pushed a new branch: $name"
else
  git switch -q main
  git -c pull.rebase=true pull -q
  n=1
  [ -f tips.md ] && n=$(( $(wc -l < tips.md) + 1 ))
  commit_file tips.md "- Tip $n from your teammate" "Add tip $n"
  git push -q origin main
  echo "Teammate pushed to main: Add tip $n"
fi
