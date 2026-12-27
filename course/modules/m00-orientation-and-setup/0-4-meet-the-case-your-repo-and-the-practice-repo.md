# Lesson 0.4 · Meet the case: your repo and the practice repo

**Covers:** the two places you work in this course (a practice area and your real repository at work); creating `~/git-practice`; getting this course's own repository onto your computer at `~/git-github-course`; choosing the work repository, checking you can open it and copying the team playbook in as a plan; how every lesson is laid out (Try it, In your repo, Playbook note). **Does not cover:** what is inside a repository (Lesson [1.1](../m01-repository-basics/1-1-what-a-repository-is.md)), cloning in depth (Lesson [3.1](../m03-remotes/3-1-cloning-a-repository.md)), or signing in to GitHub (Module [5](../m05-github-essentials/5-1-your-github-account.md)).

## 1 · The idea

A driving school has a closed practice ground and the real road. You learn the moves on the practice ground, where a mistake costs nothing, and then you use them on the road, carefully. This course works the same way, with two places.

- **The practice repo** is a folder named `git-practice` in your home folder. Every "Try it" happens there. You can break things, delete things and start again. Nobody else sees it.
- **Your repo** is the real repository your team uses at work. Every "In your repo" step happens there, and the course never invents facts about it: it asks you questions about it instead.

Three folders matter, and it helps to keep them apart:

```
~/git-practice/          your practice area (made in this lesson)
~/git-github-course/     a copy of this course, with practice scripts and the kit
<your work repository>   wherever your team's project lives on your computer
```

Some lessons need a practice repository that is already in a tricky state, for example one with a merge conflict waiting. The course ships small scripts for that in `~/git-github-course/practice/`. Each script builds a new folder inside `~/git-practice/`, never deletes anything and stops if the folder already exists. That is why you need a copy of the course on your computer, even if you read the lessons on the web.

**How a lesson is laid out.** Every lesson follows the same six parts, and three of them matter most:

- The **Try it** part is the practice-repo exercise. Numbered steps, commands in boxes, then a "What you should see" paragraph so you can check yourself. Your hashes (the short codes that name commits) and dates will differ.
- The **In your repo** part applies the same idea to your real repository. Read-only commands come first. Anything that changes shared state, such as pushing or changing settings, is marked "agree with your team first".
- The **Playbook note** is one line you write in your team's Git playbook, a single document the course builds with you, one section per module. Each answer is marked **decided**, **guess (?)** or **open**, with a name next to anything open. In an open row you write who can decide it. Nobody is expected to know everything.

Each module also ends with a milestone: one tool for your team's kit, and a short list a lead could check in fifteen minutes.

**Choosing the work repository.** Pick one repository the course will use from here on. Good signs: your team actively works in it, you have access to it, and it is not the repository you would be most afraid to touch. You will mostly read it, and the playbook and kit will be written for it.

## 2 · Why it matters

- **Mistakes are cheap.** You learn a risky command, such as a reset or a force push, where nothing real is at stake.
- **The course stays honest about your project.** Everything you learn is tested against one real repository, not an imaginary one.
- **The playbook is the lasting result.** Whatever you forget, the document your team wrote is still there.
- **A missing folder is found early.** If you cannot open the work repository today, you learn it in Module 0, not in the middle of Module 4.

## 3 · Try it

Fifteen minutes. You need Git from Lesson [0.3](0-3-installing-and-configuring-git.md). On Windows, use Git Bash.

1. Make the practice area, and go into it:

```bash
mkdir -p ~/git-practice
cd ~/git-practice
pwd
```

2. Get this course onto your computer. Choose one way. If you can reach GitHub from your computer:

```bash
git clone https://github.com/NaguiPinetta/git-github-course.git ~/git-github-course
```

Or download it from the course home page (use the button for downloading a ZIP of the repository), unpack it, and move the folder so that it is called `git-github-course` in your home folder. A ZIP often unpacks to a name with a suffix, such as `git-github-course-main`; rename it.

3. Look inside the course folder:

```bash
ls ~/git-github-course
```

4. Make a first practice repository and read its status:

```bash
cd ~/git-practice
git init hello
cd hello
git status
```

5. Ask Git whether you are inside a repository, then step out and ask again:

```bash
git rev-parse --is-inside-work-tree
cd ~
git rev-parse --is-inside-work-tree
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 0.4`. It looks at `~/git-practice/hello` and says which steps are done.

**What you should see:** (1) `pwd` prints the path of `git-practice` inside your home folder; the command is safe to repeat, because `-p` does nothing if the folder exists. (2) With the first way, Git says it is cloning into your `git-github-course` folder and ends without an error. If it asks you to sign in or says the repository was not found, stop and use the ZIP route instead, or ask a teammate; signing in is covered in Module 5. With the ZIP, there is no output; check the next step. (3) A list that includes `course` and `practice` (and other folders such as `app` and `docs`). (4) A line `Initialized empty Git repository in .../git-practice/hello/.git/`, then `On branch main`, `No commits yet`, and `nothing to commit (create/copy files and use "git add" to track)`. (5) `true` inside `hello`. After `cd ~`, Git prints `fatal: not a git repository (or any of the parent directories): .git`. That is not a problem: your home folder is not a repository, and Git tells you so.

You can delete the `terminal-play` folder from Lesson 0.3 if you like. It is yours, and nothing depends on it.

## 4 · In your repo

Pick the repository, then check you can open it. Everything here reads; nothing is changed except the final copy, which only adds one new file in your own folder.

1. **Find it on your computer.** If you already have a copy, open a terminal and `cd` into its folder. If you do not, ask a teammate for its address and ask them to help you copy it. The command is `git clone <address> <folder>` (Lesson 3.1 explains it). If a sign-in prompt appears, stop and ask: signing in is covered in Module 5.
2. **Check it opens as a repository and see where you stand:**

```bash
git status
git branch --show-current
git remote -v
git log --oneline -3
```

- `git status` should name a branch and, ideally, say the working tree is clean. If it lists changes you did not make, do not touch them; ask who owns them.
- `git remote -v` shows the address of the hosting service. Compare it with the host you wrote down in Lesson 0.2.
- `git log --oneline -3` shows the last three commits. The short codes at the left will be your own repository's; the messages tell you how your team writes them.

3. **Copy the team playbook in, as a plan.** This puts a copy of the course's blank playbook into your repository so you can fill it. It stays a plain file for now: do not run `git add` or `git commit` on it until Lesson 1.2 and your team agree where it should live.

```bash
mkdir -p docs
cp ~/git-github-course/course/kit/team-playbook.md docs/git-playbook.md
git status --short
```

You should see `?? docs/`: the new folder is untracked: Git sees it but does not track it yet. If you would rather leave your repository untouched for now, copy the file to a folder of your own instead and move it in later. If the repository already has a `docs` folder with a different purpose, agree with your team on a better place first.

Questions to bring to the team:

- Which repository will we use for the course, and who else works in it?
- Where in the repository should the playbook live, and who may merge changes to it?
- Who can give us access if someone cannot open the repository yet?

## 5 · Check yourself

1. Where do all "Try it" exercises happen? **In the practice area, `~/git-practice`.**
2. Why do you need a copy of the course repository on your computer? **The practice scripts live in it, and the playbook and kit files are copied from it.**
3. What does `git rev-parse --is-inside-work-tree` tell you? **Whether the current folder is inside a Git repository: `true`, or an error if not.**
4. After copying the playbook into your repository, what does `git status --short` show for it? **`??` next to the new file or folder: untracked, not yet recorded.**
5. What do you mark each playbook answer with? **Decided, guess (?) or open, with a name next to anything open.**

## 6 · Playbook note

At the top of your team Git playbook, fill in the **Repository** line (name and link), the **Team** name and the date. In section 0, write one line: which repository we use for the course and where the playbook will live. Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-init`, `git-status`, `git-clone` and `git-rev-parse` manual pages.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 2, "Getting a Git Repository".
- roadmap.sh, "Git and GitHub": the topic list for orientation (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A driving school has a closed practice ground and the real road. You learn the moves on the practice ground, where a mistake costs nothing. Then you use them on the road, carefully. This course works the same way.

There are two places. The practice repo is a folder called git-practice in your home folder. Every Try it happens there. Break things. Start again. Nobody sees it.

And your repo is the real repository your team uses at work. Every In your repo step happens there. The course never pretends to know it. It asks you questions about it.

[ pause ]

There's a third folder. Git-github-course, in your home folder. It's a copy of this course, with practice scripts that build tricky repositories for you, and the files for your team's kit. Clone it with git clone, or download the ZIP and rename the folder.

Every lesson has the same shape. Try it: numbered steps and a paragraph telling you what you should see. In your repo: the same idea on your real project, read-only commands first, and anything that changes shared state is marked agree with your team first. And a Playbook note: one line for your team's Git playbook, marked decided, guess, or open.

[ pause ]

In this lesson, you'll make the practice folder, get the course copy, and run git init in a first practice repo. Then you'll pick your work repository, open it, and check git status, the branch, the remote and the last three commits.

Last step. Copy the blank playbook into your repository as a file. Don't commit it yet. It's a plan. Git status will show it as untracked, and that's fine.

Pick a repository your team really uses, one you can open, and one you're not afraid to read. That's your case for the rest of the course.

</details>
