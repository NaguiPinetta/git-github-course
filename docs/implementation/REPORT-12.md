# REPORT-12 · ghCommand browser validator

## Done
- `ghCommand(text, expect)` in `app/src/lib/check/text.js`, registered in `VALIDATORS`. Same result shape and
  helpers as `gitCommand`. Checks the first word is `gh`, the group (24 known groups) and, for groups with
  subcommands, the subcommand, with "Did you mean" hints. Unknown flags warn only. Tokens (`ghp_`, `gho_`,
  `ghs_`, `ghu_`, `ghr_`, `github_pat_`, or a value after `--with-token`) are an error. `args`: `sub`
  (`'pr create'`), `has` (`'a|b'` accepts either spelling), `not`, and `multi` (one command per line).
  Also accepts `gh --version` and `gh help`.
- `CheckInput.svelte`: `ghCommand` is a one-line input unless `args.multi` is set.
- Module 12 browser exercises: 12.1 `gh auth status`; 12.2 `gh pr create --fill --draft` (the Git
  `fetch pull/12/head` exercise stays, it shows what `gh pr checkout` does); 12.3 `gh pr list` with
  `--limit`, `--json`, `--jq`.
- Unit test `ghCommand` (good command, wrong group, wrong subcommand, missing flag, tokens, multi-line);
  `check/README.md` updated; waves table row added.

## Evidence
- `npm test` 532/532 (was 524); `npm run build` ok.
- Flags were confirmed with local `gh <cmd> --help` (gh 2.87.0). No gh command that contacts GitHub was run.

## Not verified
- The flag lists for the less common groups (codespace, project, attestation, ruleset, cache) come from
  knowledge, not from `--help`; an unknown flag only warns, so a gap cannot block a learner.
- The input was not clicked through in a browser; the validator and the cards are covered by tests.
