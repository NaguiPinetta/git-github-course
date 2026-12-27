#!/usr/bin/env bash
# Builds ~/git-practice/<name> (default: attributes-lab): one commit with files that need different handling.
#   deploy.sh              a script saved with Windows line endings (CRLF)
#   notes.txt              ordinary text
#   package-lock.json      a long generated file (fake)
#   dist/app.min.js        built output (fake)
#   logo.png               a tiny fake image (contains NUL bytes, so Git treats it as binary)
#   docs/internal.md       a page that should not go into a release archive
# Sets core.autocrlf to false inside this repository only, so the lab behaves the same on every computer.
# Used in Lesson 13.4.
#   bash m13-attributes.sh        (builds ~/git-practice/attributes-lab)
. "$(dirname "$0")/lib.sh"

new_practice_repo "${1:-attributes-lab}"
git config core.autocrlf false

printf '#!/bin/sh\r\necho "Deploying"\r\n' > deploy.sh
printf 'Team notes\n' > notes.txt
printf '{\n  "name": "cafe",\n  "lockfileVersion": 3\n}\n' > package-lock.json
mkdir dist docs
printf 'console.log("cafe");\n' > dist/app.min.js
printf 'PNG\0\0fake image\0' > logo.png
printf '# Internal page\n' > docs/internal.md
git add .
git commit -q -m "Add the first files"

done_msg
