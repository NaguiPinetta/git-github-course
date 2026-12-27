# REPORT-01 · Scaffold, engine copy, exemplar lesson

## Done
- Lock-matrix row 27 added to `{ops-notes}/docs/lock-matrix.md` (GitHub repo and Pages, public,
  NaguiPinetta; nothing created on GitHub, nothing pushed until the owner says so). Note: the {ops-notes} repo has no
  commits yet, so the row is an uncommitted edit there, like the rest of that file.
- Local repo `{workspace}/git-github-course` on `main`.
- `tools/curriculum.py` holds the outline and writes `course/SUMMARY.md` and `docs/outline.md`:
  15 modules, 90 lessons, a capstone, 15 kit tools.
- `docs/curriculum.md`, `docs/style-guide.md` (lesson, module, kit and keys templates; fact rules for
  December 2026; practice-repo rules), `AGENTS.md`, `README.md`, `course/README.md`.
- Engine copied from system-design-course `app/` (node_modules as an APFS clone, no network). Course settings
  moved to `app/course.config.js`: title, pixel title lines, tagline, lesson count, note heading
  ("Playbook note"), kit name and blurb, repo folder, storage prefix, card help text. Changed engine files:
  `cards.js` (note heading from config), `store.js` and `+layout.svelte` (storage prefix, title, kit label),
  `+page.svelte` and `+page.server.js` (tagline, card types, kit/capstone list, labs count, run box),
  `Pixel.svelte` (full A–Z font, lines from config), `sync.mjs` (works with no labs, diagrams or media list),
  tests (lesson count from config; only written pages are checked while waves are in progress).
  The backoff simulator and the 12.1 exercises were not carried over. `src/app.html` still holds the storage
  prefix as a literal (`gg:theme`), because it cannot import the config; noted in a comment.
- Pages workflow copied with this repo's release URL.
- `practice/lib.sh` (new practice repo under `~/git-practice/<name>`, refuses an existing folder, local
  practice identity, never deletes) and `practice/README.md`.
- Kit: `course/kit/README.md` (table of tools) and `course/kit/team-playbook.md` (15 sections).
- Exemplar lesson 1.2 and its keys file (12 keys).

## Evidence
- `python3 tools/curriculum.py` → `15 modules, 90 lessons`.
- Lesson 1.2 commands run in a scratch repo with Git 2.54.0; outputs in the lesson copied from that run.
- `practice/lib.sh` tested: builds a repo with two commits; a second run exits 1 with the refusal message.
- `npm test` → 5 of 5 pass (count, 1.2 cards, card length, 1.2 keys). `npm run build` → done.
- Commit 43e0e55.

## Not done / not verified
- The app has not yet been looked at in a browser (done after the first wave, TASK-02).
- The home page links to lessons that do not exist yet; they appear as the waves land.
