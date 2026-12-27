#!/usr/bin/env bash
# Builds ~/git-practice/branches: a main line with a merge commit, plus two branches.
#   add-retro  already merged into main
#   new-menu   has one commit that main does not have (not merged)
# Used in Lessons 2.3 and 2.4.
. "$(dirname "$0")/lib.sh"

new_practice_repo branches

commit_file notes.md "# Team notes" "Add team notes"
commit_file notes.md "- Stand-up at 9:30" "Add stand-up time"

git switch -q -c add-retro
commit_file retro.md "Retro on Friday at 16:00" "Add retro"

git switch -q main
commit_file notes.md "- Lunch at 12:00" "Add lunch time"
git merge -q --no-edit add-retro

git switch -q -c new-menu
commit_file menu.md "Soup of the day" "Draft new menu"

git switch -q main
done_msg
