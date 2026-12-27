# TASK-05 · Publish guard and commit identity

**Mode:** Claude implements directly.

## Why
New owner rule for every course repo (relayed 2026-12-14 by the {ops-notes} session; written in
`{course-hub}/COURSE-BRIEF.md`): install the university publish guard before any push, and never
commit with a personal email address; the repo's `user.email` is the owner's GitHub no-reply address.

## Scope
- Run `{course-hub}/guard/install.sh` on this repo (read first: it copies `guard.sh` to
  `.github/publish-guard.sh`, adds `.github/workflows/publish-guard.yml`, `.publish-guard` and `.publish-allow`).
- Make `bash .github/publish-guard.sh tree` pass, fixing content, not loosening the guard.
- Ask the owner for the GitHub no-reply address; set it as this repo's `user.email`. The commits made so far
  carry the personal address and are not pushed; rewriting their author before the first push needs the
  owner's yes.

## Not in scope
Pushing. Changing the guard itself.
