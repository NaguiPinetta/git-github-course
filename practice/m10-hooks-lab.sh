#!/usr/bin/env bash
# Builds ~/git-practice/hooks-lab, a small project to put hooks on:
#   origin.git   a bare repository (the pretend GitHub / the server), with main pushed
#   work/        a clone of origin.git: two commits on main (README.md and notes.md), no hooks of its own yet
# Both repositories are set to read hooks from their own hooks folder, so a global hooks setting on your
# computer does not get in the way. Ends in work/ on main. Used in Lessons 10.3 to 10.5.
. "$(dirname "$0")/lib.sh"

base="$PRACTICE_ROOT/hooks-lab"
if [ -e "$base" ]; then
  echo "$base already exists. Rename or move it first, or pick another name:" >&2
  echo "  PRACTICE_ROOT=~/git-practice/round2 bash $0" >&2
  exit 1
fi
mkdir -p "$base"
cd "$base"

git init -q --bare -b main origin.git
git -C origin.git config core.hooksPath hooks

git clone -q origin.git work 2>/dev/null
cd work
git config user.name "Practice Person"
git config user.email "practice@example.com"
git config core.hooksPath .git/hooks
git switch -q -c main 2>/dev/null || true

commit_file README.md "# Team notes" "docs: add a README"
commit_file notes.md "- Stand-up at 9:30" "docs: add the stand-up time"
git push -q -u origin main

cd "$base"
echo "Ready: $base"
echo "  origin.git  the server (bare repository)"
echo "  work/       your clone, two commits on main"
echo "Next:  cd $base/work"
