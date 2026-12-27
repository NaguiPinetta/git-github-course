#!/usr/bin/env bash
# Builds ~/git-practice/<name> (default: worktree-lab): a feature branch that is mid-way, plus a bug on main.
#   main            3 commits; login.md has a bug: "Redirect after login: /home" should be "/dashboard"
#   feature/search  1 commit on top of main, checked out, and search.md has an UNCOMMITTED edit
# Used in Lesson 13.3. The hotfix worktree you add there goes next to this folder (../hotfix).
#   bash m13-worktree.sh          (builds ~/git-practice/worktree-lab)
. "$(dirname "$0")/lib.sh"

new_practice_repo "${1:-worktree-lab}"

commit_file README.md "# Cafe site" "Add readme"
commit_file login.md "Login page" "Add login page"
commit_file login.md "Redirect after login: /home" "Add redirect after login"

git switch -q -c feature/search
commit_file search.md "Search box: first version" "Add search box"
printf 'Search by name (draft, not finished)\n' >> search.md

done_msg
