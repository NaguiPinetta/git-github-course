# Capstone · Adopt the playbook

You have built one tool per module and written one playbook section per module. The capstone turns that work
into one change your team can review and accept: a pull request that adds the whole kit to a real repository
at work, plus a playbook the team has agreed.

Plan for four to eight hours spread over two or three weeks. Most of that time goes to talking with your team,
not typing.

## What you deliver

1. **The team Git playbook**, every section from 0 to 14 filled in. Each answer is marked **decided**,
   **guess (?)** or **open**, and every open item has a name and a date next to it.
2. **One pull request** in a repository at work that adds the kit files your team agreed to use. Take them from
   [`kit/files/`](../kit/files/) and adapt each one:

   | File | From module |
   |---|---|
   | `.gitignore` | 1 |
   | `README.md` (or changes to the one you have) | 5 |
   | `.github/ISSUE_TEMPLATE/` and `.github/pull_request_template.md` | 6 |
   | `CONTRIBUTING.md` | 7 |
   | `.github/CODEOWNERS` | 8 |
   | `RELEASING.md` and `.githooks/` | 10 |
   | `.github/workflows/ci.yml` | 11 |
   | `scripts/gh/` | 12 |
   | `.gitattributes` | 13 |
   | `SECURITY.md` and `.github/dependabot.yml` | 14 |

   Leave out any file your team decided not to use, and say why in the pull request description.
3. **The settings that are not files**, changed by the person allowed to change them: merge methods (Module 4),
   protection or rulesets on `main` with the required CI check (Modules 8 and 11), labels (Module 6) and the
   security features (Module 14). List each one in the pull request description with who changed it.

## How to do it

1. **Read your playbook from start to end.** Note every **guess (?)** and **open** item. Group them by the person
   who can decide them.
2. **Hold one team session of about an hour.** Go through the open items, starting with the ones that change how
   people work every day: pull mode, branch names, commit messages, review rules and merge method. Write the answers
   into the playbook during the session.
3. **Make a branch in the work repository**, following your own branch rule from section 7, for example
   `chore/<issue>-adopt-git-playbook`.
4. **Add the files in small commits**, one tool per commit, each message following your own commit rule.
   Run the hooks from Module 10 and the CI workflow from Module 11 before you push: the first pull request that
   adds them should also pass them.
5. **Open the pull request** with your own template from Module 6. In the description, link the playbook, list
   what is left out and why, and list the settings changes.
6. **Ask for review** from the code owners you named in Module 8. Answer every comment. Change the playbook when a
   review changes a decision.
7. **Merge with the method you chose in Module 4**, then tell the team where the playbook lives and what changes
   for them on Monday.

## Check it yourself

Run these in your clone of the work repository, on the pull request branch, to see what is in place:

```bash
ls -a .github .github/workflows .github/ISSUE_TEMPLATE 2>/dev/null
ls CONTRIBUTING.md SECURITY.md RELEASING.md .gitignore .gitattributes 2>/dev/null
git config --get core.hooksPath
git log --oneline main..HEAD
```

- The first two lines list the files you added. Anything missing should be named in the pull request description.
- `core.hooksPath` prints `.githooks` if you turned the shared hooks on in this clone.
- The last line shows one commit per tool, each with a message that follows your rule.

## Done when

- [ ] Every playbook section from 0 to 14 has answers, and no open item lacks a name and a date.
- [ ] The pull request adds the agreed kit files, and its CI check passes.
- [ ] At least one code owner approved it, and it is merged with the team's merge method.
- [ ] The settings that are not files are changed and listed with who changed them.
- [ ] The team knows where the playbook lives, and someone owns keeping it up to date.
- [ ] A date is set, three months out, to review the playbook again.

## If you have no team repository

Use your `practice-sandbox` from Lesson 5.5. Ask a friend or colleague to play the reviewer and to open one issue
and one pull request against your sandbox, so every part of the kit gets used at least once.
