# REPORT-08 · Wave 5: modules 12, 13, 14 and the capstone

## Done
- M12 GitHub CLI, API and apps (6 lessons), M13 Advanced Git (5), M14 More GitHub features (6): lessons,
  keys, READMEs with milestones, kit tools (`automation-scripts` with `files/scripts/gh/`;
  `recovery-runbook` with `files/.gitattributes`; `security-baseline` with `files/SECURITY.md`, an extended
  `files/.github/dependabot.yml` and `files/.github/workflows/pages.yml`), practice scripts (`m12-gh-lab.sh`,
  `m13-*.sh`, `m14-security-lab.sh`, `m14-site-lab.sh`), checks in `modules/m12.js`–`m14.js`. The 12.3 and 12.6
  checks run the learner's script and webhook verifier offline (a stand-in `gh` on PATH blocks network use);
  14.1 verifies an SSH-signed commit and tag with a throwaway key.
- Capstone `course/capstone/README.md`: finish the playbook, land the kit in a work repository through one
  reviewed pull request, change the settings that are not files, self-check and "Done when".
- Coordinator: practice table and playbook questions for sections 12–14; link check over all course pages.
- The course is complete: 15 modules, 90 lessons, 15 kit tools, the capstone.

## Evidence
- `npm test` 524/524; `npm run build` ok; publish guard tree ok. Every relative `.md` link in `course/`
  resolves (two flagged links are examples inside learner commands).
- Coordinator re-tested one writer claim (reflog of a remote-tracking branch after a force-push); the runbook's
  advice stands.

## Not verified
- Anything on github.com or needing the network: `gh` against GitHub, the API, Apps, webhooks deliveries,
  security features, Copilot, Codespaces, Packages, Pages deploys. Git LFS is not installed here, so 13.5's
  LFS outputs are written from knowledge (its checks do not need LFS). Docker not run.
- 12.3's file-mode check needs `jq` (the lesson says how to install it).

## Follow-ups
- A `ghCommand` browser validator, so gh lessons can check typed `gh` commands (12.2 uses the Git form now).
- Lessons in M10, M13 run over the word target.
