#!/usr/bin/env bash
# Builds ~/git-practice/remotes, a pretend GitHub that lives on your own computer:
#   shared.git   a bare repository (the "remote"), with three commits on main
#   teammate/    a clone of shared.git that plays a colleague
# You make your own clone, me/, in Lesson 3.1. Used in Lessons 3.1 to 3.5.
# On a real team the remote is on GitHub (Module 5); every command in Module 3 works the same way there.
. "$(dirname "$0")/lib.sh"

base="$PRACTICE_ROOT/remotes"
if [ -e "$base" ]; then
  echo "$base already exists. Rename or move it first, or pick another name:" >&2
  echo "  PRACTICE_ROOT=~/git-practice/round2 bash $0" >&2
  exit 1
fi
mkdir -p "$base"
cd "$base"

# the shared remote: a bare repository has no working files, only the history
git init -q --bare -b main shared.git
git -C shared.git config core.hooksPath hooks

# the teammate's clone, with a practice identity local to this clone
git clone -q shared.git teammate 2>/dev/null
cd teammate
git config user.name "Teammate Person"
git config user.email "teammate@example.com"
git config core.hooksPath .git/hooks
git switch -q -c main 2>/dev/null || true

commit_file notes.md "# Team notes" "Add team notes"
commit_file notes.md "- Stand-up at 9:30" "Add stand-up time"
commit_file notes.md "- Lunch at 12:00" "Add lunch time"
git push -q -u origin main

cd "$base"
echo "Ready: $base"
echo "  shared.git  the pretend GitHub (bare repository)"
echo "  teammate/   your colleague's clone"
echo "Next:  cd $base"
