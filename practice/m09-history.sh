#!/usr/bin/env bash
# Builds ~/git-practice/<name> (default: history-lab): a branchy history with fixed dates and two authors.
#   main            15 commits in all, with two merge commits ("feature/tea" and "feature/prices"),
#                   a renamed file (menu.md became drinks.md), a word that was added and removed ("Espresso"),
#                   and a bad commit ("Set coffee price to zero") followed by one good commit
#   feature/tea     2 commits, merged into main
#   feature/prices  2 commits, merged into main
#   tags            v0.1 (the second commit) and prices-merged (the second merge commit)
# Two people committed: "Practice Person" and "Sam Example". Ends on main.
# Run it once per lesson with the name the lesson gives, for example:
#   bash m09-history.sh history-lab   (Lessons 9.1 and 9.3)
#   bash m09-history.sh detached-lab  (Lesson 9.2)
#   bash m09-history.sh revert-lab    (Lesson 9.4)
. "$(dirname "$0")/lib.sh"

new_practice_repo "${1:-history-lab}"

# at <date> <who> <message>: commit what is staged, on a fixed date, as Practice Person or Sam Example
at() {
  d="$1T10:00:00"
  if [ "$2" = sam ]; then n="Sam Example"; e="sam@example.com"; else n="Practice Person"; e="practice@example.com"; fi
  GIT_AUTHOR_DATE="$d" GIT_COMMITTER_DATE="$d" GIT_AUTHOR_NAME="$n" GIT_AUTHOR_EMAIL="$e" \
    GIT_COMMITTER_NAME="$n" GIT_COMMITTER_EMAIL="$e" git commit -q -m "$3"
}
merge_at() {
  d="$1T10:00:00"
  GIT_AUTHOR_DATE="$d" GIT_COMMITTER_DATE="$d" git merge -q --no-ff -m "$3" "$2"
}

printf '# Menu\n\n- Coffee\n' > menu.md
git add menu.md && at 2026-03-02 me "Add menu page"
printf 'Monday to Friday 9:00 to 17:00\n' > hours.md
git add hours.md && at 2026-03-03 me "Add opening hours"
git tag v0.1

git switch -q -c feature/tea
printf -- '- Tea\n' >> menu.md
git add menu.md && at 2026-03-05 me "Add tea to the menu"
printf -- '- Espresso (special)\n' >> menu.md
git add menu.md && at 2026-03-06 me "Add espresso special"

git switch -q main
printf 'Email: hello@example.com\n' > contact.md
git add contact.md && at 2026-03-04 sam "Add contact page"
merge_at 2026-03-08 feature/tea "Merge branch 'feature/tea'"

git mv menu.md drinks.md
at 2026-03-09 me "Rename menu to drinks"
printf '# Menu\n\n- Coffee\n- Tea\n' > drinks.md
git add drinks.md && at 2026-03-10 sam "Remove espresso special"
printf -- '- Cake\n' >> drinks.md
git add drinks.md && at 2026-03-11 me "Add cake to the drinks page"

git switch -q -c feature/prices
printf 'Coffee: 3.50\n' > prices.md
git add prices.md && at 2026-03-12 me "Add price list"
printf 'Tea: 3.00\n' >> prices.md
git add prices.md && at 2026-03-13 me "Add tea price"

git switch -q main
printf 'Parking: lot B\n' > parking.md
git add parking.md && at 2026-03-12 sam "Add parking note"
merge_at 2026-03-16 feature/prices "Merge branch 'feature/prices'"
git tag prices-merged

printf 'Coffee: 0.00\nTea: 3.00\n' > prices.md
git add prices.md && at 2026-03-17 me "Set coffee price to zero"
printf 'Lunch at 12:00\n' > lunch.md
git add lunch.md && at 2026-03-18 sam "Add lunch note"

done_msg
