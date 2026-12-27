#!/usr/bin/env bash
# Builds ~/git-practice/ci-lab: a tiny Node project with no dependencies and one test, so a workflow has
# something real to run (npm ci, npm test). You write the workflows in .github/workflows/ yourself.
# Used in Lessons 11.1 to 11.7.
. "$(dirname "$0")/lib.sh"

new_practice_repo ci-lab

mkdir -p src test
cat > package.json <<'JSON'
{
  "name": "ci-lab",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "description": "A tiny project for the Module 11 exercises.",
  "scripts": {
    "test": "node --test"
  }
}
JSON
cat > package-lock.json <<'JSON'
{
  "name": "ci-lab",
  "version": "1.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "ci-lab",
      "version": "1.0.0"
    }
  }
}
JSON
cat > src/greeting.js <<'JS'
export function greet(name) {
  return `Hello, ${name}!`;
}
JS
cat > test/greeting.test.js <<'JS'
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { greet } from '../src/greeting.js';

test('greet says hello', () => {
  assert.equal(greet('Sam'), 'Hello, Sam!');
});
JS
printf 'node_modules/\n' > .gitignore
cat > README.md <<'EOF2'
# ci-lab

A tiny project for the GitHub Actions lessons. Run the test with `npm test`.

<!-- Lesson 11.7 adds the status badge here. -->
EOF2
git add -A
git commit -q -m "Start ci-lab"

done_msg
