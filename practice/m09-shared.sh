#!/usr/bin/env bash
# Builds ~/git-practice/force-lab, a pretend GitHub on your own computer, with three people on one branch:
#   shared.git   a bare repository (the "remote"): main with 1 commit, and feature/menu with 3 more
#                ("Add tea to the menu", "wip", "Add cake to the menu"), already pushed
#   me/          your clone, on feature/menu
#   teammate/    a colleague's clone, on feature/menu, with one commit of their own that is not pushed yet
#                ("Add juice to the menu")
#   reviewer/    a second colleague's clone, on feature/menu, with nothing of their own
# Used in Lesson 9.7. On a real team the remote is on GitHub; the commands are the same.
. "$(dirname "$0")/lib.sh"

base="$PRACTICE_ROOT/force-lab"
if [ -e "$base" ]; then
  echo "$base already exists. Rename or move it first, or pick another name:" >&2
  echo "  PRACTICE_ROOT=~/git-practice/round2 bash $0" >&2
  exit 1
fi
mkdir -p "$base"
cd "$base"

git init -q --bare -b main shared.git
git -C shared.git config core.hooksPath hooks

# me: makes the history and pushes it
git clone -q shared.git me 2>/dev/null
cd me
git config user.name "Practice Person"
git config user.email "practice@example.com"
git config core.hooksPath .git/hooks
git switch -q -c main 2>/dev/null || true
printf '# Menu\n\n- Coffee\n' > menu.md
git add menu.md && git commit -q -m "Add menu page"
git push -q -u origin main
git switch -q -c feature/menu
commit_file menu.md "- Tea" "Add tea to the menu"
commit_file notes.md "TODO: check the supplier" "wip"
commit_file menu.md "- Cake" "Add cake to the menu"
git push -q -u origin feature/menu
cd ..

# the two colleagues clone it
for who in teammate reviewer; do
  git clone -q shared.git "$who" 2>/dev/null
  git -C "$who" config user.name "Colleague Person"
  git -C "$who" config user.email "$who@example.com"
  git -C "$who" config core.hooksPath .git/hooks
  git -C "$who" switch -q feature/menu
done
cd teammate
commit_file juice.md "Juice: apple, orange" "Add juice to the menu"

cd "$base"
echo "Ready: $base"
echo "  shared.git  the pretend GitHub (bare repository)"
echo "  me/         your clone, on feature/menu"
echo "  teammate/   a colleague with one local commit"
echo "  reviewer/   a colleague with nothing local"
echo "Next:  cd $base/me"
