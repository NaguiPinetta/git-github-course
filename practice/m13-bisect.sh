#!/usr/bin/env bash
# Builds ~/git-practice/<name> (default: bisect-lab): 30 commits on main, one of which breaks ./test.sh.
#   - commit 1 adds prices.txt and test.sh (the test: the prices in prices.txt must add up to 9)
#   - the commit tagged v1.0 (commit 8) is known to be good
#   - commit 21 moves prices.txt out of the way and commit 22 puts it back, so ./test.sh cannot run on commit 21
#     (it exits with 125, "skip this commit")
#   - one commit (23) after v1.0 breaks a price; every later commit keeps it broken, so HEAD fails
# Which commit it is is for you to find (Lesson 13.2).
#   bash m13-bisect.sh            (builds ~/git-practice/bisect-lab)
. "$(dirname "$0")/lib.sh"

new_practice_repo "${1:-bisect-lab}"

printf 'coffee=3\ntea=2\ncake=4\n' > prices.txt
cat > test.sh <<'TEST'
#!/bin/sh
# Passes (exit 0) when the prices add up to 9. Exits 125 when prices.txt is missing,
# which tells git bisect "I cannot test this commit, skip it".
[ -f prices.txt ] || exit 125
total=$(awk -F= '{ sum += $2 } END { print sum }' prices.txt)
[ "$total" = "9" ] || { echo "FAIL: prices add up to $total, not 9"; exit 1; }
echo "ok: prices add up to 9"
TEST
chmod +x test.sh
git add prices.txt test.sh && git commit -q -m "Add prices and a test"

# commits 2 to 30: small changes in other files, in a fixed order
i=2
while [ "$i" -le 30 ]; do
  n=$(printf '%02d' "$i")
  case "$i" in
    21) git mv prices.txt prices.tmp; git commit -q -m "Move prices aside while reorganising" ;;
    22) git mv prices.tmp prices.txt; git commit -q -m "Put prices back" ;;
    23) sed -i.bak 's/^tea=2$/tea=-2/' prices.txt && rm prices.txt.bak
        git add prices.txt && git commit -q -m "Switch tea to the new supplier price" ;;
    *)  mkdir -p notes; commit_file "notes/note-$n.txt" "Note number $n" "Add note $n" ;;
  esac
  [ "$i" -eq 8 ] && git tag v1.0
  i=$((i + 1))
done

done_msg
