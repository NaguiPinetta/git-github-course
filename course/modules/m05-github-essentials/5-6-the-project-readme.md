# Lesson 5.6 · The project README

**Covers:** what a README is and where GitHub shows it; the six questions a good README answers (what, why, how to install and run, how to contribute, who to ask, which license); badges; writing a README for your work repository from the course template. **Does not cover:** the full contributing guide (Lesson [7.5](../m07-team-practices/7-5-contribution-guidelines.md)), security reporting rules (Lesson [14.1](../m14-more-github-features/14-1-security-features.md)), Markdown syntax (Lesson [5.3](5-3-markdown-on-github.md)) or the profile README (Lesson [5.4](5-4-your-profile-and-profile-readme.md)).

## 1 · The idea

Think of the front desk of an office. A visitor walks in and wants to know three things at once: what is this place, what can I do here, and who do I talk to. A **README** is the front desk of a repository: a Markdown file called `README.md` that GitHub shows below the file list on the repository's main page. As of December 2026, GitHub looks for it at the top of the repository, or in a folder named `.github` or `docs`.

A README is for a person who has never seen the project. It might be a new teammate, a colleague from another team, or yourself in a year. A good one answers six questions, in this order, and each question is a heading:

1. **What this is.** What it does, who it is for and what it does not do. Two or three sentences.
2. **Why it exists.** The problem it solves, so people can tell whether it is the right thing.
3. **Install and run.** What to have first, then the exact commands that take a fresh clone to a running project, and how to run the tests. Write them as a numbered list or a code block that someone can copy.
4. **Contributing.** How a change gets in: where to branch from, how to open a pull request, who reviews. Link to a longer guide when you have one.
5. **Who to ask.** A person, team or channel for questions, and one for urgent problems.
6. **License.** The terms under which the code may be used, or a plain statement that it is internal. A license is a legal text: for work, ask your company which one applies. A common open-source choice is a short permissive license such as MIT or Apache 2.0, kept in a file named `LICENSE` that the README points to.

The title comes first, with one sentence under it that a stranger can read in ten seconds.

**Badges** are small images, usually in a row under the title, that show a fact: whether the latest automatic build passed, which license applies. They are optional. Add one only when it is true and kept up to date: a badge that shows "failing" for six months, or points at a project that no longer exists, teaches readers to ignore it. Build status badges come with Actions (Lesson [11.7](../m11-github-actions/11-7-workflow-status-and-marketplace-actions.md)).

**Keep it alive.** A README is in the repository, so it changes through pull requests like code. The best moment to update it is the same pull request that changes how the project is installed or run. Outdated install steps do more harm than none.

**Rules of thumb:**

- Start short and add when someone asks the same question twice.
- Prefer commands to descriptions: a reader should be able to paste them.
- Use relative links to other files in the repository (Lesson 5.3).
- Never put secrets, passwords or real customer data in it. A private repository does not stay private forever (Lesson [5.5](5-5-creating-repositories-private-and-public.md)).

The course gives you a ready-made file with exactly these headings: [README-template.md](../../kit/files/README-template.md). Each place to write is marked `[FILL IN: ...]`, so you can search for what is left.

## 2 · Why it matters

- **It answers questions before they are asked.** Every question a README answers is one fewer interruption for your team.
- **A new teammate can start on day one,** because the install and run steps are written down and tested.
- **It shows whether a project is alive.** A clear README with a named owner builds trust; a missing one makes people guess.
- **It is the first file reviewers and auditors open.** The license and contact lines save time on both sides.

## 3 · Try it

Twenty minutes, in your practice folder. You will write the README for a project of your choice, a real one from work or a made-up one, in a practice repository.

1. Make the practice repository and copy the template into it:

```bash
cd ~/git-practice
mkdir work-readme
cd work-readme
git init
cp ~/git-github-course/course/kit/files/README-template.md README.md
grep -c "FILL IN" README.md
```

2. Open `README.md` in your editor. Replace every `[FILL IN: ...]` with real text. Keep the six headings: `What this is`, `Why it exists`, `Install and run`, `Contributing`, `Who to ask` and `License`. Delete the badge comment if you do not use badges. For the install section, write commands you have actually run.
3. Check that nothing is left to fill in, then commit:

```bash
grep -c "FILL IN" README.md
git add README.md
git commit -m "Write project README"
git log --oneline
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 5.6`. It looks at `~/git-practice/work-readme`: a committed `README.md` with a title, the six headings, a code block, and no `[FILL IN` markers left.

**What you should see:** (1) The `grep -c` count is the number of lines that still hold a marker, `13` for the unedited template. (3) The second `grep -c` prints `0` (it also exits with an error status, because it found no match; that is expected). The commit prints a line such as `[main (root-commit) 14e322c] Write project README`, and the log shows one line with your own code.

After this, open the README in an editor preview and read it as a stranger. Could they run the project from it alone?

## 4 · In your repo

This is the milestone of the module. First read-only:

```bash
ls README*
git log --oneline -5 -- README.md
```

- Is there a README? When was it last changed? Does it answer the six questions?
- Try the install steps on a fresh clone in a practice folder. Where do they fail?

Then, agreed with your team, write or improve the real README from the template in a branch and open a pull request (Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md)). Do not push to `main` directly unless your team's rules allow it.

Questions to bring to the team:

- Who owns the README, and who must approve changes to it?
- Which license or internal-use line applies to our repository?
- Do we want badges, and who keeps them true?

## 5 · Check yourself

1. Where does GitHub show the README? **Below the file list on the repository's main page.**
2. Name the six questions a good README answers. **What it is, why it exists, how to install and run it, how to contribute, who to ask, and which license applies.**
3. When should a badge be added? **Only when it shows a true fact and someone keeps it up to date.**
4. Why change the README in the same pull request as a change to the install steps? **So the written steps never fall behind the real ones.**
5. Why must a README never contain a password? **A repository's history and visibility can change, and anything committed is hard to take back.**

## 6 · Playbook note

In section 5 of your team Git playbook, add a row "README owner and rule": who keeps the README of each repository current, and whether a README is required before a repository is shared. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About READMEs" and "Licensing a repository" (check the current pages).
- Choose a License (choosealicense.com), a guide for open-source license choice. It is not legal advice.
- roadmap.sh, "Git and GitHub": topic name for the project README (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of the front desk of an office. A visitor wants to know three things. What is this place? What can I do here? Who do I talk to?

A README is the front desk of a repository. It's a Markdown file called readme dot m d, and GitHub shows it right below the file list.

Write it for someone who has never seen the project. A new teammate. A colleague from another team. Yourself, in a year.

A good README answers six questions, each under its own heading.

What this is. Two or three sentences. Why it exists. The problem it solves. How to install and run it, with exact commands, in order, that someone can paste. How to contribute. Where to branch from, how to open a pull request, who reviews. Who to ask. A person or a channel. And the license. For work projects, ask your company which one applies.

[ pause ]

Badges are small status images. Add one only when it's true and kept up to date. A badge that says failing for six months teaches people to ignore badges.

And keep it alive. It changes through pull requests like code. Update it in the same pull request that changes how the project is run. Outdated install steps are worse than none.

Never put secrets in it.

[ pause ]

The course gives you a template with exactly these six headings. Each gap is marked fill in, so you can search for what's left.

Try it now. Copy the template into a practice repo, fill it in with a real project, run the install commands yourself, and commit it. That's the file you'll bring to work.

[ pause ]

One more test, to finish. Give your README to someone who has never seen the project, and watch them follow it without helping. Every place they stop is a sentence missing from the file. Fix it, and test again. Do this once when you write the README and again every few months, and the file will stay useful for as long as the project lives.

</details>
