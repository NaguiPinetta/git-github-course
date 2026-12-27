#!/usr/bin/env bash
# Builds ~/git-practice/history: a small repository with five commits, for Lesson 1.5 (Viewing history).
. "$(dirname "$0")/lib.sh"

new_practice_repo history

commit_file notes.md "# Team notes" "Add team notes"
commit_file notes.md "- Stand-up at 9:30" "Add stand-up time"

printf '%s\n' "# Release checklist" "- Run the tests" "- Update the changelog" > checklist.md
git add checklist.md
git commit -q -m "Add release checklist"

printf '%s\n' "# Team notes" "- Stand-up at 9:45" > notes.md
git add notes.md
git commit -q -m "Move stand-up to 9:45" -m "The 9:30 slot clashed with the planning call, so the team agreed on a quarter of an hour later."

commit_file checklist.md "- Tag the release" "Add tagging step to the checklist"

done_msg
