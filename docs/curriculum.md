# Curriculum (canonical)

Approved proposal (owner, 2026-12-14, "Yes, build it"): {proposal}.
The lesson list lives in `tools/curriculum.py` (it writes `course/SUMMARY.md` and [outline.md](outline.md)).
If the proposal and this file disagree, ask the owner.

## Shape
- 6 parts, 15 modules, 90 lessons, a capstone. About 20 minutes a lesson.
- Every roadmap.sh "Git and GitHub" node is covered (node names only; nothing copied or fetched).
- Each lesson: video (later), the idea, why it matters, Try it in the practice repo, In your repo, Check
  yourself, Playbook note.
- Each module ends with a milestone that adds one tool to the work kit (`course/kit/`), most of them real
  files that land in the learner's repository at work.

## The running example
- **Your repository at work.** Every "In your repo" step and every milestone acts on a real repository the
  learner's team owns. The course never invents facts about it.
- **The practice repo** under `~/git-practice/`, with scripts in `practice/` that build ready-made states.
- **A GitHub sandbox repo** (`practice-sandbox`) on the learner's own account, from Lesson 5.5.
- **The working document** is the [team Git playbook](../course/kit/team-playbook.md): one section per module,
  filled by playbook notes, each answer marked decided, guess (?) or open.

## Defaults (owner can change any)
1. Learners: a mixed team, from complete beginners to daily Git users; no prior Git assumed.
2. 15 modules (one over the 14 target, kept rather than an 11-lesson module).
3. Language: English. Videos: later, after a separate owner approval; proposed style terminal plus animated
   commit graph.
4. Hosting: public repo NaguiPinetta/git-github-course and GitHub Pages (lock-matrix row 27); nothing pushed
   until the owner says so.
5. Engine: copied from system-design-course with course settings in `app/course.config.js`; a shared engine
   for all courses comes later.

## Production waves
| TASK | Modules |
|---|---|
| 01 | Scaffold, engine, exemplar lesson 1.2 |
| 02 | M0, M1, M2 |
| 03 | Hands-on checks: engine, local checker, tests; checks for M0–M2 |
| 04 | M3, M4, M5 (with checks) |
| 05 | Publish guard and commit identity |
| 06 | M6, M7, M8 (with checks) |
| 07 | M9, M10, M11 (with checks) |
| 08 | M12, M13, M14, capstone (with checks) |
| 09 | Template change 1: back to module link |
| 10 | Template change 2: header title ellipsis |
| 11 | Template change 3: part strip |
| 12 | ghCommand validator |

## Hands-on checks (owner addition, 2026-12-14)
Every hands-on exercise gets an automatic check: (1) in the browser, shape and syntax of commands, `.gitignore`
patterns, commit messages and YAML; (2) a local, offline checker, `node practice/check.mjs <lesson>`, that
inspects the learner's practice repo; (3) a correct and a wrong fixture for every check in `npm test`. The
component lives in `app/src/lib/check/` so it can move to a shared engine. Details: TASK-03.
