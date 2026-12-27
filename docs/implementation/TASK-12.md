# TASK-12 · ghCommand browser validator for Module 12

**Mode:** Claude implements directly.

## Scope
Add `ghCommand` to `app/src/lib/check/text.js` (and its `VALIDATORS` map): a browser validator for typed
`gh` command lines, modelled on `gitCommand` (same `{ ok, messages }` shape, same `err`/`good`/`warn`
helpers, same `args: { sub, has, not }` expectations). It checks that the first word is `gh`, that the command
group and, for the common groups, the subcommand are known, flags pasted tokens as an error
(`ghp_`, `gho_`, `ghs_`, `ghu_`, `github_pat_`, or a literal value after `--with-token`), and warns on unknown
flags without failing. `args.sub` is `'<group> <subcommand>'`, for example `'pr create'`; `args.multi: true`
lets an exercise accept one command per line.

Use it in Module 12: change the 12.2 exercise to a real `gh` command (keep the Git `fetch pull/12/head`
exercise, it still teaches what `gh pr checkout` does), add one `gh` exercise each to 12.1 and 12.3.
`CheckInput.svelte` shows a one-line input for `ghCommand` unless the card sets `args.multi`.
No `gh` command that contacts GitHub is run; only `gh --version` and `gh <cmd> --help` to confirm flags.

## Done when
Unit tests for a good command, a wrong group, a wrong subcommand, a missing expected flag and a token pass;
every browser exercise sample passes its validator and every `after` anchor resolves (`cards.test.js`);
`npm test` and `npm run build` pass; `check/README.md` mentions the validator; REPORT-12.md written and the
waves table in `docs/curriculum.md` has a row for TASK-12.
