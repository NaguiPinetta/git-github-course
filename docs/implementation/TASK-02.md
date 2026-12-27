# TASK-02 · Wave 1: modules 0, 1 and 2

**Mode:** Claude implements directly. One helper agent per module (implementer model), working from
`docs/style-guide.md` and the exemplar lesson 1.2; the coordinating session reviews, fixes and commits.

## Scope
For each of M0 Orientation and setup, M1 Repository basics, M2 Branches (lesson list in `docs/outline.md`):
- every lesson page (M1 keeps the exemplar 1.2 as it is);
- a keys file per lesson under `app/keys/`;
- the module README with its milestone;
- the module's kit tool page in `course/kit/` and, where it is a real file, the file in `course/kit/files/`;
- practice scripts in `practice/` where a lesson needs a ready-made state.
Every command shown is run for real in a scratch folder first.

## Not in scope
Shared files (`course/kit/team-playbook.md`, `course/kit/README.md`, `practice/README.md`, `SUMMARY.md`) are
updated by the coordinator from the agents' reports. Diagrams, labs, videos.

## Done when
- `cd app && npm test && npm run build` pass with all 15 M0–M2 lessons present and keyed.
- The coordinator has read at least one full lesson per module and spot-checked commands.
