# Lesson 6.3 · Labels

**Covers:** what a **label** is; GitHub's default labels; a small, useful label set; colours and descriptions; **triage** (deciding what happens to each new issue); keeping the set written down. **Does not cover:** writing the issues themselves (Lesson [6.2](6-2-issues.md)), pull requests that carry labels too (Lesson [6.4](6-4-pull-requests.md)), automatic labelling with GitHub Actions (Module [11](../m11-github-actions/11-1-workflows-and-yaml-syntax.md)) or Projects fields and boards (Module [8](../m08-teams-organizations-and-projects/8-4-planning-with-github-projects.md)).

## 1 · The idea

A **label** is a coloured tag you stick on an issue or a pull request, like the coloured dots on filing folders. It has a **name**, a **colour** and an optional **description**. One item can carry several labels. People then filter the list by label ("show me every open `bug`"), and forms, boards and automation can use labels as their handle.

**The default labels.** A new repository comes with a starter set. As of December 2026 it usually contains `bug`, `documentation`, `duplicate`, `enhancement`, `good first issue`, `help wanted`, `invalid`, `question` and `wontfix`. They are an acceptable start and a poor finish: there is nothing for "waiting to be looked at", "blocked" or "urgent", and `invalid` and `wontfix` say "no" without saying why. You manage labels on the Issues area, on the page named Labels, where you can create, edit and delete them.

**A small set beats a big one.** Every label has to be applied by someone, remembered by everyone, and filtered on by somebody. A set of ten to fifteen labels, each with a clear use, works. Sixty labels is decoration. Group them by the question they answer:

- **What kind of thing is it?** `bug`, `enhancement`, `documentation`, `question`.
- **What state is it in?** `needs-triage` (nobody has decided yet), `blocked` (waiting on something else).
- **How urgent?** `priority-high`, used rarely, or it means nothing.
- **Who could help?** `good first issue`, `help wanted`.
- **Why was it closed?** `duplicate`, `wontfix`, with a comment that says why.

Some teams prefix names, such as `type: bug` or `status: blocked`, so the lists sort into groups. Plain names are shorter to type. Pick one style and keep to it.

**Colours and descriptions.** A colour is a six-digit code such as `d73a4a`, which the form takes without the `#`. Colour is for scanning a long list, so give each group its own colour family (all types blue-ish, all priorities red-ish) and do not rely on colour alone, since some people cannot tell the colours apart. The description is one line, shown when you hover over the label and in the list, so write it for a newcomer: "Something is broken or behaves wrongly", not "bug". GitHub allows about a hundred characters.

**Triage** is the habit that makes labels worth having. New issues start with `needs-triage` (an issue form can add it, Lesson [6.2](6-2-issues.md)). Then, once or twice a week, someone goes through that list and for each issue decides one of four things:

1. **Act:** swap `needs-triage` for the right type label, assign someone, maybe add a priority.
2. **Ask:** comment with what is missing, and keep `needs-triage` until answered.
3. **Merge:** it is a duplicate, so link the original, add `duplicate` and close it.
4. **Decline:** close it with an honest reason and `wontfix`.

Anyone with at least "triage" permission on the repository can apply labels; organizations can give that role without giving the right to push code (Lesson [8.1](../m08-teams-organizations-and-projects/8-1-collaborators-and-members.md)). On a personal repository, collaborators can push, so they can label too (Lesson [6.5](6-5-pull-requests-from-a-fork-and-collaborators.md)). Renaming a label keeps it on every item that has it. Deleting a label removes it from all of them, so rename when you can.

**Write the set down.** The labels live on GitHub, not in your repository, so newcomers cannot see why each exists. A short `.github/labels.md` with one row per label (name, colour, description, when to use) is the team's single source of truth. The [kit](../../kit/issue-and-pr-templates.md) has a starter table.

## 2 · Why it matters

- **Filtering is how an issue list stays usable.** With 200 open issues, "label:bug" is the difference between a list and a pile.
- **`needs-triage` makes "nobody has looked" visible.** An issue that sits unlabelled for a month is a problem you can now see.
- **Fewer labels are used more.** People apply ten labels reliably and sixty rarely.
- **A written set ends arguments.** When someone asks "is this a bug or an enhancement?", the table already says.

## 3 · Try it

Twenty minutes in `practice-sandbox`. Part of it is on GitHub, part on your computer.

1. **On GitHub, in your browser:** open the repository's Issues area, then the Labels page. Read the default labels and their descriptions.
2. **On GitHub:** create three new labels: `needs-triage` (a yellow), `blocked` (a red) and `priority-high` (a lighter red), each with a one-line description. Edit the description of `bug` so a newcomer would understand it.
3. **On GitHub:** open the two issues from Lesson [6.2](6-2-issues.md). Give the first one `bug` and `needs-triage`, then triage it: remove `needs-triage`, assign yourself. Give the second one `documentation`. Filter the issue list by the label `bug`.
4. **On your computer:** write the set down. Copy the kit's table into your repository and delete the rows for labels you did not create (keep at least six):

```bash
cd ~/git-practice/practice-sandbox
git switch main
git pull
cp ~/git-github-course/course/kit/files/labels.md .github/labels.md
git add .github/labels.md
git commit -m "Document our label set"
git push
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 6.3`. It reads only `.github/labels.md` in your sandbox: it is committed, has at least six labels, every colour is six hex digits without `#`, every label has a one-line description, names are unique, and `bug` and `needs-triage` are in the set. It cannot see the labels on GitHub, so compare the two yourself.

**What you should see:** (1) Nine labels, each with a colour and a short description. (2) Your three labels appear in the list. (3) After step 3 the first issue shows `bug` and your name as assignee; filtering by `bug` lists only that issue. (4) `git pull` says `Already up to date.`; the commit prints `[main a1b2c3d] Document our label set` (yours differs), ` 1 file changed, 19 insertions(+)` and `create mode 100644 .github/labels.md`; the push ends with a `main -> main` line. The count of insertions is that of the unedited kit file; yours is smaller if you deleted rows.

## 4 · In your repo

Read only. Changing labels at work changes everybody's filters, so agree first.

- Open the Labels page of your work repository. How many labels are there? Which ones have never been used? (Click a label to see its items.)
- Are there two labels that mean the same thing, such as `bug` and `defect`?
- Is there a label or a habit for "nobody has looked at this yet", and how old is the oldest such issue?

Questions to bring to the team:

- Which ten to fifteen labels do we really need, and who may create new ones?
- Who triages, how often, and what do the four outcomes (act, ask, merge, decline) look like for us?
- Where is our label set written down?

## 5 · Check yourself

1. What are the three parts of a label? **A name, a colour and an optional description.**
2. Why is a small label set better than a big one? **Every label must be applied, remembered and filtered on; people apply a few labels reliably and many rarely.**
3. What is triage? **Going through new issues and deciding for each: act, ask for more, merge as a duplicate, or decline.**
4. Why rename a label instead of deleting it? **Renaming keeps it on every item; deleting removes it from all of them.**
5. Where do labels live, and what follows from that? **On GitHub, not in the repository, so write the set down in a file such as `.github/labels.md`.**

## 6 · Playbook note

In section 6 of your team Git playbook, add a row "Label set and triage": the labels you use (or the link to your label file), who triages and how often. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Managing labels" and "About issues" (check the current pages, including the list of default labels).
- roadmap.sh, "Git and GitHub": topic names for labels (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A label is a coloured tag you stick on an issue or a pull request, like the coloured dots on filing folders. It has a name, a colour, and a one-line description. An item can carry several labels, and people filter lists by them.

A new repository comes with a few: bug, documentation, duplicate, enhancement, good first issue, help wanted, invalid, question, wontfix. That is a start. But there is nothing for waiting to be looked at, or blocked, or urgent.

[ pause ]

A small set beats a big one. Every label has to be applied by someone and remembered by everyone. Ten to fifteen labels that people use is better than sixty that they do not.

Group them by the question they answer. What kind of thing is it: bug, enhancement, documentation, question. What state is it in: needs triage, blocked. How urgent: priority high, and use it rarely, or it means nothing. Who could help: good first issue, help wanted. Why was it closed: duplicate, won't fix, with a comment that says why.

Colours are six-digit codes. Give each group its own colour family, but do not rely on colour alone. Write the description for a newcomer.

[ pause ]

Then triage. New issues start as needs triage. Once or twice a week someone goes through them and decides one of four things. Act: give it a type, an owner, maybe a priority. Ask: comment for what is missing. Merge: it is a duplicate, link the original and close it. Or decline: close it with an honest reason.

If you rename a label, it stays on every item. If you delete it, it disappears from all of them. Rename when you can.

Labels live on GitHub, not in your repository. So write the set down in a small file, with name, colour, description and when to use it.

Try it now. Create three labels, triage the two issues from the last lesson, and commit your label file.

[ pause ]

At work, count your labels. If two mean the same thing, you have found your first clean-up.

</details>
