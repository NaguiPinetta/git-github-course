#!/usr/bin/env bash
# Builds ~/git-practice/fork-lab, a pretend open-source project and your fork of it, all on your computer:
#   upstream.git   a bare repository: the ORIGINAL project on GitHub (three commits on main)
#   fork.git       a bare copy of it: YOUR FORK on GitHub (what "fork" makes)
#   maintainer/    a clone of upstream.git that plays the project's maintainer
#   my-clone/      your clone of the fork; its only remote is origin (the fork)
# In Lesson 6.1 you add the missing remote, upstream. Used in Lessons 6.1 and 6.5.
# On GitHub the same commands work with real addresses; "fork" is a button instead of git clone --bare.
. "$(dirname "$0")/lib.sh"

base="$PRACTICE_ROOT/fork-lab"
if [ -e "$base" ]; then
  echo "$base already exists. Rename or move it first, or pick another name:" >&2
  echo "  PRACTICE_ROOT=~/git-practice/round2 bash $0" >&2
  exit 1
fi
mkdir -p "$base"
cd "$base"

# the original project: a bare repository has no working files, only the history
git init -q --bare -b main upstream.git
git -C upstream.git config core.hooksPath hooks

# the maintainer's clone makes the first three commits
git clone -q upstream.git maintainer 2>/dev/null
cd maintainer
git config user.name "Maintainer Person"
git config user.email "maintainer@example.com"
git config core.hooksPath .git/hooks
git switch -q -c main 2>/dev/null || true
commit_file README.md "# Menu site" "Add README"
commit_file menu.md "- Monday: soup" "Add Monday menu"
commit_file menu.md "- Tuesday: salad" "Add Tuesday menu"
git push -q -u origin main
cd "$base"

# your fork: a full copy that you own (on GitHub this is the Fork button)
git clone -q --bare upstream.git fork.git
git -C fork.git config core.hooksPath hooks

# your clone of the fork, with a practice identity local to this clone
git clone -q "$base/fork.git" my-clone 2>/dev/null
cd my-clone
git config user.name "Practice Person"
git config user.email "practice@example.com"
git config core.hooksPath .git/hooks

cd "$base"
echo "Ready: $base"
echo "  upstream.git  the original project (bare repository)"
echo "  fork.git      your fork on the pretend GitHub (bare repository)"
echo "  maintainer/   the maintainer's clone"
echo "  my-clone/     your clone of the fork"
echo "Next:  cd $base/my-clone"
