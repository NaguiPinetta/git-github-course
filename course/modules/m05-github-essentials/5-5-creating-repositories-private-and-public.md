# Lesson 5.5 · Creating repositories: private and public

**Covers:** creating a repository on GitHub and what each option on the form means (owner, name, description, visibility, README, `.gitignore` template, license); template repositories; connecting an existing local repository to a new GitHub repository with `git remote add origin` and `git push -u origin main`; creating the course sandbox `practice-sandbox`; changing visibility later and what that exposes. **Does not cover:** managing remotes in general (Lesson [3.2](../m03-remotes/3-2-managing-remotes.md)), pushing and pulling day to day (Lesson [3.3](../m03-remotes/3-3-pushing-and-pulling.md)), writing a good README (Lesson [5.6](5-6-the-project-readme.md)), issue and pull request templates (Module [6](../m06-collaborating-on-github/6-2-issues.md)) or branch protection and access (Module [8](../m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)).

## 1 · The idea

A repository on your computer is a notebook on your desk. A repository on GitHub is a copy of it on a shared shelf that you choose to open to others. Creating one is a short form, but each choice on it has consequences.

**The create form** (the new repository page, reached from the plus menu on any GitHub page) asks for:

- **Owner**: your personal account, or an organization you may create repositories in. The repository's address is `github.com/<owner>/<name>`.
- **Name**: short, lower case, words joined with hyphens, for example `practice-sandbox`. It becomes part of every address, so choose it as you would a folder name you will keep.
- **Description**: one line shown in search results and at the top of the page.
- **Visibility**: **public** means anyone on the internet can see and copy the code. **Private** means only you and the people you add. Organizations may also offer **internal**, visible to members of the company but not the world, depending on the plan (as of December 2026).
- **README**: a starting file for the front page. Optional.
- **`.gitignore` template**: a starting ignore file for a language or tool (Lesson [1.4](../m01-repository-basics/1-4-ignoring-files-with-gitignore.md)). Optional.
- **License**: the terms under which others may use your code (Lesson 5.6). A private repository needs none; a public one without a license is visible but gives others no clear right to reuse it.

**Starting from nothing or from something.** There are two cases.

- **New project:** tick the README (and maybe the other two) and clone the result.
- **Existing local repository:** create the GitHub repository **empty**, with none of the three options. If GitHub makes its own first commit and you already have one, the two histories do not match and your first push is refused. An empty repository shows a page of instructions.

**Template repositories.** A repository can be marked as a **template**. Others (or your team) then press a "use this template" button to get a new repository with the same files but a fresh history. Teams use them to start every new project with the same README, `.gitignore`, CI and folder layout. Module 6 uses the same idea for issue and pull request templates.

**Connecting your local repository.** Two commands do the job. The first gives the GitHub address a name, and by convention that name is **origin**. The second sends your `main` branch there and remembers the link.

```bash
git remote add origin https://github.com/<your-username>/practice-sandbox.git
git push -u origin main
```

`-u` (short for `--set-upstream`) records that your local `main` follows `origin/main`, so later a plain `git push` or `git pull` knows where to go (Lesson [3.5](../m03-remotes/3-5-tracking-branches-and-staying-in-sync.md)). The SSH address `git@github.com:<your-username>/practice-sandbox.git` works the same way, if you set up a key in Lesson [5.1](5-1-your-github-account.md). If your local branch is not called `main`, rename it first with `git branch -M main` (Lesson [2.3](../m02-branches/2-3-renaming-and-deleting-branches.md)).

**Changing visibility later.** It is in the repository's Settings, in a section for risky changes, and GitHub asks you to confirm.

- **Private to public** shows the **entire history**, not only today's files. Every old commit, every deleted file and any secret that was ever committed becomes readable. Check the history before you do it, and rotate any secret that was ever in it.
- **Public to private** hides the repository from new visitors, but copies already made by others, and anything search engines or archives stored, may remain. The effect on existing forks and on features of the plan is detailed in a warning GitHub shows you; read it.
- Making a repository public is a team decision at work, not a personal one.

## 2 · Why it matters

- **Visibility is the main safety setting.** One wrong click on a work repository publishes company code to everyone.
- **An empty repository avoids the most common first push error.** "Rejected" on the first push usually means GitHub already had a commit.
- **The same two commands connect any project.** Once you know them you can publish anything you have built locally.
- **Templates save every new project from starting from scratch,** and keep teams consistent.

## 3 · Try it

Twenty minutes. Part of this happens on GitHub, in your own account, with the sandbox, never a work repository.

1. Make the local repository with a README, and bring in the file from Lesson [5.3](5-3-markdown-on-github.md):

```bash
cd ~/git-practice
mkdir practice-sandbox
cd practice-sandbox
git init
cat > README.md <<'EOF'
# practice-sandbox

My sandbox for the Git and GitHub course. Nothing here matters.
EOF
git add README.md
git commit -m "Add README"
cp ../markdown-lab/cheatsheet.md .
git add cheatsheet.md
git commit -m "Add Markdown cheat sheet"
```

2. **On GitHub, in your browser:** open the new repository page. Name it `practice-sandbox`, add a short description, choose **private**, and leave the README, `.gitignore` and license options **off**. Create it. Copy the HTTPS address (or the SSH address, if you use SSH) from the instructions page.
3. Connect and push. Replace the address with yours:

```bash
git remote add origin https://github.com/<your-username>/practice-sandbox.git
git remote -v
git push -u origin main
```

4. Look at the result on your computer:

```bash
git branch -vv
git status -sb
```

5. **On GitHub:** refresh the repository page. Open `cheatsheet.md` and compare GitHub's rendering with your preview.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 5.5`. It reads only the settings in `~/git-practice/practice-sandbox`, never the network: `origin` has a GitHub address ending in `/practice-sandbox` (or `.git`), the branch follows `origin/main`, and a remote-tracking `origin/main` exists, which means the push went through.

**What you should see:** (3) `git remote -v` shows two lines, `origin` with your address, one marked `(fetch)` and one `(push)`. The push prints counting and writing lines, then `* [new branch]      main -> main` and `branch 'main' set up to track 'origin/main'.` (4) `* main ff4ffe2 [origin/main] Add Markdown cheat sheet` (your code differs) and `## main...origin/main`, with nothing about ahead or behind. (5) The README appears below the file list; the cheat sheet shows headings, a table, task boxes and a coloured note.

If the push fails: "Authentication failed" means your sign-in is not set up (Lesson 5.1); "Repository not found" usually means a typo in the user name or repository name; "rejected" means GitHub already has a commit, so the repository was not created empty (Lesson 3.3 explains the way out).

## 4 · In your repo

Read only. Do not create, publish or change anything at work from this lesson without agreement.

- Open your work repository's Settings area and look at its visibility. Is it what you expect?
- Run `git remote -v` and `git log --oneline | wc -l`. How much history would a visibility change reveal?
- Does your team have a template repository for new projects?

Questions to bring to the team:

- Who may create repositories, and under which owner (personal account or organization)?
- What visibility is the default, and who decides to make something public?
- Should new repositories start from a template?

## 5 · Check yourself

1. Which GitHub option decides who can see a repository? **Visibility: public, private or, in organizations, internal.**
2. Why create the GitHub repository empty when you already have a local one? **A first commit made by GitHub would not match your history, and your first push would be refused.**
3. What does `-u` do in `git push -u origin main`? **It records that your local `main` follows `origin/main`, so later pushes and pulls know where to go.**
4. What does making a private repository public expose? **Its entire history, including old commits and any secret ever committed.**
5. What is a template repository for? **Starting new repositories with the same files and structure, with a fresh history.**

## 6 · Playbook note

In section 5 of your team Git playbook, add a row "Repository visibility and owner": who may create repositories, where, and whether public is allowed without approval. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Creating a new repository", "Creating a repository from a template", "Setting repository visibility" and "Adding locally hosted code to GitHub" (check the current pages).
- Git documentation: `git-remote` and `git-push` manual pages.
- roadmap.sh, "Git and GitHub": topic names for creating repositories and visibility (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A repository on your computer is a notebook on your desk. A repository on GitHub is a copy on a shared shelf that you decide to open to others.

The create form has a few choices, and each has a consequence.

Owner: your account, or an organization. Name: short, lower case, hyphens. It lands in every address. Description: one line.

Visibility. Public means anyone on the internet can see and copy it. Private means only you and the people you add. Organizations can also offer internal, visible to the company only.

Then three optional extras. A README. A gitignore template. A license.

[ pause ]

If you already have a local repository, create the GitHub one empty. Tick nothing. If GitHub makes its own first commit, your histories don't match, and your first push is refused.

Then two commands. Git remote add origin, and the address. That gives the address a name. Origin is the usual one. And git push dash u origin main. That sends your main branch, and the dash u remembers the link, so later a plain git push knows where to go.

[ pause ]

Visibility can change later, in Settings. Going from private to public shows the entire history. Every old commit, every deleted file, every secret that was ever committed. Check first. Going from public to private hides it from new visitors, but copies and archives may remain.

At work, going public is a team decision, never a personal one.

Try it now. Make the practice sandbox, private, empty. Connect it, push, and look at your cheat sheet on GitHub.

[ pause ]

And a note about names. Choose the repository name as you would choose a folder name you will keep for years. Renaming is possible, and GitHub forwards old addresses for a while, but links in documents and scripts can still break. At work, ask whether your team has a naming pattern, and whether there is a template repository you should start from, before you create anything. A small question now avoids a messy move later.

</details>
