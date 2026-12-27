#!/usr/bin/env bash
# Builds ~/git-practice/<name> (default: tidy-lab): an untidy feature branch.
#   main                 2 commits: "Add menu page", "Add team notes"
#   feature/menu-update  6 commits on top of main: "Add tea to the menu", "stuff" (cake), "wip" (juice),
#                        "Add debug notes" (debug.txt, to be dropped), "Add opening hours", "Add parking info"
# Ends on feature/menu-update. Run it once per lesson with the name the lesson gives, for example:
#   bash m09-tidy.sh reset-lab    (Lesson 9.5)
#   bash m09-tidy.sh rebase-lab   (Lesson 9.6)
. "$(dirname "$0")/lib.sh"

new_practice_repo "${1:-tidy-lab}"

printf '# Menu\n\n- Coffee\n' > menu.md
git add menu.md && git commit -q -m "Add menu page"
commit_file notes.md "# Team notes" "Add team notes"

git switch -q -c feature/menu-update
commit_file menu.md "- Tea" "Add tea to the menu"
commit_file menu.md "- Cake" "stuff"
commit_file menu.md "- Juice" "wip"
commit_file debug.txt "TODO remove before release" "Add debug notes"
commit_file hours.md "Monday to Friday 9:00 to 17:00" "Add opening hours"
commit_file parking.md "Parking: lot B" "Add parking info"

done_msg
