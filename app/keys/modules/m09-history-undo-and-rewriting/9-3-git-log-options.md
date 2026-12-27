# Key points · 9.3 git log options

## What this lesson covers
at: the git log options a team uses to find things
Layout options, filters, **pickaxe** search with `-S` and `-G`, ranges, `shortlog` and a first look at `git blame -L`.

## A catalogue of questions
at: Think of a library catalogue.
`git log` is the catalogue of your project, and its options are the questions you can ask.

## Layout options
at: Layout options change how each commit is shown
`--oneline`, `--graph`, `--all`, `-n 5`, `--stat`, `-p` and `--format` change what each commit looks like, not which ones show.

## Filters
at: --author=Sam matches the author's name or email.
`--author` matches name or email. `--since` and `--until` take dates; give them a time, or a bare date gets the current time of day added. `--grep` matches messages.

## Paths and renames
at: A path after -- shows only commits that touched it
`-- <path>` shows commits that touched a file. `--follow` follows **one file** across renames.

## The pickaxe
at: Searching what the code said.
`--grep` reads messages. The **pickaxe** searches the changes: `-S word` finds commits where the number of occurrences changed.

## -S and -G
at: Use -S for "when did this word arrive or leave?"
`-S` answers "when did this word arrive or leave?". `-G "pattern"` finds commits whose change matches a regular expression.

## Two dots and three dots
at: Ranges. Two dots and three dots ask different questions
`a..b` is what `b` has that `a` lacks. `a...b` is what each side has that the other lacks; `--left-right` marks which side.

## People and lines
at: People and lines.
`git shortlog -sn HEAD` counts commits per author. `git blame -L 3,5 <file>` shows who last changed those lines. Use it to find who to ask.

## Why it matters
at: Who changed the opening hours, and why?
Questions that took minutes of scrolling take one command, the pickaxe finds what messages hide, and ranges show what a merge will bring.

## In your repo
at: How many commits did the team make in the last week?
Try `--author`, `--since`, `shortlog` and `-S` on your own repo. Ask the team for a standard "who changed this and why" command.
