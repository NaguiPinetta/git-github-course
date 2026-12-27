# Lesson 0.3 · Installing and configuring Git

**Covers:** opening a terminal and a handful of basic terminal commands; installing Git on macOS, Windows and Linux and checking it with `git --version`; setting your name, email, default branch name and editor with `git config`; the three config levels (system, global and local), where each file lives, and how to see which one a setting came from; using a different identity for work and personal repositories. **Does not cover:** signing in to GitHub or SSH keys (Module [5](../m05-github-essentials/5-1-your-github-account.md)), the line-ending setting in depth (Lesson [13.4](../m13-advanced-git/13-4-git-attributes.md)), or what a repository is (Lesson [1.1](../m01-repository-basics/1-1-what-a-repository-is.md)).

## 1 · The idea

Git is a program you run by typing commands, so you need two things: a **terminal** to type in, and Git itself.

**The terminal** is a window where you type a command and press Enter, and the computer prints the answer. It looks old, but it is just a faster way to ask the computer to do things. Open it like this:

- **macOS:** open the Terminal app (press Command and Space, type "Terminal").
- **Windows:** install Git first (below). It adds **Git Bash**, a terminal that understands the commands in this course. Find it in the Start menu. PowerShell also runs `git`, but the commands in this course are written for Git Bash.
- **Linux:** open your terminal app (often Ctrl, Alt and T).

You need only a few commands. They run in the **current folder**, where the terminal is "standing":

- `pwd` prints the current folder.
- `ls` lists what is in it (`ls -a` also shows hidden files such as `.git`).
- `cd <folder>` moves into a folder; `cd ..` moves one level up; `cd ~` goes to your home folder. The `~` sign is a short way to write your home folder.
- `mkdir <name>` makes a new folder.
- `cat <file>` prints a file.

**Installing Git.** Pick the route for your system, then check it worked:

- **macOS:** run `git --version`. If Git is missing, macOS offers to install the Command Line Tools, which include Git. For a newer Git, install Homebrew and run `brew install git`.
- **Windows:** download the installer from git-scm.com, or run `winget install --id Git.Git -e --source winget`. The installer asks many questions. The defaults are fine, except you may choose your editor.
- **Linux:** use your package manager, for example `sudo apt install git` (Debian, Ubuntu), `sudo dnf install git` (Fedora) or `sudo pacman -S git` (Arch).

Then `git --version` should print a line starting with `git version`. If it says "command not found", close and reopen the terminal and try again.

**Installing Node.js.** The course's checker and app need Node 22 or later. macOS: the installer from nodejs.org, or `brew install node`. Windows: the installer, or `winget install OpenJS.NodeJS.LTS`. Linux: nodejs.org or a version manager (distribution packages are often older than 22). Check with `node --version`.

**Configuring Git.** Git stores its settings as `name = value` pairs. You read and write them with `git config`. Four settings are worth setting at the start:

- `user.name` and `user.email`: written into every commit you make, so the history shows who made it. The email is a label, not a login. If you push to GitHub, use an email that is attached to your GitHub account (Lesson 5.1), or GitHub's private "noreply" address, so GitHub links your commits to you.
- `init.defaultBranch`: the name of the first branch in new repositories. Set it to `main`. If you do not, Git prints a hint every time you run `git init` and may use `master`.
- `core.editor`: the program Git opens when it needs you to type a longer text, such as a commit message. If you leave it unset, Git picks a default that is often `vim`, which is hard to leave: press Esc, type `:q!` and press Enter. A friendlier choice is `nano`, or `code --wait` for Visual Studio Code.

**Three levels.** The same setting can live in three files. Git reads them in this order, and a later one wins:

| Level | Flag | Where it lives | Applies to |
|---|---|---|---|
| **System** | `--system` | A file for the whole computer: `/etc/gitconfig` on many Linux systems, or inside Git's install folder (`etc\gitconfig` for Git for Windows; under Homebrew's folder on a Mac). | Every user and every repository on this computer |
| **Global** | `--global` | `.gitconfig` in your home folder (`~/.gitconfig`; on Windows `%USERPROFILE%\.gitconfig`). Git also reads `~/.config/git/config`. | You, in every repository |
| **Local** | `--local` | `.git/config` inside one repository | That repository only |

So a **local** value beats a **global** one, which beats a **system** one. Most people set name and email once with `--global`. Inside a repository, `git config` with no level writes to the local file.

**Different identity for work.** If your work email differs from your personal one, set the work one in the work repository only (`git config user.email ...` inside it) so it beats your global value. Doing it repository by repository is easy to forget. A neater way is a conditional include: in `~/.gitconfig`, a line `[includeIf "gitdir:~/work/"]` with `path = ~/.gitconfig-work` makes Git read the extra file for every repository under `~/work/`.

**Two settings to note, not decide, today.** Line endings (`core.autocrlf`) differ between Windows and macOS or Linux, and a mismatch can make every line of a file look changed. How to handle it is a team decision: write down your current value and Lesson 13.4 comes back to it. How you sign in to GitHub is covered in Module 5.

## 2 · Why it matters

- **Your name is on every commit.** Commits made before you set a name and email carry a guessed or wrong identity, and a commit's author cannot be fixed later without rewriting history.
- **A fixed default branch avoids confusion.** The team sees `main` in every new repository, not `master` on some machines and `main` on others.
- **Knowing the three levels explains surprises.** "Why is my commit under my old email?" is almost always a local setting overriding a global one, or the other way round.
- **Matching setups save support time.** When everyone's setup is the same, a problem on one computer can be reproduced on another.

## 3 · Try it

Twenty minutes. You will practise the terminal, check Git, and set your identity. Use your real name and email, or invent safe ones: nothing is sent anywhere.

1. Open a terminal and look around:

```bash
pwd
ls
mkdir terminal-play
cd terminal-play
echo "hello" > hello.txt
ls
cat hello.txt
cd ..
```

2. Check Git is installed:

```bash
git --version
```

3. Set your identity, default branch and editor (change the values to your own; use `nano` or your own editor):

```bash
git config --global user.name "Ada Example"
git config --global user.email "ada@example.com"
git config --global init.defaultBranch main
git config --global core.editor "nano"
```

4. List your global settings:

```bash
git config --global --list
```

5. Make a repository and see which file each identity setting comes from:

```bash
cd terminal-play
git init config-demo
cd config-demo
git config --show-origin --get-regexp '^user\.'
```

6. Give this repository its own email, and look again:

```bash
git config --local user.email "ada.work@example.com"
git config --show-scope --show-origin --get-regexp '^user\.'
git config user.email
```

7. Look at the local file itself, and note where the global one is:

```bash
cat .git/config
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 0.3`. It looks at the `config-demo` repository inside `~/git-practice/terminal-play` (its local settings only, never your global ones) and says which steps are done.

**What you should see:** (1) `pwd` prints your home folder, for example `/Users/ada` on a Mac, and `ls` lists what is in it. After `cd terminal-play`, `pwd` ends in `terminal-play`; the folder is empty until `echo` makes `hello.txt`, so the second `ls` shows only `hello.txt`, and `cat` prints `hello`. (2) A line like `git version 2.x.y`; your number and any text after it will differ. (3) No output, which means success. (4) Four lines, one per setting; Git prints key names in lower case, for example `init.defaultbranch=main`. (5) Git prints `Initialized empty Git repository in ...`, then two lines starting with a path ending in `.gitconfig`, one for `user.name` and one for `user.email`, both from your global file. (6) Three lines: `user.name` and `user.email` from `global` and a path ending `.gitconfig`, and a second `user.email` marked `local`, `file:.git/config`, with `ada.work@example.com`. The last command prints `ada@example.com`: the local value wins. (7) A short file with a `[core]` section Git wrote when it created the repository, and at the end `[user]` with `email = ada@example.com`. Your global settings are not in this file.

## 4 · In your repo

Check these on the computer you will use for the course. They only read; they change nothing.

```bash
git --version
git config --list --show-origin
```

- The second command lists every setting Git sees, with the file each came from. Look for `user.name` and `user.email`: are they the identity you want on work commits? Which file gives them?
- Do you see a `core.autocrlf` line? Write down its value, or "not set". Do not change it yet.
- Does a setting come from a file you do not recognise, such as a company-managed system file? Do not edit those.

Setting an identity inside your work repository changes only your own copy, so it is safe, but agree on the team's rule first (see the questions below).

Questions to bring to the team:

- Which email should appear on our commits: a work address, a personal one or a GitHub "noreply" one?
- Do we set identity once per computer (global) or per repository (local)?
- Which Git version and editor does the team expect, if any?

## 5 · Check yourself

1. Which command checks that Git is installed? **`git --version`.**
2. Name the three config levels, from widest to narrowest. **System, global and local.**
3. Where does a local setting live? **In `.git/config` inside the repository.**
4. A repository has `user.email` set both globally and locally. Which one does Git use? **The local one; the narrower level wins.**
5. Which command shows where each setting came from? **`git config --list --show-origin`.**

## 6 · Playbook note

In section 0 of your team Git playbook, write one line: do we set our commit identity once per computer (global) or per repository (local), and which email do we use? Add a second line for the editor and default branch if the team has a rule. Mark each decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: the `git-config` manual page (configuration files, scopes, `includeIf`, `--show-origin`, `--show-scope`) and the `git --version` option.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 1, "Installing Git" and "First-Time Git Setup".
- The install pages of git-scm.com, the Homebrew formula for `git` and the `winget` package `Git.Git`, for the install routes above.
- roadmap.sh, "Git and GitHub": topic names "Installing Git" and "Git config" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Git is a program you run by typing, so you need two things: a terminal, and Git.

The terminal is a window where you type a command, press Enter, and the computer prints the answer. On a Mac, open the Terminal app. On Windows, install Git first. It brings Git Bash, a terminal made for this. On Linux, open your terminal app.

You only need a few commands. Pwd prints the folder you're standing in. Ls lists what's in it. Cd moves into a folder, and cd dot dot moves back up. Mkdir makes a folder. Cat prints a file.

[ pause ]

To install Git on a Mac, type git dash dash version. If Git is missing, the Mac offers to install it. On Windows, use the installer from git-scm.com. On Linux, use your package manager, like apt install git. Then run git dash dash version again. You should see a line that starts with git version.

[ pause ]

Next, tell Git who you are. Git config sets a name and value. Four settings matter at the start. User name and user email, which go into every commit. Init default branch, which you set to main. And core editor, the program Git opens when it wants you to type a message.

The same setting can live in three places. System, for the whole computer. Global, in a file called dot gitconfig in your home folder, for you in every repository. And local, in dot git slash config inside one repository. The narrowest wins. Local beats global, global beats system.

That's how you use a work email for work and a personal email at home: set the work one locally, or use an include rule for a whole work folder.

And when you're ever unsure where a setting came from, run git config dash dash list dash dash show origin. It prints every setting with the file it came from.

[ pause ]

Now try it. Set your name and email, make a repository, give it its own email, and watch the local value win.

</details>
