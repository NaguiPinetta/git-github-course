#!/usr/bin/env bash
# Builds ~/git-practice/diffs: a repository with three commits on main and a second branch called
# new-menu that is two commits ahead of main. For Lesson 1.6 (Viewing diffs). You end up on main.
. "$(dirname "$0")/lib.sh"

new_practice_repo diffs

printf '%s\n' "# Cafe menu" "- Soup 4.50" "- Salad 5.00" "- Sandwich 6.00" "- Coffee 2.00" > menu.md
git add menu.md
git commit -q -m "Add the cafe menu"

commit_file menu.md "- Tea 1.80" "Add tea to the menu"
commit_file README.md "A small menu we use to practise Git." "Add a README"

# a second line of work, started from here (branches are explained in Module 2)
git switch -q -c new-menu
sed -i.bak 's/^- Soup 4.50/- Soup 4.80/' menu.md && rm menu.md.bak
git add menu.md
git commit -q -m "Raise the price of soup"
printf '%s\n' "# Drinks" "- Coffee 2.00" "- Tea 1.80" "- Juice 2.50" > drinks.md
git add drinks.md
git commit -q -m "Add a drinks page"

git switch -q main

done_msg
