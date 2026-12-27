#!/usr/bin/env bash
# Builds ~/git-practice/team-lab: a small web project with folders for code, docs, scripts and a workflow,
# so that access maps, CODEOWNERS patterns and project plans have real paths to point at.
# Used in Lessons 8.1 to 8.7.
. "$(dirname "$0")/lib.sh"

new_practice_repo team-lab

mkdir -p src docs/api scripts .github/workflows
printf '# team-lab\n\nA small project for the Module 8 exercises.\n' > README.md
printf 'console.log("hello");\n' > src/app.js
printf 'body { margin: 0; }\n' > src/styles.css
printf '# Guide\n\nHow we work.\n' > docs/guide.md
printf '# API overview\n\nEndpoints, one day.\n' > docs/api/overview.md
printf '#!/usr/bin/env bash\necho "deploy"\n' > scripts/deploy.sh
printf 'name: ci\non: [pull_request]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo "build"\n' > .github/workflows/ci.yml
git add -A
git commit -q -m "Start team-lab"

done_msg
