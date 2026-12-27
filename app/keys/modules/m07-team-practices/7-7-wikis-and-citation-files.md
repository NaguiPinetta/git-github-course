# Key points · 7.7 Wikis and CITATION files

## What this lesson covers
at: the GitHub wiki: what it is
The **GitHub wiki** and when it beats docs in the repository, and **`CITATION.cff`** with its "Cite this repository" box and a minimal valid file.

## Notice board and binder
at: Think of two places to keep a team's handbook.
A wiki is a **notice board**: fast and friendly. Docs in the repository are a **binder** that always matches the code in front of you.

## The wiki
at: is the notice board.
The GitHub wiki is Markdown pages attached to a repository, edited in the browser. Turn it on in Settings; a `Home` page is the front page.

## A wiki is a repository
at: Behind the browser editor, every wiki is its own small repository
Every wiki is its own Git repository. After its first page, clone it at `https://github.com/OWNER/REPO.wiki.git`. Who may edit is a setting.

## Wiki or docs in the repo
at: Then you edit the pages as ordinary Markdown files
The wiki allows quick edits but has **no review**, no versions matching the code and no automation. Docs in the repository are reviewed, versioned and testable.

## A good split
at: A good split:
Keep **rules and anything tied to the code** in the repository. Keep soft, changing knowledge in the wiki. Say in the README where the wiki is.

## CITATION.cff
at: serves a different reader
`CITATION.cff` is a small YAML file (Citation File Format) in the repository root. GitHub then shows a **Cite this repository** link with APA and BibTeX.

## A minimal file
at: A minimal file needs four keys
Required keys: `cff-version`, `message`, `title`, `authors`. Extras: `version`, `date-released` (`YYYY-MM-DD`), `license`, `repository-code`. Indent with spaces, never tabs.

## Why it matters
at: Knowing where each kind of information lives saves searching.
Know where each kind of information lives, name an owner so the wiki does not drift, remember the wiki is a clonable repository, and make citing one click.

## In your repo
at: Look first, read-only.
Check whether the wiki is on and whether its pages agree with the code. Decide whether outsiders cite your work and who the listed authors are.
