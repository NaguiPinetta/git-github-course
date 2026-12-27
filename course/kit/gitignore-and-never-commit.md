# .gitignore and never-commit list

**Question it answers:** which files must stay out of our repository, and what do we do if one gets in? Module 1 builds it. It lands in your work repository as a `.gitignore` file at the top folder, and it fills section 1 of the [team Git playbook](team-playbook.md).

## How to use it

1. Copy [`files/.gitignore`](files/.gitignore) into the top folder of your repository, or compare it with the `.gitignore` you already have. Do this in a branch or a pull request and agree it with the team: it changes what everyone sees in `git status` (Lesson [1.4](../modules/m01-repository-basics/1-4-ignoring-files-with-gitignore.md)).
2. **Cut it down.** Delete every section your stack does not use. Add the folders your own tools create. Keep a comment above each group saying why it is there.
3. Check it with `git status --short --ignored` on a copy of the repository where you have built and run the project once. Untracked files that should not be committed, marked `??`, mean a missing rule. Files you do need, marked `!!`, mean a rule that is too wide.
4. Check any single line with `git check-ignore -v <path>`.
5. Tell people to put their own editor and operating-system files in a personal global ignore file (`core.excludesFile`), so the shared file stays short.

## The starting file

```
# ============================================================================
# Starting .gitignore for a team repository
#
# This is a GENERIC starting point. Cut it down to what YOUR stack needs:
# delete every section that does not apply, and add the folders your tools
# create. A short file that everyone understands beats a long one nobody reads.
# Check any line with:  git check-ignore -v <path>
#
# Patterns: * matches any text inside one folder level; ** matches any number
# of folders; a trailing / matches folders only; a leading / anchors the
# pattern to the folder that holds this file; ! re-includes a path.
# Reminder: ignoring a file does NOT remove it if it is already tracked
# (use: git rm --cached <file>) and does NOT remove it from past history.
# ============================================================================


# --- Secrets and environment files: NEVER commit these ----------------------
# Real values live on your machine or in a secrets manager, not in Git.
.env
.env.*
# ...but do keep a template with fake values so people know what to set:
!.env.example
*.pem
*.key
*.p12
*.pfx
id_rsa
id_ed25519
credentials.json
secrets.*
*.secret


# --- Operating system files -------------------------------------------------
# (Also a good fit for your personal global ignore file, see Lesson 1.4.)
.DS_Store
.AppleDouble
.Spotlight-V100
.Trashes
Thumbs.db
ehthumbs.db
Desktop.ini
$RECYCLE.BIN/


# --- Editor and IDE files ---------------------------------------------------
# If the team shares editor settings on purpose, remove the matching line.
.idea/
.vscode/
*.swp
*.swo
*~
*.sublime-workspace
.project
.classpath


# --- Logs and temporary files -----------------------------------------------
*.log
logs/
tmp/
temp/
*.tmp
*.bak


# --- Dependency folders (installed by a package manager, not written by you) -
node_modules/
# Some stacks commit vendor/ on purpose: ask before keeping this line.
vendor/
.venv/
venv/
__pycache__/
*.pyc
.bundle/
.gradle/


# --- Build output and generated files ---------------------------------------
build/
dist/
out/
target/
coverage/
*.o
*.class
*.exe
*.dll
# Remove the next line if you ship hand-minified files that are the source.
*.min.js


# --- Local test and tool caches ---------------------------------------------
.cache/
.pytest_cache/
.mypy_cache/
.eslintcache
.parcel-cache/
```

## The never-commit list

These never belong in a repository, even a private one, even for a day.

| Never commit | Examples | What to do instead |
|---|---|---|
| **Secrets** | passwords, API keys, tokens, `.env` files with real values, database connection strings with passwords | Keep them in a password manager or secrets service. Commit an `.env.example` with fake placeholders. |
| **Keys and certificates** | private keys (`*.pem`, `*.key`, `id_ed25519`), signing certificates (`*.p12`, `*.pfx`), cloud credential files | Store them in a secrets service or the machine that needs them. Share public keys only. |
| **Personal data** | customer lists, exports from real databases, screenshots with names or emails, real user records used as test data | Use made-up or anonymised sample data. |
| **Large generated files** | build output, installed dependency folders, compiled binaries, big data dumps, videos, disk images | Let the build create them again. For large files that must be versioned, agree a plan first (see Module 13). |
| **Personal and machine files** | editor settings, `.DS_Store`, local test databases, shell history | Use your global ignore file. |

If your team is unsure whether something belongs on the list, treat it as secret until someone who knows says otherwise.

## If something was committed

Act in this order. Speed matters more than tidiness.

1. **Stop.** Do not push, and do not make more commits on top. If it has already been pushed, tell people not to pull the branch until you say so.
2. **Tell the team**, and the person who owns security or the repository. Say what the file contained and where it went (which branch, pushed or not).
3. **Rotate the secret.** Treat it as public the moment it left your computer: change the password, revoke the token or key, and issue a new one. This is the step that actually protects you.
4. **Then clean up.** Adding the file to `.gitignore` and running `git rm --cached <file>` stops *future* commits from carrying it, but the old commits still hold it. Removing it from history is a rewrite of shared history that needs the whole team: see Lesson [9.7](../modules/m09-history-undo-and-rewriting/9-7-rewriting-shared-history-and-pushing-with-force.md).
5. **Write down what happened** in the playbook, and what would have caught it (a check, a hook, a habit).

Never test a leaked secret to "see if it still works" and never paste one into a chat or a ticket: a secret that appears there is burned too.

## Fill-in table for playbook section 1

Copy these rows into section 1 of your playbook and answer each one in your own words. Mark every answer **decided**, **guess (?)** or **open**.

| Question | Our answer | Decided, guess (?) or open | Who to ask |
|---|---|---|---|
| Where does the main repository start, and are any project files kept outside it? (Lesson 1.1) | | | |
| How big is one commit, and is `git commit -a` fine? (Lesson 1.3) | | | |
| Who owns the shared `.gitignore`? (Lesson 1.4) | | | |
| Where do real secrets live, and how does a new teammate get them? (Lesson 1.4) | | | |
| What should a reader learn from our `git log --oneline`? (Lesson 1.5) | | | |
| Do we read `git diff --staged` before every commit, and what size is too big to review? (Lesson 1.6) | | | |
| What do we do if a secret is committed? (this page) | | | |

## Done when

- [ ] A `.gitignore` is committed at the top of the repository, cut down to the stack, with a comment above each group.
- [ ] After a normal build, `git status --short` on a clean copy shows no logs, build output, dependency folders or editor files.
- [ ] `git ls-files` lists no `.env`, key or credential files, and an `.env.example` exists if the project uses environment settings.
- [ ] The "if something was committed" steps are written in the playbook, with a named person to tell.
- [ ] Section 1 of the playbook has an answer, an owner and a status for each row above.
