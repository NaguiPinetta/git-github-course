# Key points · 0.2 Git, other version control systems, and GitHub

## What this lesson covers
at: the two designs of version control, centralized and distributed
**Centralized vs distributed** systems, a fair look at Git, Subversion, Mercurial and Perforce, and the difference between **Git** (a program) and **GitHub** (a host).

## Library or bookshop
at: In a **centralized** system there is one library.
**Centralized**: the full history sits on one server; you check out files and bring changes back, usually needing the server to save or read history.

## A copy of everything
at: In a **distributed** system everyone owns a copy
**Distributed**: a **clone** brings every version, so you can read history and save versions with no network, and exchange copies when you choose.

## Git, Subversion, Mercurial, Perforce
at: **Git** is distributed. Linus Torvalds started it in 2005
- **Git**: distributed, free, the common choice for software.
- **Subversion**: centralized, simple, folder-level access.
- **Mercurial**: distributed, tidy commands, used less today.
- **Perforce**: centralized, for huge repos and big binaries.

## Trade-offs
at: None of these is "wrong". They make different trade-offs.
No tool is wrong. The course teaches Git because most teams use it, and snapshot, history and branch ideas carry over to the others.

## Git is not GitHub
at: **Git** is a program that runs on your computer.
**Git** runs on your computer, needs no account and no internet, and keeps history in a hidden folder.

## What GitHub adds
at: **GitHub** is a website and service that stores Git repositories online.
**GitHub** stores repositories online and adds sharing, **pull requests**, **issues**, **GitHub Actions** and permissions. Git itself has none of these.

## Other hosts
at: Other companies offer the same kind of service
GitLab, Bitbucket and others hold Git repositories too; names differ (GitLab says "merge request"). A repository on a host is a **remote**, so the project has two homes.

## Reusing the course
at: As of December 2026, GitHub is the most widely used host
This course uses GitHub. On another host, the Git lessons apply unchanged and the hosting lessons apply in idea, not in every button.

## Why it matters
at: You will not blame the wrong tool.
Know whether Git or the host is at fault, talk fairly about tools, move a repository between hosts with its history, and know which lessons to translate.

## In your repo
at: Still no terminal needed.
Find the tool: a `.git` folder means Git, `.svn` Subversion, `.hg` Mercurial. Find the host from the address: host, then owner, then repository.
