# Lesson 0.2 · Git, other version control systems, and GitHub

**Covers:** the two designs of version control, centralized and distributed; Git, Subversion, Mercurial and Perforce named fairly; the difference between Git (a program on your computer) and GitHub (a hosting service), and how GitHub relates to GitLab, Bitbucket and other hosts. **Does not cover:** installing Git (Lesson [0.3](0-3-installing-and-configuring-git.md)), how repositories are stored (Lesson [1.1](../m01-repository-basics/1-1-what-a-repository-is.md)), working with remotes (Module 3), or the GitHub website itself (Module 5).

## 1 · The idea

Lesson [0.1](0-1-what-version-control-is.md) said what version control does. There are several tools that do it. They fall into two designs, and the difference is easiest to see with a library and a bookshop.

In a **centralized** system there is one library. The full history lives on one server. You borrow the files you need (a **checkout**), work on them, and bring your changes back to the server. To read the history, or to save a version, you usually need to reach the server.

In a **distributed** system everyone owns a copy of the whole bookshelf. When you copy a project (a **clone**), you receive every version ever saved, not only the latest files. You can read history, save versions and try ideas with no network at all. Copies are then exchanged between people when they choose.

The tools you are most likely to meet:

- **Git** is distributed. Linus Torvalds started it in 2005 to manage the Linux kernel, and it is now by far the most common choice for software projects. It is free and open source.
- **Subversion** (SVN) is centralized. It is simpler to learn at the start, lets you give people access to single folders, and handles large binary files without fuss. Many companies still run it, often for older projects.
- **Mercurial** is distributed, like Git, and is known for a clean, consistent set of commands. It is used less today, and several hosting services have dropped support for it, so check before you pick it for a new project.
- **Perforce** (Helix Core) is centralized and built for very large repositories and large binary files, such as game assets and design files. It is common in game development and chip design.

None of these is "wrong". They make different trade-offs. This course teaches Git because it is the tool most teams use, and because a Git skill transfers easily: the ideas of snapshot, history and branch appear in all of them.

Now the confusion that costs most beginners a week. **Git is not GitHub.**

- **Git** is a program that runs on your computer. It keeps the history of your project in a hidden folder. It works with no account and no internet.
- **GitHub** is a website and service that stores Git repositories online. It adds things Git does not have: a place to share a repository with a team, **pull requests** (a way to propose and review a change), **issues** (a task list), automation with **GitHub Actions**, and permissions for who may do what.

Other companies offer the same kind of service: **GitLab**, **Bitbucket**, Azure DevOps, and self-hosted tools such as Gitea or Forgejo. Their names for things differ a little (GitLab calls a pull request a "merge request"), but all of them hold Git repositories, and your local Git works with any of them. A repository that lives on one of these services is called a **remote** (Module 3). The team's repository then has two homes: your computer, and the hosting service.

```
your computer                          the hosting service
(Git program, full history)  <---->    (GitHub, GitLab, Bitbucket ...)
```

As of December 2026, GitHub is the most widely used host, and this course uses it. If your team uses another host, the Git half (Modules 0 to 4, 9, 10 and 13) applies unchanged, and the hosting half (Modules 5 to 8, 11, 12 and 14) applies in idea but not in every button.

## 2 · Why it matters

- **You will not blame the wrong tool.** "Git is down" and "GitHub is down" are different problems. Your local Git keeps working when the website does not.
- **You can choose and talk about tools fairly.** Knowing the trade-offs lets you answer "why not Subversion?" without a slogan.
- **Moving between hosts is possible.** Because the history is Git's, not the host's, a repository can move from one host to another with its history.
- **You know which half of the course your team can reuse.** If your host is not GitHub, you know which lessons to translate.

## 3 · Try it

Ten minutes, with pen and paper. No terminal yet.

1. Draw a centralized system: one box (the server) with three people around it, and an arrow from each person to the server. Under it write what happens if the server is unreachable for a day.
2. Draw a distributed system: three boxes, each labelled "full history", and a fourth box for a hosting service. Write what happens now if the hosting service is unreachable for a day.
3. For each statement, write **Git**, **host** or **both**: (a) keeps the history of a project on your computer; (b) has pull requests; (c) works without an account; (d) can show your repository to your team on a web page; (e) records who made each commit.
4. Read these three web addresses and, for each, write the host, the owner and the repository name (they are made up): `https://github.com/example-org/shop`, `https://gitlab.com/example-team/web/api`, `https://bitbucket.org/sample-co/tools`.
5. Write down which hosting service your team uses for your work repository. If you do not know, write "ask".

**What you should see:** (1) With a server, most work stops: the history is reachable only through it. (2) With full copies, people keep working and saving versions; only sharing with the others waits. (3) (a) Git; (b) host; (c) Git; (d) host; (e) Git. All of (a), (c) and (e) are Git's own work, which is why they still hold when the host is down. (4) `github.com` with owner `example-org` and repository `shop`; `gitlab.com` with owner `example-team` (a group, and `web` is a subgroup) and repository `api`; `bitbucket.org` with owner `sample-co` (Bitbucket calls it a workspace) and repository `tools`. The pattern is host, then owner, then repository. (5) A host name, or "ask": both are fine answers.

## 4 · In your repo

Still no terminal needed. You are finding out two facts about your team's repository.

- **Which tool is it in?** In Lesson 0.1 you looked for a `.git` folder. A `.git` folder means Git. A hidden `.svn` folder (older versions of Subversion put one in every subfolder) means Subversion; `.hg` means Mercurial. Perforce keeps no such folder, so ask.
- **Where is it hosted?** Open the repository's page in your browser, or ask a teammate. Look at the address: the host is the first part, then the owner, then the repository name.

Questions to bring to the team:

- Which host holds our repository, and who owns the account or organization it sits under?
- Is anything important still in another version control system, or on a shared drive with no history?

## 5 · Check yourself

1. What is the main difference between a centralized and a distributed system? **Centralized: the full history lives on one server. Distributed: every copy holds the full history.**
2. Is Git a website? **No. Git is a program on your computer; the website is a host such as GitHub.**
3. Name two other places that host Git repositories besides GitHub. **For example GitLab and Bitbucket.**
4. What do pull requests and issues belong to, Git or the host? **The host. Git itself has neither.**
5. Your hosting service is down for a day. Can you still commit? **Yes. Committing is done by Git on your computer; only sharing with the host waits.**

## 6 · Playbook note

In section 0 of your team Git playbook, write two lines: which version control tool the repository uses, and which host it lives on, with its address. Mark each decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 1, "Getting Started: About Version Control" (local, centralized and distributed systems).
- Git documentation: the `gitglossary` manual page ("clone", "remote repository").
- The Subversion, Mercurial and Perforce (Helix Core) project documentation, for the tool descriptions above.
- roadmap.sh, "Git and GitHub": topic names "Git vs other VCS", "Git vs GitHub" and "Git hosting alternatives" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

There are several tools that do version control. They fall into two designs.

A centralized system is a library. One server holds the whole history. You borrow the files you need, work on them, and bring your changes back. To read the history, or to save a version, you usually need to reach the server.

A distributed system is a bookshelf in every home. When you copy a project, you get every version ever saved, not just the latest files. You can read history, save versions and try ideas with no network at all, and swap copies with other people when you choose.

[ pause ]

Git is distributed. It was started in 2005 to manage the Linux kernel, and it's now the most common choice for software. Subversion is centralized, simpler to start with, and still used in many companies. Mercurial is distributed too, with a clean set of commands, but it's used less today. Perforce is centralized and built for huge repositories and big binary files, like game assets.

None of these is wrong. They make different trade-offs. We teach Git because most teams use it, and the ideas, snapshot, history, branch, carry over to the others.

[ pause ]

Now the mix-up that costs beginners a week. Git is not GitHub.

Git is a program on your computer. It keeps your history in a hidden folder. It needs no account and no internet.

GitHub is a website that stores Git repositories online. It adds what Git doesn't have: sharing with a team, pull requests for reviewing changes, issues, automation, and permissions.

GitLab and Bitbucket do the same kind of job, with different names for some things. Your local Git works with all of them.

So when your host is down, you can still commit. Only sharing waits.

[ pause ]

Try it on paper. Draw both designs, mark what happens when the server is down, and write down which host your team uses. If you don't know, write: ask.

</details>
