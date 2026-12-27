#!/usr/bin/env bash
# Builds ~/git-practice/<name> (default: diverged): main and a feature branch that went their own ways.
#   main     3 commits: notes.md, stand-up time, then "Add lunch time" (made after parking branched off)
#   parking  branched from the 2nd commit, has 2 commits of its own (parking.md); no conflict with main
# Run it once per lesson with a different name, for example:
#   bash m04-diverged.sh merge-ff       (Lesson 4.1)
#   bash m04-diverged.sh rebase-practice  (Lesson 4.2)
#   bash m04-diverged.sh squash-practice  (Lesson 4.3)
# Used in Lessons 4.1, 4.2 and 4.3.
. "$(dirname "$0")/lib.sh"

new_practice_repo "${1:-diverged}"

commit_file notes.md "# Team notes" "Add team notes"
commit_file notes.md "- Stand-up at 9:30" "Add stand-up time"

git switch -q -c parking
commit_file parking.md "Parking: lot B, 8:00 to 18:00" "Add parking info"
commit_file parking.md "Bring a coin for the barrier" "Add parking tip"

git switch -q main
commit_file notes.md "- Lunch at 12:00" "Add lunch time"

done_msg
