#!/usr/bin/env bash
# Builds ~/git-practice/<name> (default: lfs-lab): a repository with one design file and no Git LFS yet.
#   design/hero.psd   a small fake "design file" (about 1 KB of text pretending to be binary data)
# Used in Lesson 13.5. Git LFS must be installed on your computer for the Try it (the lesson shows how).
#   bash m13-lfs.sh               (builds ~/git-practice/lfs-lab)
. "$(dirname "$0")/lib.sh"

new_practice_repo "${1:-lfs-lab}"

printf '# Cafe design files\n' > README.md
git add README.md && git commit -q -m "Add readme"

mkdir design
i=0
: > design/hero.psd
while [ "$i" -lt 40 ]; do
  printf 'fake design data, line %02d, not a real image\n' "$i" >> design/hero.psd
  i=$((i + 1))
done

done_msg
