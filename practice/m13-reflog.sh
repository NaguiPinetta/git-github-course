#!/usr/bin/env bash
# Builds ~/git-practice/<name> (default: reflog-lab): a small cafe repository with work worth rescuing.
#   main              3 commits: "Add menu page", "Add team notes", "Add opening hours"
#   feature/dessert   3 commits on top of main: "Add cake", "Add ice cream", "Add dessert prices"
# Ends on feature/dessert. Used in Lesson 13.1:
#   bash m13-reflog.sh            (builds ~/git-practice/reflog-lab)
. "$(dirname "$0")/lib.sh"

new_practice_repo "${1:-reflog-lab}"

printf '# Menu\n\n- Coffee\n- Tea\n' > menu.md
git add menu.md && git commit -q -m "Add menu page"
commit_file notes.md "# Team notes" "Add team notes"
commit_file hours.md "Monday to Friday 9:00 to 17:00" "Add opening hours"

git switch -q -c feature/dessert
commit_file dessert.md "- Cake" "Add cake"
commit_file dessert.md "- Ice cream" "Add ice cream"
commit_file dessert.md "Prices: cake 4.00, ice cream 3.00" "Add dessert prices"

done_msg
