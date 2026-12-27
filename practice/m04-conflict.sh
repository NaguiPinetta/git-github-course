#!/usr/bin/env bash
# Builds ~/git-practice/conflict: branches that edit the same lines, so merging and rebasing both stop.
#   main        has changed the stand-up time, the lunch time and the soup
#   new-times   changed the stand-up time and the soup differently (merging it into main conflicts in two files)
#   late-lunch  changed the lunch time differently (rebasing it onto main conflicts once it is replayed)
# Used in Lesson 4.4.
. "$(dirname "$0")/lib.sh"

new_practice_repo conflict

cat > notes.md <<'NOTES'
# Team notes

- Stand-up at 9:30
- Coffee machine is on floor 2

- Lunch at 12:00
- Retro on Friday
NOTES
echo "Soup of the day: tomato" > menu.md
git add notes.md menu.md
git commit -q -m "Add team notes and menu"

git switch -q -c new-times
sed -i.bak 's/Stand-up at 9:30/Stand-up at 9:00/' notes.md && rm notes.md.bak
echo "Soup of the day: pumpkin" > menu.md
git commit -q -am "Start stand-up earlier and change the soup"

git switch -q main
git switch -q -c late-lunch
sed -i.bak 's/Lunch at 12:00/Lunch at 13:00/' notes.md && rm notes.md.bak
git commit -q -am "Move lunch to 13:00"
commit_file notes.md "- Fruit basket on Mondays" "Add fruit basket"

git switch -q main
sed -i.bak 's/Stand-up at 9:30/Stand-up at 10:00/' notes.md && rm notes.md.bak
echo "Soup of the day: leek" > menu.md
git commit -q -am "Start stand-up later and change the soup"
sed -i.bak 's/Lunch at 12:00/Lunch at 12:30/' notes.md && rm notes.md.bak
git commit -q -am "Move lunch to 12:30"

done_msg
