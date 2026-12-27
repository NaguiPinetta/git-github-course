# Git and GitHub

A hands-on, self-paced course in Git and GitHub for people who work in a team repository. It covers every
topic of the roadmap.sh "Git and GitHub" roadmap, from the first commit to GitHub Actions, the GitHub CLI and
advanced Git. Every lesson has commands you run in a practice repo and a step you take in your real repository
at work, and every module adds one tool to a work kit: a `.gitignore`, a branching policy, PR and issue
templates, a CI workflow, a release checklist and more.

| Folder | What it holds |
|---|---|
| `course/` | The course pages (`README.md`, `SUMMARY.md`, `modules/`, `kit/`, `capstone/`) |
| `course/kit/` | The work kit: the team Git playbook and one tool per module; ready files in `kit/files/` |
| `practice/` | Scripts that build ready-made practice repos under `~/git-practice/` |
| `app/` | The course as a local app (SvelteKit, static): lessons as key-point cards |
| `tools/` | `curriculum.py`, the outline that writes `course/SUMMARY.md` |
| `docs/` | Curriculum, style guide, outline, and `implementation/` TASK and REPORT files |

Run the app:

```bash
cd app
npm install
npm run dev
```

