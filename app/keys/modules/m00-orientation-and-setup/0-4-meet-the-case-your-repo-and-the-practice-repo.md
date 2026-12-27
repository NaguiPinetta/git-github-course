# Key points · 0.4 Meet the case: your repo and the practice repo

## What this lesson covers
at: the two places you work in this course
Two places to work: a **practice area** and your real **work repository**. Set up `~/git-practice` and `~/git-github-course`, pick and open the work repo, copy in the playbook, and learn the lesson layout.

## Practice ground and road
at: A driving school has a closed practice ground
Like a driving school, you learn on a **practice ground** where mistakes cost nothing, then use the moves on the **real road** with care.

## Two places
at: is a folder named `git-practice` in your home folder.
The **practice repo** is `~/git-practice`: every Try it happens there. **Your repo** is the real repository at work: every In your repo step happens there, and the course asks questions rather than assuming facts.

## Three folders
at: Three folders matter, and it helps to keep them apart
Keep apart: `~/git-practice` (practice), `~/git-github-course` (a copy of this course with scripts and kit), and your work repository.

## Practice scripts
at: Some lessons need a practice repository that is already in a tricky state
Scripts in `~/git-github-course/practice/` build tricky states in new folders under `~/git-practice`. They never delete and stop if the folder exists, so you need a local copy of the course.

## Lesson layout
at: The **Try it** part is the practice-repo exercise.
**Try it**: practice steps and a What you should see check. **In your repo**: the same idea on the real repository, read-only first, "agree with your team first" for shared changes. **Playbook note**: one line, marked decided, guess (?) or open.

## Milestones
at: Each module also ends with a milestone
Each module ends with a **milestone**: one tool for the team kit and a short list a lead can check in fifteen minutes.

## Choosing the repository
at: Pick one repository the course will use from here on.
Pick one repository to use throughout: your team works in it, you have access, and it is not the one you fear touching most. You will mostly read it.

## Why it matters
at: Mistakes are cheap.
Risky commands are learned where nothing is at stake, lessons are tested on one real repo, the playbook lasts, and access problems show up early.

## In your repo
at: Pick the repository, then check you can open it.
Find the repo on your computer (ask a teammate for the address if you have no copy) and check it opens as a repository: `git status`, `git branch --show-current`, `git remote -v` and `git log --oneline -3`.

## Reading the output
at: should name a branch and, ideally, say the working tree is clean.
Do not touch changes you did not make. `git remote -v` shows the host; compare it with Lesson 0.2. The last three commits show how your team words them.

## Playbook as a plan
at: **Copy the team playbook in, as a plan.**
Copy the blank playbook to `docs/git-playbook.md`. `git status --short` shows it as untracked (`??`). Do not `git add` or commit it until the team agrees where it lives.

## Questions for the team
at: If you would rather leave your repository untouched for now
You can keep the playbook in your own folder for now. Ask: which repo do we use, where should the playbook live, and who can grant access?
