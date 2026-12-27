#!/usr/bin/env bash
# Builds ~/git-practice/release-lab, a small project ready to be tagged and released:
#   origin.git   a bare repository (the pretend GitHub), with everything below pushed to main
#   app/         a clone of origin.git: six commits on main with Conventional Commits subjects
#                (the third one is "fix: correct the Sunday closing time"), no tags yet
# Ends in app/ on main. Used in Lessons 10.1 and 10.2.
. "$(dirname "$0")/lib.sh"

base="$PRACTICE_ROOT/release-lab"
if [ -e "$base" ]; then
  echo "$base already exists. Rename or move it first, or pick another name:" >&2
  echo "  PRACTICE_ROOT=~/git-practice/round2 bash $0" >&2
  exit 1
fi
mkdir -p "$base"
cd "$base"

git init -q --bare -b main origin.git
git -C origin.git config core.hooksPath hooks

git clone -q origin.git app 2>/dev/null
cd app
git config user.name "Practice Person"
git config user.email "practice@example.com"
git config core.hooksPath .git/hooks
git switch -q -c main 2>/dev/null || true

commit_file menu.md "- Coffee 2.50" "feat: add the menu page"
commit_file hours.md "- Mon to Fri 8:00 to 17:00" "feat: add opening hours"
commit_file hours.md "- Sun closed at 14:00" "fix: correct the Sunday closing time"
commit_file README.md "# Cafe site" "docs: add a README"
commit_file menu.md "- Tea 2.00" "feat: add tea to the menu"
commit_file hours.md "- Bank holidays closed" "fix: list bank holidays"
git push -q -u origin main

cd "$base"
echo "Ready: $base"
echo "  origin.git  the pretend GitHub (bare repository)"
echo "  app/        your clone, six commits on main, no tags yet"
echo "Next:  cd $base/app"
