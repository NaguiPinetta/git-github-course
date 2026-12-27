#!/usr/bin/env bash
# Builds ~/git-practice/patch-lab, three small repositories side by side:
#   library/    a tiny shared library, two commits on main (it plays the part of a project you depend on)
#   app/        the project, two commits on main, no submodule yet
#   app-copy/   a clone of app/ (a colleague's copy, to receive patches)
# Ends in the patch-lab folder. Used in Lesson 10.6.
. "$(dirname "$0")/lib.sh"

base="$PRACTICE_ROOT/patch-lab"
if [ -e "$base" ]; then
  echo "$base already exists. Rename or move it first, or pick another name:" >&2
  echo "  PRACTICE_ROOT=~/git-practice/round2 bash $0" >&2
  exit 1
fi
mkdir -p "$base"
cd "$base"

git init -q -b main library
cd library
git config user.name "Practice Person"
git config user.email "practice@example.com"
git config core.hooksPath .git/hooks
commit_file README.md "# Greeting library" "docs: add a README"
commit_file greet.txt "Hello" "feat: add the greeting"
cd ..

git init -q -b main app
cd app
git config user.name "Practice Person"
git config user.email "practice@example.com"
git config core.hooksPath .git/hooks
commit_file menu.md "- Coffee 2.50" "feat: add the menu page"
commit_file menu.md "- Tea 2.00" "feat: add tea to the menu"
cd ..

git clone -q app app-copy 2>/dev/null
git -C app-copy config user.name "Colleague Person"
git -C app-copy config user.email "colleague@example.com"
git -C app-copy config core.hooksPath .git/hooks

echo "Ready: $base"
echo "  library/   the shared library (two commits)"
echo "  app/       your project (two commits)"
echo "  app-copy/  a colleague's clone of app/"
echo "Next:  cd $base/app"
