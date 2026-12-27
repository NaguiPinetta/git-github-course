# REPORT-05 · Publish guard and commit identity

## Done
- University publish guard installed (`.github/publish-guard.sh`, `.github/workflows/publish-guard.yml`,
  `.publish-guard`, `.publish-allow`); copy refreshed after the guard learned reserved test domains.
- Content fixes for its first findings: a Windows home path (now `%USERPROFILE%`) and a `@work.example`
  address (now `@example.com`).
- `user.email` in this repo is the owner's GitHub no-reply address.
- Owner decision (relayed by the {ops-notes} session, 2026-12-14): all commits were rewritten from the personal
  address to the no-reply address before any push (no remote existed). Names, dates, messages and trees are
  unchanged; the old tip is kept at `refs/backup/main-before-email`.

## Evidence
- `git log --format='%ae %ce' | sort -u` shows only the no-reply address. `publish-guard.sh tree`: ok.

## Open
- `publish-guard.sh range` reports `+git@github.com` as an email: in range mode the diff's leading `+` defeats
  the `^git@` exclusion, so the pre-push hook would block this repo. Reported to the {ops-notes} session, which owns
  the guard; fixed there and in this repo's copy (committed in 76bdb93). `publish-guard.sh range main`: ok.

## Backup removed (2026-12-18)
- The owner said yes in this session's chat: `refs/backup/main-before-email` deleted, reflogs expired, `git gc
  --prune=now`. `git log --all --format='%ae %ce' | sort -u` shows only the no-reply address, and
  `git fsck --unreachable` finds nothing.
