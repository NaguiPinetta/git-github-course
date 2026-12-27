#!/usr/bin/env bash
# Builds ~/git-practice/messy: a feature branch with a messy history.
#   main                    1 commit: README.md
#   feature/12-menu-page    5 commits on top of main:
#                           "Add menu page", "Add opening hours" (hours.md has a typo, "Mondy"),
#                           then three untidy ones: "wip", "fix typo", "wip" (all in menu.md)
# Ends on the feature branch. Used in Lesson 7.6.
. "$(dirname "$0")/lib.sh"

new_practice_repo messy

commit_file README.md "# Cafe site" "Add README"

git switch -q -c feature/12-menu-page
printf '# Menu\n\n- Coffee 2.50\n' > menu.md
git add menu.md && git commit -q -m "Add menu page"
printf 'Mondy to Friday 8:00 to 18:00\n' > hours.md
git add hours.md && git commit -q -m "Add opening hours"
printf -- '- Tea 2.00\n- Cakee 3.50\n' >> menu.md
git add menu.md && git commit -q -m "wip"
sed -i.bak 's/Cakee/Cake/' menu.md && rm menu.md.bak
git add menu.md && git commit -q -m "fix typo"
printf -- '- Juice 2.80\n' >> menu.md
git add menu.md && git commit -q -m "wip"

done_msg
