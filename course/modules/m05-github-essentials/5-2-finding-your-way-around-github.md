# Lesson 5.2 · Finding your way around GitHub

**Covers:** the dashboard (your home page on GitHub); the tabs of a repository page (Code, Issues, Pull requests, Actions, Projects, Wiki, Security, Insights, Settings); the file browser, the history view and the blame view; the lists of branches and tags; searching and keyboard shortcuts; notifications and watching a repository. **Does not cover:** writing issues and pull requests (Module [6](../m06-collaborating-on-github/6-2-issues.md)), Actions (Module [11](../m11-github-actions/11-1-workflows-and-yaml-syntax.md)), Projects (Lesson [8.4](../m08-teams-organizations-and-projects/8-4-planning-with-github-projects.md)) or repository settings in depth (Lesson [5.5](5-5-creating-repositories-private-and-public.md) and Module [8](../m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)).

## 1 · The idea

Think of a large building with a lobby. The lobby tells you what is going on today. Each room behind it has a sign on the door. GitHub is laid out the same way.

**The dashboard** is the lobby: the page you see after signing in. It shows recent activity from the repositories and people you follow, and a list of your own repositories and teams. It changes shape from time to time, so treat it as a place to look, not a tool to learn by heart.

**A repository page** is a room. Its address has the shape `github.com/<owner>/<repository>`, and a row of **tabs** under the name leads to its parts. As of December 2026 the usual tabs are:

- **Code**: the files, the README and the latest commit. This is the tab you land on.
- **Issues**: reports, questions and tasks (Lesson [6.2](../m06-collaborating-on-github/6-2-issues.md)).
- **Pull requests**: proposed changes waiting for review (Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md)).
- **Actions**: automatic jobs that run when something happens, such as tests (Module [11](../m11-github-actions/11-1-workflows-and-yaml-syntax.md)).
- **Projects**: boards that plan work (Lesson [8.4](../m08-teams-organizations-and-projects/8-4-planning-with-github-projects.md)).
- **Wiki**: pages of documentation kept beside the code (Lesson [7.7](../m07-team-practices/7-7-wikis-and-citation-files.md)).
- **Security**: alerts and reporting rules (Lesson [14.1](../m14-more-github-features/14-1-security-features.md)).
- **Insights**: charts of activity and contributors.
- **Settings**: the controls, shown only to people who may change them.

Which tabs you see depends on your permissions and on what the owner has switched on. A tab that is missing is not always an error: it may be off, or reserved for people with more access.

**The file browser.** On the Code tab, click a folder to open it and a file to read it. Above the list is a **branch picker**: it shows which branch you are viewing and lets you switch, or open the list of all **branches** and **tags**. Everything you see is the state of that branch's latest commit.

**Two views of one file.** Open any file and look for its history and blame options.

- **History** lists the commits that changed the file, the web version of `git log -- <file>` (Lesson [1.5](../m01-repository-basics/1-5-viewing-history.md)).
- **Blame** shows each line next to the commit that last changed it, the web version of `git blame <file>`. The name is unfriendly; the purpose is to find out why a line is there and whom to ask, not to find a culprit.

**Search and shortcuts.** A search box near the top finds repositories, code, issues and people. Inside a repository, a search limited to that repository is usually offered. GitHub also has keyboard shortcuts. Try pressing `?` on any page: a list of the shortcuts for that page appears. Two you may meet are a key that jumps to a file finder inside a repository and a key that opens the repository in a web editor. Check the list on your screen rather than trust a printed one.

**Notifications and watching.** GitHub tells you when something concerns you, such as a mention or a review request, in a notification inbox and, if you want, by email. A **watch** setting on each repository decides how much you hear: everything, only things you take part in, or nothing. Watching every busy repository fills your inbox quickly. Choose your settings on purpose.

## 2 · Why it matters

- **Most questions about a project are answered by one tab.** Knowing where Issues, Pull requests and Actions live saves you from asking.
- **History and blame show why code looks the way it does,** without installing anything.
- **Notification settings decide whether GitHub helps or drowns you.** Teams that never tuned them end up ignoring all of it.
- **A missing tab or button is information.** It usually means a permission or a switch, and tells you whom to ask.

## 3 · Try it

Fifteen minutes in your browser, and one command on your computer. You do not need your own repository yet. Use a large public repository such as the Git project's own at `github.com/git/git`, or any public repository you like.

1. Open the repository page. Name the tabs you can see. Which ones from the list above are missing or extra?
2. On the Code tab, open the branch picker. Find the list of branches and the list of tags. Switch to a tag and note what changes on the page.
3. Open a folder, then a file. Open its history and read the newest three entries. Then open its blame view and find the line that was changed most recently.
4. Press `?` and read the shortcut list. Close it.
5. Use the search box to search that repository for a word you know appears in it.
6. Open your own notification settings and your own watching settings. Decide what you want: for example, email for mentions only.
7. On your computer, see the same ideas for a file in your practice repository:

```bash
cd ~/git-practice/first-repo
git blame notes.md
git log --oneline -- notes.md
```

**What you should see:** (1) Code, Issues, Pull requests, Actions and so on; one or two tabs may be off. (2) The page shows the files as they were at that tag. (3) A list of commits with dates and authors; the blame view shows a commit message and author beside each block of lines. (4) A short pop-up list of keys. (5) Results grouped by kind, such as code or issues. (6) Settings pages you can change; nothing to compare. (7) For two commits in `notes.md`, `git blame` prints one line per line of the file, each starting with a short commit code, your name, a date and the line number, for example `2233820a (Practice Person 2026-12-14 12:53:10 +0100 2) - Stand-up at 9:30`; the first line starts with `^` because it comes from the first commit. `git log` lists two commits, newest first. Your codes and dates will differ.

This lesson has no automatic check, because the work happens on GitHub's website. Use the Check yourself questions below.

## 4 · In your repo

Open your work repository on GitHub in the browser. This only reads.

- Which tabs are on, and which are off? Which of them does your team actually use?
- Open the history of the README and find who last changed it and why.
- Open the Branches and Tags lists. Do names look tidy or messy?
- Check your watching setting for this repository.

Questions to bring to the team:

- Which tabs do we use daily, and which can we ignore?
- Who should watch this repository, and at what level?

## 5 · Check yourself

1. Which tab shows the files of a repository? **Code.**
2. What does the blame view show? **Each line of a file next to the commit that last changed it.**
3. A teammate says the Settings tab is missing. What is the likely reason? **Their access level does not allow changing settings.**
4. What does pressing `?` do on a GitHub page? **It shows the keyboard shortcuts for that page.**
5. How do you stop getting a notification for every comment in a repository? **Change your watch setting for it, for example to participating only.**

## 6 · Playbook note

In section 5 of your team Git playbook, add a row "Notifications": what level people should watch the main repository at, and where urgent GitHub mentions should be handled. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About repositories", "About notifications" and "Viewing and managing your notifications" (check the current pages).
- Git documentation: `git-blame` and `git-log` manual pages.
- roadmap.sh, "Git and GitHub": topic names for the repository page and notifications (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a big building. There's a lobby, and behind it, rooms with signs on the doors. GitHub is laid out like that.

The lobby is your dashboard. It shows recent activity from the repositories and people you follow. It changes shape now and then, so use it as a place to look.

A repository is a room. Its address is github dot com, slash the owner, slash the repository name. Under the name there's a row of tabs.

Code is where you land. The files, the README, the latest commit. Issues holds reports and tasks. Pull requests holds proposed changes. Actions runs automatic jobs. Projects plans the work. Wiki keeps documentation. Security, Insights, and, only if you have the access, Settings.

[ pause ]

A missing tab is information. It might be switched off, or it might need more permission. Ask the owner.

On the Code tab, the branch picker shows which branch you are looking at, and lets you open the lists of branches and tags.

Open a file and you get two views. History lists the commits that touched the file. That's git log for one file. Blame shows each line next to the commit that last changed it. It's an unfriendly name for a friendly question: why is this line here, and who can tell me?

[ pause ]

Try pressing the question mark key on any GitHub page. A list of keyboard shortcuts appears for that page.

Last, notifications. GitHub can tell you about mentions and review requests. The watch setting on each repository decides how much you hear. Everything, only what you take part in, or nothing. Watch everything on a busy project and your inbox is useless in a week.

Try it now. Open any public repository, find its tags, read a file's history, then open your own notification settings and choose on purpose.

[ pause ]

One last tip. When you join a new project, spend ten minutes reading before you touch anything. Read the README. Open the Issues tab to see what people are asking for. Look at the last few pull requests to see how reviews go. Check the Actions tab to see whether tests are passing. Those four stops tell you more about a team than any meeting. And if a tab is empty, that is an answer too.

</details>
