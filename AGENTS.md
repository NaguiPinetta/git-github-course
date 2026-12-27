# Agent notes

- Read `docs/curriculum.md` and `docs/style-guide.md` before writing any page. Copy the shape of the exemplar,
  Lesson 1.2, and its keys file.
- Every change: `docs/implementation/TASK-NN.md` before, `REPORT-NN.md` after. Take the next free number.
- English for all content. Plain language for a mixed team; no prior Git assumed.
- The outline lives in `tools/curriculum.py`. Change it there and run `python3 tools/curriculum.py`; never edit
  `course/SUMMARY.md` or `docs/outline.md` by hand.
- Every command in a lesson is run for real in a scratch folder before it is written down. Never run `gh`
  against GitHub, never log in anywhere, never push.
- Practice scripts never delete anything and refuse to overwrite an existing folder.
- Never invent facts about the learner's real repository. Text is original; roadmap.sh gave node names only.
- The app engine (`app/`) is a copy of system-design-course's; course settings live in `app/course.config.js`.
  Keep course-specific text out of the engine files so it can become a shared engine later.
- Videos are made later, only after the owner approves. The owner pushes, merges and publishes.
- Check: `cd app && npm test && npm run build`.
