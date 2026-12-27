#!/usr/bin/env bash
# Builds ~/git-practice/hotfix: a release branch and fixes made on main afterwards.
#   release-1.0  cut from main after the first two commits; it is what customers use
#   main         went on with 4 more commits: a new page, an opening-hours fix, a reworded contact line
#                and a contact-email fix that builds on the reworded line
# Used in Lesson 4.5.
. "$(dirname "$0")/lib.sh"

new_practice_repo hotfix

cat > site.md <<'SITE'
# Riverside Cafe
Opening hours: 9 to 71
Contact: info@example.com
SITE
git add site.md
git commit -q -m "Add site page"
commit_file site.md "Menu: soup and bread" "Add menu line"

git switch -q -c release-1.0
git switch -q main

echo "Sign up for our news" > newsletter.md
git add newsletter.md
git commit -q -m "Add newsletter page"

sed -i.bak 's/9 to 71/9 to 17/' site.md && rm site.md.bak
git commit -q -am "Fix opening hours"

sed -i.bak 's/^Contact: .*/Contact: hello@example.com (mail)/' site.md && rm site.md.bak
git commit -q -am "Reword contact line"

sed -i.bak 's/hello@example.com/hello@example.org/' site.md && rm site.md.bak
git commit -q -am "Fix contact email"

done_msg
