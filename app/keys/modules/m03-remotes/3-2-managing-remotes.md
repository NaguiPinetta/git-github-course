# Key points · 3.2 Managing remotes

## What this lesson covers
at: reading the list of remotes with `git remote -v`
Read the list with `git remote -v`, add, rename, re-point and remove remotes, and learn the names `origin` and `upstream`.

## Address book
at: Think of the address book on your phone.
Each contact is a short name plus a number. Change the number once and the name keeps working. Remotes work the same way.

## A remote is a name for an address
at: A Git **remote** is a contact entry
A **remote** is a short name for the address of another repository. `origin` is the name Git gave to where you cloned from. Commands such as `git push origin main` look the name up.

## Reading the list
at: The first prints only the names.
`git remote` lists names; `git remote -v` adds addresses, each shown for `(fetch)` (receiving) and `(push)` (sending), usually the same.

## One address only
at: To print one address and nothing else
`git remote get-url <name>` prints just the address, handy in scripts.

## Changing the list
at: The five commands that change the list
`add <name> <address>`, `rename <old> <new>`, `set-url <name> <address>`, `remove <name>` and `show <name>`. `remove` deletes only the entry in your clone, never the other repository.

## Origin and upstream
at: Your copy and the original.
With a copy of someone else's project, keep `origin` for your copy and `upstream` for the original. On GitHub this copy is a **fork** (Lesson 6.1). `upstream` is a convention.

## Remotes are per clone
at: A remote entry is stored in the repository's own settings file
Remotes live in `.git/config`, so each clone has its own list. Adding one changes nothing for colleagues.

## Secrets in addresses
at: A remote that holds a secret in its address
A token inside an HTTPS address sits in plain text in `.git/config`. Use SSH or a credential helper, and check `git remote -v` before sharing your screen.

## Why it matters
at: `git remote -v` answers "if I push, to which address?" before you do it.
You see where a push goes before you push. `set-url` fixes a moved repository at once, two remotes keep copy and original apart, and `remove` is safe.

## In your repo
at: Open a terminal in your repository at work. These commands only read.
Run `git remote -v`. Look for tokens in addresses and check `origin` is the team's repository. Agree with your team before changing where `origin` points.
