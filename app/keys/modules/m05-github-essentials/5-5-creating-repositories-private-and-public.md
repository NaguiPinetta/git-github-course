# Key points · 5.5 Creating repositories: private and public

## What this lesson covers
at: creating a repository on GitHub and what each option
The create form, templates, connecting a local repository with `git remote add origin` and `git push -u origin main`, and changing visibility later.

## A shared shelf
at: A repository on your computer is a notebook on your desk
A GitHub repository is a copy on a shared shelf that you choose to open to others. Each choice on the form has consequences.

## The create form
at: The create form (the new repository page
Reached from the plus menu on any GitHub page. It asks for owner, name, description, visibility and three optional extras.

## Owner and name
at: Owner: your personal account, or an organization
The address is `github.com/<owner>/<name>`. Use a short lower-case name with hyphens.

## Visibility
at: Visibility: public means anyone on the internet
**Public**: anyone can see it. **Private**: only people you add. **Internal**: company members, in organizations that offer it.

## Optional extras
at: README: a starting file for the front page
A README, a `.gitignore` template and a license are all optional. Without a license, a public repository gives others no clear right to reuse it.

## Empty or not
at: Existing local repository: create the GitHub repository empty
For an existing local repository tick nothing. A first commit made by GitHub would not match yours and your first push would be refused.

## Templates
at: A repository can be marked as a template
A **template** gives new repositories the same files with a fresh history.

## Connect and push
at: Two commands do the job
`git remote add origin <address>` names the address. `git push -u origin main` sends `main` there.

## What -u does
at: records that your local main follows origin/main
`-u` makes local `main` follow `origin/main`, so a plain `git push` or `git pull` knows where to go.

## Changing visibility
at: It is in the repository's Settings, in a section for risky changes
Visibility is changed in Settings, with a confirmation. At work, it is a team decision.

## Private to public
at: Private to public shows the entire history
Every old commit, deleted file and any secret ever committed becomes readable. Check first, and rotate any secret.

## Public to private
at: Public to private hides the repository
New visitors cannot see it, but copies and archives may remain. Read GitHub's warning about forks.

## Why it matters
at: Visibility is the main safety setting
One wrong click can publish company code. An empty repository avoids the usual first push error.

## In your repo
at: Read only. Do not create, publish or change anything
Check your work repository's visibility and how much history a change would reveal. Do not change anything without agreement.
