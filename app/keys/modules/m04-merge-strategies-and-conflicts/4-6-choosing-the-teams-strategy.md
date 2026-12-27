# Key points · 4.6 Choosing the team's strategy

## What this lesson covers
at: the three ways a pull request can be merged on GitHub
Merge commit, squash and merge, rebase and merge; linear and non-linear history; `pull.rebase`; a decision table.

## One rule
at: A library can shelve new books in three ways.
Three ways to shelve, none wrong, but a library needs **one rule**. So does a team.

## Settings choose
at: The three lessons before this one are the three ways
GitHub has a button for each way, and the repository's settings decide which exist.

## Merge commit
at: All the commits of the branch stay
**Create a merge commit**: all commits stay, joined by a merge commit. Non-linear history.

## Squash and rebase
at: The branch becomes one commit on the main line.
**Squash and merge**: one commit per pull request, linear. **Rebase and merge**: every commit replayed, linear, with new IDs.

## Linear or not
at: A **linear history** reads like a list
Linear history reads like a list and bisects easily. Non-linear records how work happened and keeps commits grouped. Lesson 9.1 compares them.

## The table
at: Small commits of the branch
Compare the three methods by shape, kept commits, IDs, undo and cost before choosing.

## Where to set it
at: In the repository on GitHub, **Settings**
Settings, General, Pull Requests area: allow any combination (at least one on). Even then, agree which one is normal.

## pull.rebase
at: The local side: `pull.rebase`
`git config --global pull.rebase true` makes `git pull` replay your commits on the fetched ones. `pull.ff only` is the cautious alternative.

## Who rebases
at: With `true`, `git pull` rebases your local commits
Keep your branch linear, but rebase only your own commits. Write down **who may rebase what**.

## Why it matters
at: One rule beats three habits.
One rule beats three habits; the choice is cheap now and costly later; it decides what undo means; settings make it the default.

## In your repo
at: Which way were the last ten pull requests merged
Read how recent pull requests were merged and which methods are allowed. Compare `pull.rebase` across machines. Agree before changing settings.
