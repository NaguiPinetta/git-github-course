# Key points · 10.2 GitHub Releases

## What this lesson covers
at: a GitHub release as a tag plus notes and files
A **release** is a tag plus notes and files, in states draft, pre-release and latest. It covers generated and hand-written notes, changelog versus release notes, and the steps on GitHub.

## A product in a box
at: Think of a product in a shop.
The product (version 1.2.0) never changes, but it comes in a box with a label and a leaflet about what is new.

## A release is the box
at: is that box. It is a page on GitHub built around a tag
A **GitHub release** is a page built around a tag. It adds a title, release notes and optional files; GitHub adds the source as a zip and a tar.gz.

## Fact and story
at: The tag is the fact
The tag is the fact: these exact files. The release is the story around it. Git knows only the tag; the release lives on GitHub.

## Draft
at: A draft is saved but not visible to the public.
A **draft** is for writing notes, attaching files and having a colleague read them. Nothing is announced until you publish.

## Pre-release
at: A pre-release is published but marked
A **pre-release** is published but marked "not production ready", such as `v1.3.0-rc.1`.

## Latest
at: The latest release is the one GitHub shows first
The **latest** release is the one GitHub links first. By default it is the newest published release that is not a draft or pre-release.

## Generated notes
at: When you write a release, a button fills the notes for you.
GitHub lists the merged pull requests since the last release and the new contributors. A `.github/release.yml` file groups them by label. Read and edit the result.

## Changelog or release notes
at: A changelog is a file in the repository
A **changelog** is a file covering all versions. **Release notes** belong to one release and are written for the people who use it, with upgrade steps.

## What users notice
at: A team can keep both
Write what a user notices: new, fixed, changed, removed, upgrade steps. Internal work such as a README commit stays out.

## Steps on GitHub
at: The labels change from time to time
Look for the areas of the repository page, not button names, because labels change.

## Making a release
at: In the right-hand column of the repository
Open Releases, choose a pushed tag (or type a new one), fill in title and description, attach files, choose pre-release or latest, then save a **draft** or publish.

## The command line
at: The command line does the same.
`gh release create v1.2.0 --notes-file RELEASE_NOTES.md --draft` makes a draft. `--generate-notes` asks GitHub to write the list.

## Why it matters
at: People find versions on the release page
People find versions on the release page, notes tell users what to do, drafts allow review, and writing for users is its own skill.

## In your repo
at: Open the repository on GitHub and look at the Releases area.
Do you have releases or only tags? Is the newest "Latest"? Could a user tell what changed? Agree who publishes and who reads the draft.
