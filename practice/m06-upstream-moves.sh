#!/usr/bin/env bash
# Plays the maintainer: makes a commit in ~/git-practice/fork-lab/maintainer and pushes it to upstream.git,
# the ORIGINAL project. Your fork (fork.git) does not change. Run it as often as you like; it adds one
# menu line each time and never deletes anything. Used in Lessons 6.1 and 6.5.
. "$(dirname "$0")/lib.sh"

base="$PRACTICE_ROOT/fork-lab"
if [ ! -d "$base/maintainer/.git" ]; then
  echo "$base/maintainer not found. Build it first: bash $(dirname "$0")/m06-fork.sh" >&2
  exit 1
fi
cd "$base/maintainer"
git switch -q main
git -c pull.rebase=true pull -q
n=$(( $(wc -l < menu.md) + 1 ))
case $n in
  3) day="Wednesday: pasta" ;;
  4) day="Thursday: curry" ;;
  5) day="Friday: pizza" ;;
  *) day="Extra special $n" ;;
esac
commit_file menu.md "- $day" "Add ${day%%:*} menu"
git push -q origin main
echo "Maintainer pushed to upstream.git: Add ${day%%:*} menu"
