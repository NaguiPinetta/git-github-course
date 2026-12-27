# Key points · 11.4 Contexts and expressions

## What this lesson covers
at: the `${{ }}` expression syntax; the main contexts
Expressions in `${{ }}`, the main **contexts**, `if:` conditions and status functions, job outputs with `needs`, and script injection.

## A form letter
at: A form letter says "Dear <name>".
An **expression** is a gap written `${{ ... }}`. GitHub fills it in **before** the step runs. Values come from a **context**, a named bundle of facts about the run.

## The contexts
at: **`github`**: the event and the repository.
`github` holds the event and repository (`github.ref_name`, `github.sha`, `github.event...`). `env` and `vars` hold your variables, `steps` and `needs` hold results, `matrix` and `inputs` hold the current combination and manual values.

## if
at: **`if:` decides whether a step or job runs.**
`if:` decides whether a step or job runs. Braces are optional, text comparison ignores case, and a condition starting with `!` needs `${{ }}`.

## Examples of if
at: - name: Only on main
Run a step only on `main` with `github.ref_name == 'main'`, or only on release branches with `startsWith(github.ref_name, 'release/')`.

## Status functions
at: **Functions.** `contains(a, b)` and `startsWith(a, b)`
`contains` and `startsWith` test text. A step's default condition is `success()`. `failure()` runs after a failure, `always()` runs whatever happened, `cancelled()` after a cancel.

## Outputs and needs
at: **Outputs and `needs`.** A step can publish a value
A step appends `name=value` to **`$GITHUB_OUTPUT`**. The job lists it under `outputs:`. Another job with **`needs:`** reads `needs.<job>.outputs.<name>` and waits for it.

## Script injection
at: **Script injection.** GitHub puts the value of an expression
GitHub pastes an expression's value into the script **before** the shell reads it. A pull request title can add commands. Titles, bodies, branch names and commit messages are typed by others: treat them as hostile.

## The fix
at: If someone names their pull request
Pass untrusted text through **`env:`** and use `"$NAME"` in the script. The shell then reads it as **data**, never as code.

## Why it matters
at: **Conditions keep one workflow doing the right thing**
Conditions fit one workflow to many situations, outputs share results, one habit prevents injection, and `always()` makes failures useful.

## In your repo
at: Read-only. Look for the dangerous shape:
Search for `github.event.` and `head_ref` inside `run:` lines and move each value to `env:`. Check `needs:` and any `always()`.
