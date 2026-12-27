# Lesson 4.6 · Choosing the team's strategy

**Covers:** the three ways a pull request can be merged on GitHub (merge commit, squash and merge, rebase and merge) and what each leaves in the history; linear and non-linear history in short; the `pull.rebase` setting for everyone; a decision table for a team. **Does not cover:** the pull request itself (Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md)), the full story of linear and non-linear history (Lesson [9.1](../m09-history-undo-and-rewriting/9-1-linear-and-non-linear-history.md)), protecting branches (Module [8](../m08-teams-organizations-and-projects/README.md)), or pushing rewritten history (Lesson [9.7](../m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md)).

## 1 · The idea

A library can shelve new books in three ways. It can put the whole delivery box on the shelf as it came, with the box's label. It can unpack the box and shelve every book one after another. Or it can bind the whole delivery into one volume. None is wrong. But if every librarian picks their own way, nobody finds anything. The library needs **one rule**. So does a team.

The three lessons before this one are the three ways, and GitHub has a button for each. When a pull request is merged, the repository's settings decide which of these exist:

- **Create a merge commit** (Lesson 4.1). All the commits of the branch stay, and a merge commit joins them to the main line. The history is **non-linear**: it has side lines.
- **Squash and merge** (Lesson 4.3). The branch becomes one commit on the main line. The history is **linear** (a straight line), with one commit per pull request.
- **Rebase and merge** (Lesson 4.2). Each commit of the branch is replayed on top of the main line, with no merge commit. The history is linear, with every commit kept. The replayed commits get new IDs, so the commits on the pull request branch and the ones on `main` are not the same objects.

A **linear history** reads like a list and is simple to bisect. A **non-linear history** records faithfully how the work happened and keeps related commits grouped. Lesson 9.1 compares them in depth.

| | Merge commit | Squash and merge | Rebase and merge |
|---|---|---|---|
| Main line looks like | side lines joined by merge commits | one straight line | one straight line |
| Small commits of the branch | kept, grouped | folded into one | kept |
| Commits on `main` | same IDs as on the branch | one new commit | new IDs (replayed) |
| Messy branch history ("wip", "fix") | stays visible | hidden | stays visible, so needs tidy commits |
| Undo a whole pull request | revert the merge commit | revert one commit | revert several commits |
| Fits when | you value the true story and grouping | each pull request is one change and branch commits are rough | branch commits are already clean and meaningful |
| Cost | busier graph | detail lost; branch looks "unmerged" locally | loses the grouping; IDs change |

**Where to set it.** In the repository on GitHub, **Settings**, then **General**, then the **Pull Requests** area: each of the three methods can be allowed or not (at least one must stay on), and there is a choice of how the default commit message is built. As of December 2026, the interface lets a repository owner or an administrator allow any combination. If a repository allows only one method, nobody has to decide each time. If it allows several, the team should still agree which one is normal.

**The local side: `pull.rebase`.** The team's choice also reaches laptops. When you run `git pull` and both your branch and the remote have new commits, Git must either merge or rebase. Recent Git versions stop and tell you to choose. Choose once, for all repositories on your machine:

```bash
git config --global pull.rebase true
```

With `true`, `git pull` rebases your local commits on top of the fetched ones. That keeps your branch linear and avoids merge commits that only say "Merge branch 'main' of ..." (see Lesson [3.3](../m03-remotes/3-3-pushing-and-pulling.md)). The other common choice is `git config --global pull.ff only`, which pulls only when it can fast-forward and otherwise stops, so you decide by hand. A setting is a personal default; the playbook is where the team writes down which one everybody uses. The golden rule from Lesson 4.2 still holds: rebasing is for your own commits.

**Who may rebase what.** Write it down. A frequent, simple rule: you may rebase your own branch until it is shared in a pull request that others have started to review; nobody rebases `main` or a branch somebody else works on.

## 2 · Why it matters

- **One rule beats three habits.** A history where every pull request was merged differently is hard to read and hard to undo.
- **The choice is cheap to make now and expensive to change later.** Old commits keep their shape; only new merges follow the new rule.
- **It decides what "undo" means.** Reverting a pull request is one commit with squash or merge commits, and several with rebase.
- **Settings turn a rule into a default.** The repository settings and `pull.rebase` make the right thing the easy thing.

## 3 · Try it

Twenty minutes. Build a fresh practice repository, then merge the same branch three ways, each on its own branch of `main`:

```bash
bash ~/git-github-course/practice/m04-diverged.sh strategy-compare
cd ~/git-practice/strategy-compare
```

1. A merge commit:

```bash
git switch -c try-merge main
git merge --no-edit parking
```

2. A squash:

```bash
git switch -c try-squash main
git merge --squash parking
git commit -m "Add parking info and tip"
```

3. A rebase. Rebase a copy of `parking` onto `main`:

```bash
git switch -c try-rebase parking
git rebase main
```

4. Compare the three main lines:

```bash
git log --oneline --graph try-merge
git log --oneline --graph try-squash
git log --oneline --graph try-rebase
```

5. Make your choice for `git pull` in this repository only (so your own machine's settings stay as they are), and read it back:

```bash
git switch main
git config pull.rebase true
git config --get pull.rebase
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 4.6`. It looks at `~/git-practice/strategy-compare`: that `try-merge` has a merge commit, that `try-squash` has one new commit and no merge commit, that `try-rebase` is a straight line on top of `main`, and that `pull.rebase` is set to `true` here.

**What you should see:** (1) `Merge made by the 'ort' strategy.` and `parking.md | 2 ++`. The message of the merge commit is `Merge branch 'parking' into try-merge`. (2) `Squash commit -- not updating HEAD`, then `[try-squash <id>] Add parking info and tip`. (3) `Successfully rebased and updated refs/heads/try-rebase.` (4) `try-merge` shows the merge commit with two lines below it: your two parking commits on one side, `Add lunch time` on the other. `try-squash` shows one straight line with `Add parking info and tip` on top. `try-rebase` shows one straight line with `Add parking tip` and `Add parking info` on top of `Add lunch time`. (5) No output from the first command; `true` from the second.

## 4 · In your repo

Read-only commands first.

```bash
git config --get pull.rebase
git config --get pull.ff
git log --oneline --graph -30
git log --oneline --merges -10
```

- Which way were the last ten pull requests merged: merge commits, one commit each, or a straight line of many commits? The graph shows it.
- If your repository is on GitHub, open **Settings**, then **General**, then the **Pull Requests** area, and read which methods are allowed. Look only; changing it affects everyone, so agree first.
- Ask two colleagues what `git config --get pull.rebase` prints on their machine. If the answers differ, that is one more reason to write the rule down.

Questions to bring to the team:

- Which method is our normal one, and which methods does the repository allow? Is the answer the same?
- What is the default for `git pull` on every laptop, and who explains it to newcomers?
- Who may rebase what, and who may cherry-pick (Lesson [4.5](4-5-cherry-picking.md))?

## 5 · Check yourself

1. Name the three ways to merge a pull request on GitHub. **A merge commit, squash and merge, and rebase and merge.**
2. Which of them keep the branch's separate commits? **The merge commit and rebase and merge; squash folds them into one.**
3. Which of them make a linear history? **Squash and merge and rebase and merge.**
4. What does `git config --global pull.rebase true` do? **`git pull` replays your local commits on top of the fetched ones instead of making a merge commit.**
5. Where do you decide which merge methods are allowed? **In the repository's Settings on GitHub, General, the Pull Requests area.**

## 6 · Playbook note

In section 4 of your team Git playbook, write the rule in one sentence: "Pull requests are merged by <method>; everyone sets `pull.rebase` to <value>." Mark it decided, guess (?) or open, and note who to ask if it is open. The [merge strategy decision sheet](../../kit/merge-strategy.md) holds the whole set of answers.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About pull request merges" and "Configuring pull request merges" (the repository's merge method settings).
- Git documentation: `git-pull` and `git-config` (`pull.rebase`, `pull.ff`) manual pages.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 5, "Distributed Git".
- roadmap.sh, "Git and GitHub": topic names "Merge strategies" and "Rebase" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A library can shelve new books in three ways. Put the whole delivery box on the shelf with its label. Unpack the box and shelve every book in order. Or bind the whole delivery into one volume. None of them is wrong. But if every librarian picks their own way, nobody finds anything. The library needs one rule. So does your team.

The last three lessons were these three ways, and GitHub has a button for each.

[ pause ]

Create a merge commit. All the branch's commits stay, joined to the main line by a merge commit. The history has side lines.

Squash and merge. The branch becomes one commit. A straight line, one commit per pull request.

Rebase and merge. Each commit is replayed on the main line, no merge commit. A straight line, every commit kept, but with new IDs.

The cost of each is in the table in the lesson. Merge commits give a busier graph. Squash loses the small steps. Rebase needs clean commits, and loses the grouping.

[ pause ]

Where do you set it? In the repository on GitHub: Settings, General, and the Pull Requests area. You can allow any of the three. If only one is allowed, nobody has to decide each time.

And there's a local side. When you git pull and both sides have new commits, Git must merge or rebase. Choose once: git config dash dash global pull dot rebase true. Your own commits are replayed on top of the fetched ones. No "merge branch main of origin" noise.

Then write down who may rebase what. A simple rule: your own branch, until others review it. Nobody rebases main.

Try it in the practice repo: merge the same branch three ways, compare the three graphs, and set pull dot rebase.

</details>
