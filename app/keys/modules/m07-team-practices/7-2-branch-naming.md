# Key points · 7.2 Branch naming

## What this lesson covers
at: the names Git itself accepts and rejects
What **Git accepts** as a branch name, a **team pattern** (type, issue number, description), lower case and hyphens, and why `feature` blocks `feature/login`.

## Labels on boxes
at: Think of labelling boxes in a shared storeroom.
A branch name is a **label**. It appears in `git branch`, pull request titles and GitHub lists. A shared pattern keeps them readable.

## Git's own limits
at: Git refuses some names, because a branch is stored as a path
No spaces, none of `~ ^ : ? * [ \`, no `..` or `@{`. No leading `-` or `.`, and no ending `/`, `.` or `.lock`. Ask with `git check-ref-format --branch <name>`.

## Names are folders
at: A slash makes a group:
A slash makes a group, but a name cannot be both a **branch and a group**. With a branch `feature`, Git cannot create `feature/login`. Always use a type prefix.

## The team pattern
at: Git allows far more than a team should use.
`<type>/<issue-number>-<short-description>`, for example `feature/42-opening-hours` or `fix/57-price-typo`.

## The three parts
at: a short, agreed list.
A small list of **types** (feature, fix, chore, docs), an **issue number** that links the work to its reason, and two to four words of description.

## Style
at: Use lower case and hyphens between words.
Use **lower case and hyphens**. Names that differ only in case can collide where the file system ignores case. Keep names short, around 40 to 50 characters.

## Names with people
at: Some teams put a person's name first
A person's name first shows the owner but not the kind of work. Either style works; **write the choice down**.

## Why it matters
at: A name that follows the pattern explains the branch.
A good name explains the work, lets tools label or check branches, avoids collisions, and makes `git branch --list "fix/*"` useful.

## In your repo
at: Read the names your team really uses.
Run `git branch --all` and count the styles. Look for names like `test` or `wip`. Agree on types and whether every name needs an issue number.
