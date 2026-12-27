# Key points · 10.5 pre-push, post-checkout and post-update hooks

## What this lesson covers
at: a pre-push hook that refuses a direct push
**pre-push** (refuse `main`, run tests), **post-checkout** (a reminder) and **post-update** on a server. Why GitHub.com does not run your server hooks.

## Three moments
at: Think of three different moments around a trip.
A check at the door that can stop you, a card at the hotel that cannot undo your arrival, and a bell the warehouse rings: three kinds of hook.

## pre-push
at: is the check at the door
`pre-push` runs before anything is sent. Git passes the remote name and address as arguments and writes one line per ref to standard input.

## The input lines
at: For example refs/heads/feature/12-retro
Each line is `<local ref> <local sha> <remote ref> <remote sha>`. A new remote branch has an all-zero remote ID. Read them with `while read -r`.

## Two uses
at: Refuse a direct push to main.
Refuse a direct push to `main` when `remote_ref` is `refs/heads/main`, and run the tests, stopping the push if they fail.

## post-checkout
at: is the card on the hotel desk
`post-checkout` runs after a switch and cannot stop it. Arguments: old HEAD, new HEAD, and 1 for a branch switch. Use it for reminders, such as a changed lock file.

## post-update
at: is the bell at the warehouse
`post-update` is a **server-side** hook. It runs once after a push updated its refs, with the ref names as arguments. Related hooks: `pre-receive`, `update`, `post-receive`.

## A bare repository as a server
at: On your own computer, a bare repository plays the server
A bare repository keeps its hooks in a `hooks` folder inside it. The server's output comes back to the pusher with a `remote:` prefix.

## A global hooks path
at: Mind a global hooks path.
A global `core.hooksPath` replaces the `hooks` folder of a bare repository too. The practice script sets `core.hooksPath hooks` inside it.

## GitHub does not run your hooks
at: Why GitHub does not run your server hooks.
On GitHub.com you do not own the server. **Rulesets** refuse pushes, **Actions** react to them and **webhooks** notify other systems.

## Hook plus ruleset
at: Some self-hosted Git servers
Some self-hosted servers allow server hooks. A pre-push hook is a friendly local nudge; a ruleset is the same rule enforced for everyone. Have both.

## Why it matters
at: A direct push to main is easy to do and hard to undo.
A hook stops a direct push early, tests catch breakage before CI, reminders save time, and knowing GitHub's limits avoids wasted effort.

## In your repo
at: Read-only first:
Check who pushes to `main`, whether a ruleset exists and which command runs your tests. Agree with the team before turning hooks on.

## Questions for the team
at: Which branches must never receive a direct push
Which branches are protected, which test command is fast enough, and where a post-checkout reminder would help.
