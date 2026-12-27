# Contributing guide and review checklist

**The question it answers:** how does a change get into our repository, and how do we review it? Module 7 builds it. It lands in your repository as `CONTRIBUTING.md` (the ready file is [`files/CONTRIBUTING.md`](files/CONTRIBUTING.md)), and its decisions fill section 7 of your team Git playbook ([team-playbook.md](team-playbook.md)). A minimal [`files/CITATION.cff`](files/CITATION.cff) is there too, for projects that others may cite.

The order of work is: decide the rules in the table below, write them into `CONTRIBUTING.md`, review the file with the team, then commit it with a pull request like any other change. Mark every answer **decided**, **guess (?)** or **open**, and put a name next to every open item.

## The team's rules (playbook section 7)

| # | Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | Commit message rule: subject style, length, body required? Conventional Commits or plain imperative? (Lesson [7.1](../modules/m07-team-practices/7-1-commit-messages.md)) | | | |
| 2 | Which trailers do we require or welcome (`Co-authored-by`, `Signed-off-by`, a ticket reference)? | | | |
| 3 | When may a commit be amended or rewritten? (Our answer: only before it is pushed, unless the team agrees.) | | | |
| 4 | Branch name pattern, allowed types and one real example. (Lesson [7.2](../modules/m07-team-practices/7-2-branch-naming.md)) | | | |
| 5 | Is an issue number required in the branch name? What do we do for a small change with no issue? | | | |
| 6 | Pull request size limit, and who may say "please split this". (Lesson [7.3](../modules/m07-team-practices/7-3-pull-request-guidelines.md)) | | | |
| 7 | Description required: what, why, how to test, linked issue, screenshots for UI? | | | |
| 8 | When must a pull request be a draft, and who brings the branch up to date with `main`? | | | |
| 9 | Review response time (first answer), and the plan when someone is away. (Lesson [7.4](../modules/m07-team-practices/7-4-code-reviews.md)) | | | |
| 10 | Comment prefixes (`nit:`, `question:`) and what blocks a merge. | | | |
| 11 | Number of approvals, and may an author merge their own pull request? | | | |
| 12 | Where does `CONTRIBUTING.md` live, who keeps it current, and which other community files do we add (code of conduct, support, security)? (Lesson [7.5](../modules/m07-team-practices/7-5-contribution-guidelines.md)) | | | |
| 13 | How do we keep `main` clean: squash on merge, tidy by hand, or both? Which subjects are not allowed on `main`? (Lesson [7.6](../modules/m07-team-practices/7-6-a-clean-git-history.md)) | | | |
| 14 | What lives in the wiki and what in the repository? Who owns the wiki? Do we need a `CITATION.cff`? (Lesson [7.7](../modules/m07-team-practices/7-7-wikis-and-citation-files.md)) | | | |

Hints for the harder rows:

- **Row 6.** Pick a number you can check at a glance (`git diff --stat`), and say it is a guide, not a wall.
- **Row 9.** A first answer is not a full review. "Within one working day" is a common start; choose what your team can really keep.
- **Row 11.** If you can make GitHub require approvals (Module 8), write the same number here and there.
- **Row 13.** If your team squashes on merge, the pull request title becomes the commit subject, so apply the commit rule to titles too.

## The commit rule, the branch pattern and the pull request rules, in one place

Put the answers from rows 1 to 11 into `CONTRIBUTING.md`. The ready file in [`files/CONTRIBUTING.md`](files/CONTRIBUTING.md) has these headings, which the course checks can test for: Ways to contribute, Set up, Branches, Commit messages, Pull requests, Code review, Getting help, and Conduct and security. Replace every `[FILL IN: ...]` and delete any line that does not apply.

## Review checklist

Copy this list into your guide, or pin it where reviewers will see it. A reviewer ticks what they checked; leave out what does not apply.

- [ ] **Purpose:** the change does what the description and the linked issue say, and nothing unrelated.
- [ ] **Size:** it is small enough to review in one sitting, or there is a reason it is not.
- [ ] **Correct:** edge cases are handled (empty, zero, negative, very large, missing).
- [ ] **Tested:** there is a test or clear steps, and the automatic checks pass.
- [ ] **Safe:** no secrets, no unchecked input, no data exposed that should not be.
- [ ] **Readable:** clear names, no leftover debug output, comments say why.
- [ ] **Fits the project:** same style and structure as the code around it; documentation updated.
- [ ] **History:** commit messages follow the rule; no "wip" or "fixup!" commits remain (or the team squashes on merge).
- [ ] **Comments:** each says what, why and, where possible, how; small matters start with `nit:`; the review ends with a clear verdict (comment, approve or request changes).

## Response times (fill in)

| Event | Expected time | Who |
|---|---|---|
| First answer to a new pull request | | |
| Author answers review comments | | |
| Re-review after changes | | |
| A pull request nobody has touched | | |

## Worked example (a fictional team, for illustration only)

The Riverside Team keeps a small website. This is how they might fill a few rows. It is an example, not a recommendation, and none of it describes your repository.

| # | Question | Their answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|---|
| 1 | Commit rule | Conventional Commits, subject under 50 characters, body says why. | decided | Sam |
| 3 | Amend | Only before the first push. | decided | Sam |
| 4 | Branch pattern | `<type>/<issue-number>-<description>`; types feature, fix, chore, docs. | decided | Sam |
| 6 | PR size | About 300 changed lines; the lead may ask to split. | guess (?) | Priya |
| 9 | Response time | First answer within one working day. | guess (?) | Priya |
| 11 | Approvals | One. Authors do not merge their own work. | open | Ali |
| 13 | Clean history | Squash on merge; the PR title follows the commit rule. | decided | Sam |

## Done when

- [ ] `CONTRIBUTING.md` is in the repository (root, `docs` or `.github`) with no `[FILL IN` left.
- [ ] It states the commit message rule, the branch name pattern and the pull request rules, each with an example.
- [ ] It names the response time for reviews and the comment prefixes, and links the review checklist.
- [ ] Section 7 of the playbook is filled, every answer marked decided, guess (?) or open, and every open item has a name.
- [ ] A new teammate can follow the guide on their first day without asking the lead (ask one to try it).
