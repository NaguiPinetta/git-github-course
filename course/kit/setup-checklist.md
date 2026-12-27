# Workstation setup checklist

**Question it answers:** is every person's computer set up the same way for working in our repository? Built in [Module 0](../modules/m00-orientation-and-setup/README.md); it is used on each person's own computer, and its shared answers fill section 0 of your [team Git playbook](team-playbook.md). Nothing here lands in the repository as a file.

How to use it: each person copies the checklist below, ticks each line on their own computer, and writes down the value asked for. Where the line says "team decides", the answer is the same for everyone and goes in playbook section 0, marked **decided**, **guess (?)** or **open**, with a name next to anything open. Commands are for a terminal (Git Bash on Windows).

## Per person

- [ ] **Terminal opens.** You can open a terminal and run `pwd`, `ls` and `cd` (Lesson [0.3](../modules/m00-orientation-and-setup/0-3-installing-and-configuring-git.md)).
- [ ] **Git is installed, and the version is noted.** `git --version` prints a line starting `git version`. Write it here: ______
- [ ] **Node.js 22 or later is installed.** `node --version` prints `v22` or higher (it runs the course checker and app).
- [ ] **Identity is set the way the team decided.** `git config user.name` and `git config user.email` (run inside the work repository) print the name and email the team expects. Team decides: set once per computer with `--global`, or per repository with `--local`, or by folder with an `includeIf` rule. Which email: ______
- [ ] **Default branch is set.** `git config --get init.defaultBranch` prints the name the team uses (usually `main`). Team decides the name.
- [ ] **Editor is set.** `git config --get core.editor` prints an editor you can use and leave (for example `nano` or `code --wait`). If it prints nothing, Git uses a system default that may be `vim`.
- [ ] **Line endings are noted.** `git config --get core.autocrlf` prints a value or nothing. Write it here: ______ Team decides, later: see Lesson [13.4](../modules/m13-advanced-git/13-4-git-attributes.md). Do not change it before the team has decided.
- [ ] **No surprises in the settings.** `git config --list --show-origin` shows no setting from a file you do not recognise that changes how commits are made.
- [ ] **Sign-in is planned.** HTTPS with a token, or SSH keys: the team decides how people sign in to the host, covered in Module [5](../modules/m05-github-essentials/5-1-your-github-account.md). Mark it open until then. Never paste a password or token into a chat or a document.
- [ ] **The work repository is on your computer and opens.** `cd` into it, then `git status` prints a branch name without an error.
- [ ] **The working tree is clean.** `git status` says `nothing to commit, working tree clean`, or you know who owns each change it lists.
- [ ] **The practice area exists.** `~/git-practice` exists, and the course is in `~/git-github-course` (Lesson [0.4](../modules/m00-orientation-and-setup/0-4-meet-the-case-your-repo-and-the-practice-repo.md)).

## Team answers (fill in playbook section 0)

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Which repository do we use, and which host? | | | |
| Do we set identity globally or per repository, and with which email? | | | |
| Which default branch name and editor do we expect? | | | |
| What is our line-ending policy? (see Lesson 13.4) | | | |
| How do people sign in to the host? (see Module 5) | | | |
| Which Git version do we expect as a minimum? | | | |

## Done when

A lead can check this in 15 minutes:

- [ ] Every team member has run `git --version` and written the result in the checklist.
- [ ] The identity rule (global or per repository, and which email) is written in playbook section 0.
- [ ] Each person's `git config --list --show-origin` shows `user.name`, `user.email` and `init.defaultBranch` as the team decided.
- [ ] Each person has the work repository on their computer, and `git status` there runs without an error and says the working tree is clean (or the team knows why not).
- [ ] The line-ending setting and the sign-in method are marked decided, guess (?) or open, each with a name next to it.
