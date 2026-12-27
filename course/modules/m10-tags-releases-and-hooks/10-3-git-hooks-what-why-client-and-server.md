# Lesson 10.3 · Git hooks: what, why, client and server

**Covers:** what a Git hook is and when Git runs it; where hooks live (`.git/hooks`) and how to see the list (`git help hooks`); client hooks and server hooks; why hooks are not copied by `git clone`, and how a team shares them with a versioned `.githooks/` folder and `git config core.hooksPath .githooks`; what a global `core.hooksPath` does; skipping hooks with `--no-verify`; hooks compared with CI; pre-commit frameworks. **Does not cover:** writing the pre-commit and commit-msg hooks (Lesson [10.4](10-4-pre-commit-and-commit-msg-hooks.md)), the pre-push, post-checkout and post-update hooks (Lesson [10.5](10-5-pre-push-post-checkout-and-post-update-hooks.md)), the commit message rule itself (Lesson [7.1](../m07-team-practices/7-1-commit-messages.md)), or checks that run on GitHub (Module [11](../m11-github-actions/11-1-workflows-and-yaml-syntax.md)).

## 1 · The idea

Think of the doorbell and the lock on a shop door. Most of the time you walk in and nothing happens. But if the shop wants to check something at the door, say "show your membership card", it can put a small check there. The check runs at a fixed moment, and it can say yes (the door opens) or no (it stays shut).

A **Git hook** is such a check: a small program that Git runs by itself at a fixed moment, such as just before a commit is made or just after a branch is switched. The program is an ordinary script. Git looks for a file with an exact name in a hooks folder. If the file is there and is **executable**, Git runs it. If not, Git carries on as normal.

Three facts decide how a hook behaves:

- **The name is the moment.** A file called `pre-commit` runs before a commit is created. `commit-msg` runs after you wrote the message and before the commit is stored. `pre-push` runs before a push sends anything. There is no extension: not `pre-commit.sh`.
- **The exit code is the answer.** A script that ends with status 0 says "fine, go on". Any other status says "stop". For the hooks named `pre-...` (and `commit-msg`), a non-zero status cancels the action. Hooks that run after the fact, such as `post-checkout`, cannot cancel anything, because it has already happened.
- **Any language works.** The first line of the file (the "shebang", for example `#!/bin/sh`) says which program runs it. In this course the hooks are written in plain `sh`, which every Mac, Linux machine and Git for Windows has.

**Client hooks and server hooks.** Hooks come in two groups:

- **Client-side hooks** run on your computer. Examples: `pre-commit`, `prepare-commit-msg`, `commit-msg`, `post-commit`, `pre-rebase`, `post-checkout`, `post-merge`, `pre-push`. They help the person who is typing.
- **Server-side hooks** run on the computer that receives a push: `pre-receive`, `update`, `post-receive` and `post-update`. They can refuse a push for everyone. They only exist where you control the server. GitHub.com does not let you add your own; there you use branch rules and GitHub Actions instead (Lesson [10.5](10-5-pre-push-post-checkout-and-post-update-hooks.md)).

The complete list, with the arguments each hook gets, is in the manual: run `git help hooks`.

**Where hooks live.** Every repository has a folder `.git/hooks`. A fresh repository fills it with example files that end in `.sample`; Git ignores them until you remove the `.sample` ending. You can read them to see how a hook is shaped.

**The catch: hooks are not cloned.** The `.git` folder stays on your computer. `git clone` copies the project's history and files, but not `.git/hooks` and not your settings. So a hook you put in `.git/hooks` protects only you. A new teammate has none of it.

**The team answer: a versioned hooks folder.** Put the hooks in a normal folder inside the project, conventionally `.githooks/`, and commit them like any file. Then each person runs one command once per clone:

```bash
git config core.hooksPath .githooks
```

`core.hooksPath` tells Git where to look for hooks, instead of `.git/hooks`. The path is relative to the top of the working tree. The file mode must say "executable" and Git stores that mode, so a hook committed from macOS or Linux arrives executable on the other machine. (On Windows, `git update-index --chmod=+x .githooks/pre-commit` sets the mode.) The setting itself is **not** shared: it lives in `.git/config`, so the setup step goes into the README or a setup script, and a lead should check that it was done.

**A global `core.hooksPath` replaces the folder.** You can set `core.hooksPath` for your whole user account with `git config --global`. Many people do this to run a secret scanner in every repository. The value **replaces** `.git/hooks`: it does not add to it. With a global path set, a hook you drop into one repository's `.git/hooks` is never run, and a local `core.hooksPath` in a repository replaces the global one for that repository, so the global scanner stops running there unless your own hook calls it. `git config --show-origin core.hooksPath` shows which setting wins, and `git rev-parse --git-path hooks` prints the folder Git will really use. The practice repositories of this course set a local path so a global setting does not get in your way.

**Skipping a hook.** `git commit --no-verify` (short `-n`) skips `pre-commit` and `commit-msg`; `git push --no-verify` skips `pre-push`. It is meant for an emergency, and it means every hook is a convenience, never a lock.

**Hooks or CI?** Both run checks, in different places:

- A hook runs **on your computer, fast, before the change leaves it**. It is good for quick things: formatting, a typo in a commit message, a forgotten marker. But anyone can skip it, or never install it.
- **CI** (Continuous Integration; Module [11](../m11-github-actions/11-1-workflows-and-yaml-syntax.md)) runs **on GitHub, for every push and pull request**, and a branch rule can make it required. It cannot be skipped by one person.

So the rule of thumb is: use hooks to give people quick feedback, and use CI to enforce what must hold. Say the same rule in both places if it matters.

**Frameworks.** Writing hooks by hand is fine for a few. Larger teams often use a **hook manager**: a tool that reads a config file in the repository and installs the right hooks for you. Well-known ones include the `pre-commit` framework (Python-based, works for any language), Husky (common in JavaScript projects) and Lefthook. They solve the same two problems, sharing and installing, with one more tool to learn.

## 2 · Why it matters

- **Mistakes are cheapest to catch before the commit.** A conflict marker found on your computer costs ten seconds; found in review it costs a round trip.
- **A rule that nobody can forget is a rule that holds.** A hook says "no" the same way every time, without a person having to remember.
- **Knowing that hooks are not cloned prevents a false sense of safety.** If your team relies on a hook, make sure each clone really has it turned on.
- **Hooks are a convenience, not a lock.** What must be enforced belongs in CI and branch rules too.

## 3 · Try it

Fifteen minutes. Build a small project with a pretend server on your computer:

```bash
bash ~/git-github-course/practice/m10-hooks-lab.sh
cd ~/git-practice/hooks-lab/work
```

1. Look at the hooks folder and the setting that points at it:

```bash
ls .git/hooks
git config --show-origin core.hooksPath
git rev-parse --git-path hooks
```

2. Make a versioned hooks folder with one tiny hook. It says hello and then exits with 0, unless you set `HOOK_FAIL=1`:

```bash
mkdir .githooks
cat > .githooks/pre-commit <<'EOF'
#!/bin/sh
echo "pre-commit: hello from the hook"
exit "${HOOK_FAIL:-0}"
EOF
chmod +x .githooks/pre-commit
```

3. Commit while Git still looks in `.git/hooks`, then point Git at your folder and commit again:

```bash
echo "- Retro on Fridays" >> notes.md
git add notes.md
git commit -m "docs: add the Friday retro"
git config core.hooksPath .githooks
git commit --allow-empty -m "chore: try the hook"
```

4. Make the hook say no, then skip it once:

```bash
HOOK_FAIL=1 git commit --allow-empty -m "chore: blocked"
echo $?
HOOK_FAIL=1 git commit --allow-empty --no-verify -m "chore: skip the hook"
```

5. Share the folder, then clone the project as a new teammate would and look at what arrived:

```bash
git add .githooks
git commit -m "chore: share the hooks folder"
git push
git ls-files -s .githooks
git clone ../origin.git ../teammate
ls -a ../teammate/.githooks
git -C ../teammate config --local --get core.hooksPath || echo "not set"
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 10.3`. It looks at `~/git-practice/hooks-lab`: that the hook is committed and executable, that `core.hooksPath` is set in `work`, and that the teammate clone has the file but not the setting.

**What you should see:** (1) A list of `.sample` files such as `commit-msg.sample` and `pre-commit.sample`; `file:.git/config` followed by `.git/hooks` (the practice setting); and `.git/hooks`. (2) No output. (3) The first commit prints only `[main a1b2c3d] docs: add the Friday retro` and nothing from the hook, because Git still looked in `.git/hooks`. After the setting, the empty commit prints `pre-commit: hello from the hook` and then `[main ...] chore: try the hook`. Your commit IDs differ. (4) `pre-commit: hello from the hook`, no new commit, and `echo $?` prints `1`; with `--no-verify` the hook does not run at all and the commit is made. (5) `pre-commit: hello from the hook` once more before the commit; the push line; `100755` followed by an ID and `.githooks/pre-commit`, where `100755` is the executable mode; the clone lists `pre-commit`; and the last line prints `not set`, because the setting is not cloned.

## 4 · In your repo

Read-only first:

```bash
git config --show-origin --get-all core.hooksPath
git rev-parse --git-path hooks
ls -a .githooks .husky 2>/dev/null
ls .git/hooks | grep -v '\.sample$'
```

- Does your repository already have hooks, in `.githooks/`, a hook manager's folder or only in someone's `.git/hooks`?
- Is `core.hooksPath` set globally on your computer? If yes, which hooks does it run, and do you know that a local setting would replace it?
- Do you ever use `--no-verify`? Why?

Turning hooks on for a whole team changes everyone's daily work: agree with your team first, and decide how a new clone gets the setting.

Questions to bring to the team:

- Which mistakes would we like to catch before a commit leaves a computer?
- Where do shared hooks live, and who tells a new teammate to run `git config core.hooksPath .githooks`?
- Which checks are hook only, which are CI only, and which are both?

## 5 · Check yourself

1. What makes Git run a hook? **A file with the exact hook name, such as `pre-commit`, in the hooks folder, with the executable mode.**
2. How does a hook say "stop"? **By exiting with a non-zero status (for hooks that run before the action).**
3. Why does `git clone` not give a new teammate your hooks, and what is the fix? **Hooks in `.git/hooks` stay on your computer; commit them in `.githooks/` and have each clone run `git config core.hooksPath .githooks`.**
4. What does a global `core.hooksPath` do to `.git/hooks`? **It replaces it: hooks in `.git/hooks` no longer run, and a local setting replaces the global one in that repository.**
5. Why is CI still needed when you have hooks? **Hooks can be skipped with `--no-verify` or never installed; CI runs on GitHub for everyone and can be required.**

## 6 · Playbook note

In section 10 of your team Git playbook, write where shared hooks live, how a new clone turns them on, and which checks are hook only, CI only or both. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `githooks` (also `git help hooks`), `git-config` (the `core.hooksPath` setting) and `git-commit` (`--no-verify`) manual pages.
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 8, "Customizing Git", the section on Git hooks.
- Project pages of the hook managers named above: pre-commit, Husky and Lefthook.
- roadmap.sh, "Git and GitHub": topic name "Git hooks" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a shop door. Most of the time you just walk in. But the shop can put a small check at the door: show your membership card. The check runs at a fixed moment, and it can say yes, or no.

A Git hook is that check. A small script that Git runs by itself at a fixed moment: just before a commit, just after you switch branches, before a push. Git looks for a file with an exact name, like pre-commit, in a hooks folder. If it's there and executable, Git runs it.

The name is the moment. The exit code is the answer. Zero means go on. Anything else means stop. For the hooks that run before an action, that cancels it.

[ pause ]

There are client hooks, which run on your computer, and server hooks, which run on the machine that receives a push. GitHub dot com doesn't let you add your own server hooks. There you use branch rules and Actions.

Now the catch. Hooks live in dot git slash hooks. And dot git is never cloned. So a hook you put there protects only you. A new teammate gets nothing.

The fix: put the hooks in a normal folder, dot githooks, and commit it. Then each person runs one command, once per clone: git config core.hooksPath dot githooks. The setting itself is not shared, so write the step in your README.

And one warning. If you have a global hooks path, say for a secret scanner, it replaces dot git slash hooks. It doesn't add to it. A local setting then replaces the global one, so check which one wins.

[ pause ]

Last: dash dash no-verify skips the hooks. So hooks are a convenience, not a lock. Use them for quick feedback on your own machine, and use CI to enforce what must hold.

Try it now: make a tiny hook, turn it on, make it fail, skip it, and clone the project to see what a teammate would get.

</details>
