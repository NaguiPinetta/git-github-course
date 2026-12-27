# Helpers for practice scripts. Source it:  . "$(dirname "$0")/lib.sh"
# Scripts build a fresh repository under ~/git-practice/<name>. They never delete anything.

set -eu

PRACTICE_ROOT="${PRACTICE_ROOT:-$HOME/git-practice}"

# new_practice_repo <name>: make ~/git-practice/<name>, git init it, cd into it.
# Refuses if the folder already exists, so earlier work is never overwritten.
new_practice_repo() {
  dir="$PRACTICE_ROOT/$1"
  if [ -e "$dir" ]; then
    echo "$dir already exists. Rename or move it first, or pick another name:" >&2
    echo "  PRACTICE_ROOT=~/git-practice/round2 bash $0" >&2
    exit 1
  fi
  mkdir -p "$dir"
  cd "$dir"
  git init -q -b main
  # a fixed practice identity, local to this repo only, so the script works before Lesson 0.3
  git config user.name "Practice Person"
  git config user.email "practice@example.com"
  # skip any global hooks the learner may have, so the setup commits are quiet
  git config core.hooksPath .git/hooks
}

# commit_file <file> <line> <message>: append a line to a file and commit it.
commit_file() {
  printf '%s\n' "$2" >> "$1"
  git add "$1"
  git commit -q -m "$3"
}

done_msg() {
  echo "Ready: $PWD"
  echo "Next:  cd $PWD"
}
