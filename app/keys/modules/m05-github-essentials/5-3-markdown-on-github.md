# Key points · 5.3 Markdown on GitHub

## What this lesson covers
at: the Markdown that GitHub shows as formatted text
**GitHub Flavored Markdown**: headings, lists, task lists, links, images, code blocks, tables, alerts, footnotes, mentions, relative links, and preview.

## Plain text with marks
at: Imagine writing a note on a typewriter
**Markdown** is plain text with a few simple marks that a program turns into a formatted page. The source stays readable, so Git diffs stay clean.

## Where GitHub uses it
at: GitHub shows files ending in .md as formatted pages
`.md` files, issues, pull requests, comments and the wiki all use Markdown. GitHub's version adds extras.

## Headings and task lists
at: GitHub builds a clickable outline of them
`#` starts a heading. `- [ ]` and `- [x]` make task lists, and the boxes can be ticked in issues and pull requests.

## Images and links
at: Images look like links with a leading
An image is a link with `!` in front. Write a real description. A **relative path** link such as `docs/guide.md` points to another file in the repository.

## Code blocks
at: Code blocks use three backticks
Open a block with three backticks and a language name, and GitHub colours the code.

## Tables
at: Tables use | and a line of dashes
Separate columns with `|` and put a line of dashes under the header row.

## Alerts and footnotes
at: Alerts are GitHub's own extra
A quote starting with `[!NOTE]` (also TIP, IMPORTANT, WARNING, CAUTION) becomes a coloured box. Footnotes use `[^1]`.

## Mentions and references
at: Mentions and references only mean something on GitHub
`@name` mentions a person, `#123` links to an issue or pull request, `owner/repo#123` to another repository.

## Preview
at: The editing box on GitHub has a tab to switch
Preview before you post. A blank line separates paragraphs. If something does not render, check the GitHub Docs.

## Why it matters
at: You will write Markdown daily
Daily use, readable diffs, relative links that survive moves, and task lists that show what is still open.

## In your repo
at: Open the README of your work repository on GitHub
Look for broken tables, links that use full web addresses instead of relative paths, and stale mentions.
