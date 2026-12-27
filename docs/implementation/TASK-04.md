# TASK-04 · Wave 2: modules 3, 4 and 5, and checks for modules 0 to 2

**Mode:** Claude implements directly; one helper agent per module on the implementer model, plus one for the
M0–M2 checks (finishing TASK-03). The coordinator reviews, fixes and commits.

## Scope
- M3 Remotes, M4 Merge strategies and conflicts, M5 GitHub essentials: lessons, keys, module README with
  milestone, kit tool (`daily-sync-routine`, `merge-strategy`, `new-repository-checklist` with a README
  template in `kit/files/`), practice scripts, and hands-on checks (style guide, "Hands-on checks").
  Remotes are practised offline against a local bare repository standing in for GitHub.
- M0–M2: local and browser checks for every lesson that has a hands-on step, the "Check your work" line in each
  Try it, and Node 18+ added to Lesson 0.3 and the setup checklist (the checker needs it).

## Done when
`npm test` passes with every new lesson keyed and every check's good fixture passing and bad fixture failing;
the coordinator has read one lesson per module and run the checker on one exercise by hand.
