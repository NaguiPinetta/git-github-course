# TASK-01 · Scaffold the course, copy the app engine, write the exemplar lesson

**Mode:** Claude implements directly.

## Why
The owner approved the proposal on 2026-12-14 ("Yes, build it"):
{proposal}. This is the second course of the owner's own university
("We are crafting a university, tired of online courses. We'll create ours."). The method, the app and the
hosting follow `{workspace}/system-design-course`; the "use it at work" milestones follow the AI Engineering
course's SPEC-022. More courses will follow, so this one is built to be copied.

## Scope
- Repo `{workspace}/git-github-course` (local git, branch `main`). Lock-matrix row 27 written first
  (GitHub repo and Pages, public, NaguiPinetta). Nothing is created on GitHub or pushed until the owner says so.
- `tools/curriculum.py`: the outline in one place; writes `course/SUMMARY.md` and `docs/outline.md`.
  15 modules, 90 lessons, a capstone, 15 kit tools plus the team playbook.
- `docs/curriculum.md` (decisions and defaults), `docs/style-guide.md` (lesson template, voice, fact rules,
  practice-repo rules), `AGENTS.md`, `README.md`, `course/README.md`.
- Engine: copy of system-design-course `app/` with every course-specific string moved to
  `app/course.config.js` (title, tagline, note heading, kit name, lesson count, card help text, run path,
  storage prefix). Pixel title gets a full A–Z font so any course title renders. The system-design-only
  backoff simulator and its exercises are not copied. Sync works when there are no labs, diagrams or videos yet.
  The Pages workflow is copied with this repo's media URL. Nothing in system-design-course changes.
- Practice repo rules and a helper: `practice/README.md`, `practice/lib.sh` (make a fresh practice folder,
  refuse to touch an existing one, never delete).
- Kit skeleton: `course/kit/README.md` and `course/kit/team-playbook.md` (one section per module).
- Exemplar lesson 1.2 (working directory, staging area and commits) with its keys file, written and checked
  by hand, every command run in a scratch repo. Module helper agents copy its shape.

## Not in scope
Other lessons (TASK-02 onwards, waves of three modules), diagrams as images, interactive labs, videos,
creating the GitHub repo, pushing.

## Done when
- `python3 tools/curriculum.py` prints 15 modules, 90 lessons.
- `cd app && npm test` passes for the pages that exist; `npm run build` succeeds with no warnings.
- Lesson 1.2 opens in the app as key cards with a working lesson text panel.
