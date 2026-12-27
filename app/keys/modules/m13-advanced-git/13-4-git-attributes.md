# Key points · 13.4 Git attributes

## What this lesson covers
at: the .gitattributes file, which tells Git how to treat files
`.gitattributes` labels files by pattern: line endings, binary, no diff, GitHub hints, merge and archive rules, checked with `git check-attr`.

## Labels on parcels
at: A post office sorts parcels by what is written on them
**Attributes** are labels. Write them in `.gitattributes` and commit it, so everyone gets the same behaviour.

## Set, unset, value
at: An attribute can be set
An attribute can be set (`text`), unset (`-text`), or given a value (`eol=lf`). The later matching line wins.

## Line endings
at: Windows ends a text line with two invisible characters
Windows uses CRLF, macOS and Linux LF. Mixed teams get noisy diffs and broken scripts.

## text=auto and eol
at: lets Git decide which files are text
`* text=auto` stores text with LF and converts on checkout. `*.sh text eol=lf` forces LF, `*.bat text eol=crlf` forces CRLF.

## Binary and -diff
at: is a shortcut for "do not convert
`*.png binary` stops conversion, diff and text merge. `-diff` alone keeps the file as text but hides its line diff.

## Hints for GitHub
at: GitHub reads some attributes, written with the prefix
`linguist-generated` marks tool-made files; `linguist-vendored` marks copied code. They are hints for GitHub's pages; Git ignores them.

## A merge rule
at: But ours is not built in
`merge=ours` needs a driver you define yourself: `git config merge.ours.driver true`, in each clone. Without it Git reports a conflict. Use it rarely.

## Archives
at: packs a commit into a tar or zip file
`export-ignore` leaves a file out of `git archive` output. It stays in the repository.

## Asking Git
at: prints the value Git sees for that file
`git check-attr <attr> -- <file>` shows a value; `git ls-files --eol` shows stored (`i/`) and working (`w/`) line endings.

## Old files, new rules
at: Attributes apply when Git adds a file.
Run `git add --renormalize .` to re-add tracked files under new rules, and commit it on its own.

## Why it matters
at: No more diffs where every line changed
Less line-ending noise, safe binaries, readable reviews, and the same rules for every new clone.

## In your repo
at: Read-only first.
Check for `.gitattributes`, list files not stored with LF, and agree rules with the team before opening one pull request for them.
