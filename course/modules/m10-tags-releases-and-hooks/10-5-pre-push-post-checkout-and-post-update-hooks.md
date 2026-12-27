# Lesson 10.5 · pre-push, post-checkout and post-update hooks

**Covers:** a `pre-push` hook that refuses a direct push to `main` and runs the project's tests; a `post-checkout` hook that prints a reminder when you switch branches; a `post-update` hook on a server (a bare repository on your own computer in practice) that reacts after a push; what each hook receives (standard input lines, arguments); why GitHub.com does not run your server-side hooks and what to use there (rulesets and Actions). **Does not cover:** what hooks are and how teams share them (Lesson [10.3](10-3-git-hooks-what-why-client-and-server.md)), the pre-commit and commit-msg hooks (Lesson [10.4](10-4-pre-commit-and-commit-msg-hooks.md)), setting up branch protection and rulesets on GitHub (the repository's Settings, then Rules or Branches), or writing workflows (Module [11](../m11-github-actions/11-1-workflows-and-yaml-syntax.md)).

## 1 · The idea

Think of three different moments around a trip. Before you leave home you check that you have your keys and that the stove is off. That is a check that can stop you at the door. When you arrive at the hotel, a card on the desk says "breakfast is at 7". That is a reminder; it cannot undo your arrival. And when a parcel reaches the warehouse, the warehouse can ring a bell. That is the server reacting.

These are three hooks:

**`pre-push`** is the check at the door. It runs when you type `git push`, after Git has found out what would be sent and before anything is sent. A non-zero exit stops the push. Git gives the hook two arguments, the remote's name and its address, and then writes **one line per ref being pushed** to the hook's standard input:

```
<local ref> <local sha> <remote ref> <remote sha>
```

For example `refs/heads/feature/12-retro 9f5b018... refs/heads/feature/12-retro 000000...`. A new remote branch has an all-zero "remote sha". The hook can read these lines with `while read -r local_ref local_sha remote_ref remote_sha`. Two common uses:

- **Refuse a direct push to `main`.** If `remote_ref` is `refs/heads/main`, say no and tell the person to push a branch and open a pull request (Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md)).
- **Run the tests.** If the project has a test command, run it, and stop the push when it fails. It is slower than a pre-commit check, but a push happens less often than a commit.

**`post-checkout`** is the card on the hotel desk. It runs after `git switch`, `git checkout` and `git clone` have updated your files. It cannot stop anything. Git passes three arguments: the **old HEAD**, the **new HEAD** and a flag that is `1` for a branch switch and `0` for a checkout of single files. A typical use is a reminder: "the lock file changed on this branch, run your install command". The hook can compare the two commits with `git diff --name-only <old> <new> -- package-lock.json`. On a clone the old HEAD is all zeros, so write the hook so that it stays quiet then.

**`post-update`** is the bell at the warehouse. It is a **server-side** hook: it runs on the computer that receives the push, once, after all refs were updated. The arguments are the names of the refs that changed. Old uses were to refresh files for plain web servers; today it is mostly a simple notification or log. Related server hooks are `pre-receive` and `update` (they run before, and can refuse a push) and `post-receive` (after, and gets the old and new IDs on standard input).

On your own computer, a **bare repository** plays the server (Lesson [3.3](../m03-remotes/3-3-pushing-and-pulling.md)). A bare repository has no working files and keeps its hooks in a `hooks` folder directly inside it. A server hook's output is sent back to the person who pushed, and Git labels each line `remote:`.

**Mind a global hooks path.** Lesson [10.3](10-3-git-hooks-what-why-client-and-server.md) explained that a global `core.hooksPath` replaces `.git/hooks`. That is true for a bare repository too: with a global path set, the `hooks` folder of your pretend server is ignored. The practice script sets `core.hooksPath hooks` inside the bare repository, which makes it read its own folder again.

**Why GitHub does not run your server hooks.** On GitHub.com you do not own the server, and many people share it, so there is no place to put your `pre-receive` script. GitHub offers other tools that do the same jobs:

- **Rulesets and branch protection** refuse what a `pre-receive` hook would refuse: direct pushes to `main`, force pushes, deleting a branch, merging without review or without passing checks, set in the repository's Settings.
- **GitHub Actions** react after a push or pull request, the way `post-receive` would: run tests, build, notify, publish (Module [11](../m11-github-actions/11-1-workflows-and-yaml-syntax.md)).
- **Webhooks** send a message to another system (Lesson [12.6](../m12-github-cli-api-and-apps/12-6-webhooks.md)).

Some self-hosted Git servers, including a self-hosted GitHub product, let administrators add server hooks. Ask your administrator what your company's setup allows.

So the pair works like this: your **pre-push** hook is a friendly local nudge ("not to main, please"), and a **ruleset** is the enforced version of the same rule. Have both.

## 2 · Why it matters

- **A direct push to `main` is easy to do and hard to undo.** The hook stops it on your own computer before other people see it, and the ruleset stops it for everyone else.
- **Tests before a push catch breakage early.** Fixing a failing test on your computer is quicker than reading a red CI run later.
- **Reminders save time at the moment people need them.** A post-checkout note about changed dependencies saves an hour of "why does it not start?".
- **Knowing where GitHub's limits are avoids wasted effort.** A server hook you cannot install is replaced by a ruleset or an Action, not by a workaround.

## 3 · Try it

Twenty minutes, in the hooks lab (`~/git-practice/hooks-lab/work`) with the hooks of Lessons [10.3](10-3-git-hooks-what-why-client-and-server.md) and [10.4](10-4-pre-commit-and-commit-msg-hooks.md). If you do not have it, build it again with `bash ~/git-github-course/practice/m10-hooks-lab.sh` and redo the setup of those lessons first. Do the steps in order; you start on `main`.

1. Add a tiny test script and the pre-push hook:

```bash
cd ~/git-practice/hooks-lab/work
mkdir -p scripts
cat > scripts/test.sh <<'EOF'
#!/bin/sh
# A tiny test: the notes must still mention the stand-up.
if [ "${TEST_FAIL:-0}" = "1" ]; then echo "test: failing on purpose"; exit 1; fi
grep -q "Stand-up" notes.md || { echo "test: notes.md has no stand-up time"; exit 1; }
echo "test: ok"
EOF
cat > .githooks/pre-push <<'EOF'
#!/bin/sh
# Git sends one line per ref on standard input: <local ref> <local sha> <remote ref> <remote sha>
while read -r local_ref local_sha remote_ref remote_sha; do
  case "$remote_ref" in
    refs/heads/main|refs/heads/master)
      echo "pre-push: no direct pushes to ${remote_ref#refs/heads/}. Push a branch and open a pull request." >&2
      exit 1 ;;
  esac
done

if [ -x scripts/test.sh ]; then
  echo "pre-push: running the tests"
  scripts/test.sh || { echo "pre-push: the tests failed, nothing was pushed." >&2; exit 1; }
fi
EOF
chmod +x scripts/test.sh .githooks/pre-push
```

2. Add the post-checkout hook, commit all three files, and try to push `main`:

```bash
cat > .githooks/post-checkout <<'EOF'
#!/bin/sh
# Git passes: the old HEAD, the new HEAD, and 1 for a branch switch (0 for a file checkout).
[ "$3" = "1" ] || exit 0
echo "post-checkout: you are now on $(git branch --show-current)"
if [ -n "$(git diff --name-only "$1" "$2" -- package-lock.json 2>/dev/null)" ]; then
  echo "post-checkout: package-lock.json changed. Run npm install."
fi
EOF
chmod +x .githooks/post-checkout
git add .githooks scripts
git commit -m "chore: add pre-push and post-checkout hooks and a test"
git push
```

3. Push a feature branch instead, first with the test failing, then for real:

```bash
git switch -c feature/12-retro
echo "- Retro on Fridays" >> notes.md
git commit -am "docs: add the retro again"
TEST_FAIL=1 git push -u origin feature/12-retro
git push -u origin feature/12-retro
```

4. Trigger the post-checkout reminder by changing a lock file on the branch and switching away and back:

```bash
echo '{}' > package-lock.json
git add package-lock.json
git commit -m "build: add the lock file"
git switch main
git switch feature/12-retro
```

5. Make the pretend server react. The server is the bare repository `origin.git`, next to `work`. Give it a `post-update` hook, then push a new branch name from your branch:

```bash
cat > ../origin.git/hooks/post-update <<'EOF'
#!/bin/sh
# Runs on the server after a push has updated its refs. Git passes the names of the updated refs.
for ref in "$@"; do
  echo "post-update: $ref was updated"
  echo "$ref" >> push-log.txt
done
EOF
chmod +x ../origin.git/hooks/post-update
git push origin feature/12-retro:feature/13-demo
cat ../origin.git/push-log.txt
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 10.5`. It looks at `~/git-practice/hooks-lab`: the three hooks are committed and executable, `pre-push` refuses `main` and accepts a feature branch when the check runs it with test input, the server has its `post-update` hook and its log shows a push.

**What you should see:** (1) No output. (2) The commit line, then `pre-push: no direct pushes to main. Push a branch and open a pull request.` and `error: failed to push some refs to ...`; nothing was sent. (3) `Switched to a new branch 'feature/12-retro'` and the commit line. The first push prints `pre-push: running the tests`, `test: failing on purpose`, `pre-push: the tests failed, nothing was pushed.` and an `error:` line. The second prints `pre-push: running the tests`, `test: ok`, and `* [new branch] feature/12-retro -> feature/12-retro` with the line about tracking. (4) The commit line; then each `git switch` prints `Switched to branch ...`, `post-checkout: you are now on main` (or on `feature/12-retro`) and, because the lock file differs between the two branches, `post-checkout: package-lock.json changed. Run npm install.` (5) The push prints `remote: post-update: refs/heads/feature/13-demo was updated` (the `remote:` prefix shows the line came from the server) and `* [new branch] feature/12-retro -> feature/13-demo`; the log file holds `refs/heads/feature/13-demo`. Your commit IDs differ, and Git may say your `main` is "ahead" of `origin/main` by some commits, which is expected.

## 4 · In your repo

Read-only first:

```bash
git config --get-all core.hooksPath
ls .githooks 2>/dev/null
git ls-remote --heads origin main
```

- Do people at your team push straight to `main` today? Look at `git log --first-parent --format='%an %s' -20 origin/main` for commits that were not merged from a pull request.
- Is there a ruleset or branch protection on `main` on GitHub (the repository's Settings, then Rules or Branches)? You can look without changing anything.
- Does the project have one command that runs its tests? That is what a pre-push hook would call.

Pushing is shared state, and hooks change what a push does for everybody who turns them on: agree with your team first. Never rely on a hook where a ruleset is needed.

Questions to bring to the team:

- Which branches must never receive a direct push, and is that written in a ruleset as well as in a hook?
- Which test command is fast enough to run before every push?
- Would a post-checkout reminder help us, for example for dependencies or database changes?

## 5 · Check yourself

1. What does `pre-push` receive on standard input? **One line per ref being pushed: local ref, local ID, remote ref and remote ID.**
2. Can `post-checkout` stop a branch switch? **No. It runs after the switch has happened; it can only print or do follow-up work.**
3. Where do server-side hooks of a bare repository live? **In the `hooks` folder inside the bare repository, unless a global `core.hooksPath` replaces it (then set it for that repository).**
4. Why can you not add a `pre-receive` hook on GitHub.com, and what do you use instead? **GitHub runs the server for everyone; use rulesets or branch protection to refuse pushes, Actions to react and webhooks to notify.**
5. Why have both a pre-push hook and a ruleset against pushes to `main`? **The hook warns you early and can be skipped; the ruleset is enforced for everyone.**

## 6 · Playbook note

In section 10 of your team Git playbook, write which branches nobody pushes to directly, whether the rule is also a ruleset on GitHub, and which command a pre-push hook runs. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Git documentation: `githooks` (the `pre-push`, `post-checkout`, `pre-receive`, `post-receive` and `post-update` hooks) and `git-config` (`core.hooksPath`) manual pages.
- GitHub Docs: "About rulesets" and "About protected branches", and "About webhooks".
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 8, the section on server-side hooks.
- roadmap.sh, "Git and GitHub": topic name "Git hooks" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Three moments around a trip. Before you leave home, you check your keys and the stove. That check can stop you at the door. When you arrive at the hotel, a card says breakfast is at seven. That's a reminder. It can't undo your arrival. And when a parcel reaches the warehouse, the warehouse rings a bell. That's the server reacting.

Three hooks.

Pre-push is the check at the door. It runs when you type git push, before anything is sent. Git writes one line per ref to the hook's standard input: local ref, local ID, remote ref, remote ID. Read them. If the remote ref is main, say no. Push a branch and open a pull request. Then run the tests, and stop the push if they fail.

[ pause ]

Post-checkout is the card on the hotel desk. It runs after you switch branches. It can't stop anything. It gets three arguments: the old HEAD, the new HEAD, and a flag, one for a branch switch. Use it for a reminder. The lock file changed on this branch, run your install.

Post-update is the bell at the warehouse. It's a server hook. It runs on the machine that receives the push, once, after the refs are updated. On your computer, a bare repository can play the server. Its hooks live in a hooks folder inside it. And the output comes back to you, with the word remote in front.

[ pause ]

Why can't you add a server hook on GitHub dot com? Because you don't own the server. Instead, you use rulesets and branch protection to refuse what a pre-receive hook would refuse, Actions to react the way post-receive would, and webhooks to notify other systems.

So have both. A pre-push hook is a friendly local nudge. A ruleset is the same rule, enforced for everyone.

Try it now. Write the three hooks, try to push main, break the test on purpose, and watch the server answer.

</details>
