#!/usr/bin/env bash
# Builds ~/git-practice/security-lab: a tiny Node project, one workflow, and a throwaway SSH signing key,
# so you can write SECURITY.md and dependabot.yml and sign commits and tags without touching GitHub.
#   - the key lives in .git/lab-keys/ (inside .git, so it is never committed) and is only for this lab
#   - repo-local config is set: gpg.format ssh, user.signingkey, gpg.ssh.allowedSignersFile
#   - commit.gpgsign is NOT set: Lesson 14.1 turns it on in a step
# Your own git config (global or other repositories) is never touched. Used in Lesson 14.1.
. "$(dirname "$0")/lib.sh"

command -v ssh-keygen >/dev/null 2>&1 || { echo "ssh-keygen was not found. It comes with OpenSSH (see the setup checklist)." >&2; exit 1; }

new_practice_repo security-lab

mkdir -p src .github/workflows
cat > package.json <<'JSON'
{
  "name": "security-lab",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "description": "A tiny project for the Module 14 security exercises.",
  "scripts": {
    "test": "node --test"
  }
}
JSON
cat > src/index.js <<'JS'
export function add(a, b) {
  return a + b;
}
JS
cat > .github/workflows/ci.yml <<'YML'
name: CI
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v5
      - run: npm test
YML
printf 'node_modules/\n' > .gitignore
cat > README.md <<'EOF2'
# security-lab

A tiny project for the security lesson. You add SECURITY.md and .github/dependabot.yml, then sign a commit.
EOF2
git add -A
git commit -q -m "Start security-lab"

# a throwaway key, kept inside .git so it can never be committed
keys="$PWD/.git/lab-keys"
mkdir -p "$keys"
ssh-keygen -q -t ed25519 -N "" -C "practice@example.com" -f "$keys/lab_key"
printf 'practice@example.com namespaces="git" %s\n' "$(cut -d' ' -f1,2 "$keys/lab_key.pub")" > "$keys/allowed_signers"
git config gpg.format ssh
git config user.signingkey "$keys/lab_key.pub"
git config gpg.ssh.allowedSignersFile "$keys/allowed_signers"

done_msg
