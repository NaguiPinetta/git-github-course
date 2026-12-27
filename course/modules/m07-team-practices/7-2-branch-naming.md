# Lesson 7.2 · Branch naming

**Covers:** the names Git itself accepts and rejects (`git check-ref-format --branch`); a team pattern such as `feature/42-opening-hours` (a type, an issue number and a short description); lower case, hyphens and sensible length; why a branch named `feature` blocks `feature/login`. **Does not cover:** creating, renaming and deleting branches (Lessons [2.2](../m02-branches/2-2-creating-and-switching-branches.md) and [2.3](../m02-branches/2-3-renaming-and-deleting-branches.md)), which kinds of branches a team uses and how long they live (the [branching policy](../../kit/branching-policy.md)), or enforcing the pattern automatically with a `pre-push` hook (Lesson [10.5](../m10-tags-releases-and-hooks/10-5-pre-push-post-checkout-and-post-update-hooks.md)).

## 1 · The idea

Think of labelling boxes in a shared storeroom. If everyone writes their own label ("stuff", "Sam's things", "BOX 2 final"), nobody can find anything. If every label says what is inside and who it is for, in the same shape, anyone can walk in and sort them.

A branch name is that label. It shows up in `git branch`, in pull request titles, in GitHub's branch lists and in the address bar. A team pattern makes those places readable.

**Rule one: Git's own limits.** Git refuses some names, because a branch is stored as a path (`refs/heads/<name>`) and some characters have a special meaning. `git check-ref-format --branch <name>` tells you whether a name is allowed. It prints the name if so, and says nothing and fails if not. The main rules:

- no spaces, and none of `~ ^ : ? * [ \`;
- no `..`, no `@{`, and not the single character `@`;
- it must not start with `-` or `.`, and must not end with `/`, `.` or `.lock`;
- no `//`, and no part between slashes may start with `.`.

**Rule two: names are folders.** A slash makes a group: `feature/login` and `feature/search` sit under `feature/`. But a name cannot be both a branch and a group. If a branch called `feature` exists, Git cannot create `feature/login`, and the other way round. This is a good reason to always use a type prefix and never a bare word.

**Rule three: the team pattern.** Git allows far more than a team should use. A common pattern is:

```
<type>/<issue-number>-<short-description>
```

for example `feature/42-opening-hours`, `fix/57-price-typo`, `chore/61-update-readme`, `docs/70-contributing-guide`. The parts:

- **Type:** a short, agreed list. `feature` for new work, `fix` for bug fixes, `chore` for routine work, `docs` for documentation. Keep the list small.
- **Issue number:** links the branch to the issue (Lesson [6.2](../m06-collaborating-on-github/6-2-issues.md)), so GitHub and people can find the reason for the work. If a small change has no issue, the team may allow a pattern without one. Say so in the rule.
- **Short description:** two to four words that say what it is.

**Style.** Use lower case and hyphens between words. Some computers (many Macs and Windows PCs by default) ignore the difference between `Feature` and `feature`, so two names that differ only in case can collide there. Keep names short enough to read in a list, about 40 to 50 characters at most. Avoid names that mean nothing later: `test`, `new`, `sam-stuff`.

Some teams put a person's name first (`sam/opening-hours`) instead of a type. That shows who owns the branch, but tells nothing about the kind of work. Either can work; what matters is that the team picks one and writes it down.

## 2 · Why it matters

- **A name that follows the pattern explains the branch.** `fix/57-price-typo` says what kind of work it is and where to read more.
- **Tools can use the pattern.** Automation can label pull requests by type, link them to issues, or refuse names that do not match.
- **Fewer collisions.** Prefixes keep your branch away from someone else's, and avoid the `feature` versus `feature/login` clash.
- **Clean-up is easier.** `git branch --list "fix/*"` lists all fix branches at once.

## 3 · Try it

Fifteen minutes, in your practice folder.

1. Make a repository with one commit:

```bash
cd ~/git-practice
git init naming
cd naming
echo "# Cafe site" > README.md
git add README.md
git commit -m "Add README"
```

2. Ask Git which names it accepts:

```bash
git check-ref-format --branch "feature/42-opening-hours"
git check-ref-format --branch "fix typo" || echo "rejected"
git check-ref-format --branch "fix..typo" || echo "rejected"
git check-ref-format --branch "fix/" || echo "rejected"
git check-ref-format --branch "menu.lock" || echo "rejected"
```

3. Try to create a branch with a name Git rejects:

```bash
git switch -c "fix typo"
```

4. Create three branches that follow the team pattern, and list them:

```bash
git branch feature/42-opening-hours
git branch fix/57-price-typo
git branch chore/61-update-readme
git branch --list
git branch --list "fix/*"
```

5. Try to make a bare `feature` branch next to `feature/42-opening-hours`:

```bash
git branch feature
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 7.2`. It looks at the branches in `~/git-practice/naming`: at least three besides `main`, all matching `<type>/<issue-number>-<description>` in lower case, and no bare `feature` branch.

**What you should see:** (1) `Initialized empty Git repository` and one commit. (2) The first command prints `feature/42-opening-hours`. The other four print `fatal: '...' is not a valid branch name` (with the name you typed) and then `rejected`. (3) `fatal: 'fix typo' is not a valid branch name` and a hint line; no branch is created. (4) The list shows `chore/61-update-readme`, `feature/42-opening-hours`, `fix/57-price-typo` and `* main`; the second list shows only `fix/57-price-typo`. (5) `fatal: cannot lock ref 'refs/heads/feature': 'refs/heads/feature/42-opening-hours' exists; cannot create 'refs/heads/feature'`. The bare name is refused because `feature/` is already a group.

## 4 · In your repo

Read the names your team really uses. This only reads.

```bash
git branch --all
git for-each-ref --sort=-committerdate --format='%(refname:short)' refs/remotes | head -20
```

- How many different styles do you see? Count branches with no type, with a person's name, with a ticket code, or with spaces replaced by underscores.
- Do any names tell you nothing (`test`, `new`, `wip`)?
- Do any branches look abandoned? That is a question for the team, not an action: Lesson [2.3](../m02-branches/2-3-renaming-and-deleting-branches.md) shows how to delete safely.

Questions to bring to the team:

- Which types do we allow, and do we put an issue number in every name?
- Do small changes without an issue get a different pattern, and what is it?
- Who explains the rule to newcomers, and where is it written (the contributing guide, Lesson [7.5](7-5-contribution-guidelines.md))?

## 5 · Check yourself

1. Which command tells you whether Git accepts a branch name? **`git check-ref-format --branch <name>`.**
2. Name three things a Git branch name cannot contain. **For example a space, `..`, `~`, `^`, `:`, `?`, `*`, `[` or `\`; it also cannot end with `/`, `.` or `.lock`.**
3. Why can you not create `feature/login` when a branch called `feature` exists? **A branch name is a path; `feature` would have to be both a branch and a group (folder).**
4. What are the three parts of the pattern in this lesson? **A type, an issue number and a short description, as in `fix/57-price-typo`.**
5. Why prefer lower case and hyphens? **Some systems ignore letter case, so names that differ only in case can collide, and hyphens are easy to read and type.**

## 6 · Playbook note

In section 7 of your team Git playbook, write the branch name pattern with one real example, the list of allowed types, and whether an issue number is required. Mark it decided, guess (?) or open. Then go back to row 12 of your [branching policy](../../kit/branching-policy.md) and replace "open" with this rule.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `git-check-ref-format` and `git-branch` manual pages.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 3, "Git Branching".
- roadmap.sh, "Git and GitHub": topic name "Branch naming" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Imagine a shared storeroom with boxes. If everyone writes their own label, "stuff", "Sam's things", "box two final", nobody finds anything. If every label says what's inside, in the same shape, anyone can sort them.

A branch name is that label.

First, Git has its own limits. A branch is stored as a path, so some characters are out: spaces, tilde, caret, colon, question mark, star, bracket, backslash. No two dots in a row. It can't start with a dash or a dot, and it can't end with a slash, a dot or dot lock. Ask Git itself with git check-ref-format dash dash branch, and the name.

Second, names are folders. A slash makes a group. Feature slash login lives under feature. But a name can't be both a branch and a group. If a branch called feature exists, Git can't create feature slash login.

[ pause ]

Third, the team pattern. Git allows far more than a team should use. A common shape is: type, slash, issue number, dash, short description. Feature slash forty-two dash opening dash hours. Fix slash fifty-seven dash price dash typo.

The type is a short agreed list: feature, fix, chore, docs. The issue number links the branch to the reason for the work. The description is two to four words.

Use lower case and hyphens. Some computers ignore letter case, so two names that differ only in case can collide. Keep names short enough to read in a list.

[ pause ]

Try it in your practice repo. Ask Git about five names, watch it refuse a bad one, create three good ones, and hit the feature versus feature slash clash. Then look at the branches in your real repo. How many styles can you count?

</details>
