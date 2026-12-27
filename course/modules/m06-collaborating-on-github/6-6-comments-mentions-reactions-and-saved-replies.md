# Lesson 6.6 · Comments, mentions, reactions and saved replies

**Covers:** writing comments with Markdown; `@` mentions of people and teams; `#` references; reactions in place of "+1" comments; quote reply; saved replies in your personal settings; resolving conversations on a pull request. **Does not cover:** Markdown itself (Lesson [5.3](../m05-github-essentials/5-3-markdown-on-github.md)), notification settings (Lesson [5.2](../m05-github-essentials/5-2-finding-your-way-around-github.md)), what makes a good review (Lesson [7.4](../m07-team-practices/7-4-code-reviews.md)) or questions and open talk that do not belong in an issue (Lesson [6.7](6-7-github-discussions.md)).

## 1 · The idea

Issues and pull requests are conversations, and a conversation is only as good as its comments. A comment on GitHub is a small Markdown document. Most of the craft is knowing which short tool to reach for.

**Markdown in comments.** Everything from Lesson [5.3](../m05-github-essentials/5-3-markdown-on-github.md) works: bold, lists, links, tables, task lists. The one to use most is a **fenced code block**, three backticks, a language name, the text, and three backticks to close. Error messages, commands and logs go in one, so spaces and line breaks survive and a reader can copy them. In a pull request's review comment there is one more block, written with the word `suggestion` instead of a language, which turns the comment into a one-click change (Lesson [6.4](6-4-pull-requests.md)). Use the Preview tab above the box before you send a long comment.

**Mentions.** Type `@` and a user name, and GitHub offers matching people. The person is **notified**, and is also now watching that conversation. Type `@organization/team-name` to notify a whole team (Module 8). Mention someone when you need them to do or decide something, and say what: "@sam, can you confirm the browser?" A mention is a tap on a shoulder. Mentioning five people "for visibility" teaches them to ignore mentions.

**References.** `#12` links to item 12 in the same repository, and `owner/repo#12` to another repository's. Paste a commit's ID (seven or more characters of it) and GitHub turns it into a link with the commit's title. Paste the address of an issue and GitHub often shortens it. Links like these show up on the other side too, as "mentioned in", so the connections can be followed both ways. Emoji work as `:name:` in comments, for example `:tada:`.

**Reactions.** Under every comment is a small smiley that adds a reaction: thumbs up, heart, rocket and so on. Use it instead of a comment that only says "+1" or "me too". A "+1" comment sends a notification to everyone who follows the issue and pushes the real discussion down the page. A reaction sends none and still counts: maintainers can sort issues by the number of thumbs up to see what people want most.

**Quote reply.** To answer one sentence of a long comment, select the text and use the quote-reply choice (from the comment's menu, or the keyboard shortcut `r` while text is selected). GitHub starts your comment with the selected text as a Markdown quote, each line beginning with `>`, so the reader sees what you answer. Quote the sentence, not the whole comment.

**Saved replies.** If you write the same answer again and again ("Thanks! Could you add the steps to reproduce?"), save it once. In your personal settings (your profile menu, then Settings) there is an area for saved replies. Create one with a title and a body, and from then on insert it from the toolbar of any comment box (there is also a keyboard shortcut; the list of shortcuts is in the profile menu). Saved replies belong to you, work in every repository, and you can edit the text after inserting it. They are for the polite routine answers, not for replacing thinking: change a word or two so the reply fits this person.

**Resolving conversations.** On a pull request, a review comment on a line starts a **thread**. When the point has been dealt with, whoever started it or the author can press **Resolve conversation**, which folds the thread away; it can be reopened. This keeps a long review readable: what is still open is what is still visible. A repository can also be set to refuse a merge while threads are unresolved (Module 8). Resolving applies to review threads on pull requests, not to ordinary comments on an issue.

**Tone.** Comments are read by people who cannot hear your voice. Say what you saw, not what the author is. "This loop never stops when the list is empty" is a comment; "you forgot to check" is an accusation. Thank people for pull requests, including the ones you decline.

## 2 · Why it matters

- **The right tool keeps the thread readable.** Code blocks for output, quotes for context, reactions for agreement, resolved threads for what is done.
- **Mentions decide who knows.** Used with care, the right person acts the same day; used carelessly, the whole team mutes the repository.
- **Saved replies make routine kindness cheap.** Triage (Lesson [6.3](6-3-labels.md)) goes faster, and no one gets a curt answer because you were in a hurry.
- **Tone is part of the work.** A contributor who is treated well comes back.

## 3 · Try it

Twenty minutes in `practice-sandbox`, part on your computer and part on GitHub.

1. Draft your saved replies in a file first, so you can review the wording and keep a copy:

```bash
cd ~/git-practice/practice-sandbox
git switch main
git pull
cat > saved-replies.md <<'EOF'
# Saved replies

### Needs more information

Thanks for the report. Could you add the steps that make it happen, and what you expected to see?

### Duplicate

Thanks. This looks like the same problem as the issue linked above, so I am closing this one to keep the discussion in one place.

### Thanks for the pull request

Thanks for the pull request. I will review it this week. Please link the issue it fixes.
EOF
git add saved-replies.md
git commit -m "Draft saved replies"
git push
```

2. **On GitHub:** in your personal Settings, open the saved replies area and create the three replies (title and body).
3. Make a small branch to practise on:

```bash
git switch -c try-comments
printf '\nTry-out line for comments.\n' >> README.md
git add README.md
git commit -m "Add a line to practice review comments"
git push -u origin try-comments
```

4. **On GitHub:** open a pull request from `try-comments` into `main`. Then:
   - Write a comment with a code block, a link to issue `#1`, and a mention of your own user name. Look at it in Preview first.
   - Add a thumbs-up reaction to the description; do not write "+1".
   - Select a sentence in your own comment and use quote reply.
   - In Files changed, comment on the new README line and write a suggestion that changes its wording. Commit the suggestion. Then resolve that thread.
   - Insert one of your saved replies into a comment.
   - Close the pull request without merging. (Leave the branch; you can delete it with the button on the page.)

**Check your work:** run `node ~/git-github-course/practice/check.mjs 6.6`. It reads only `saved-replies.md` in your sandbox: it is committed, has a title, replies called "Needs more information", "Duplicate" and "Thanks", each with some text under it and none longer than about 600 characters. It cannot see what you do on GitHub, so tick off step 4 yourself. Use the Check it card to try the file's shape first.

**What you should see:** (1) `git pull` says `Already up to date.`; the commit prints `[main a1b2c3d] Draft saved replies` (your ID differs), ` 1 file changed, 13 insertions(+)` and `create mode 100644 saved-replies.md`; the push ends with a `main -> main` line. (3) `Switched to a new branch 'try-comments'`, then `[try-comments a1b2c3d] Add a line to practice review comments` and ` 1 file changed, 2 insertions(+)`; the push lists ` * [new branch]      try-comments -> try-comments` and `branch 'try-comments' set up to track 'origin/try-comments'.` (4) The mention turns into a link to your profile; the issue reference shows the issue's title; the quoted sentence starts with a grey bar; the resolved thread folds into a single line with a "show resolved" link; the page ends with "Closed".

## 4 · In your repo

Read only. Do not post anything at work from this lesson.

- Open a long issue or pull request at work. Which comments helped you? Which ones were "+1" or "any update?" that a reaction could replace?
- Who gets mentioned in your team's threads? Are mentions used to ask for something?
- Are review threads resolved before merge, or left open?

Questions to bring to the team:

- How do we ask for something from a person or team: a mention, a request for review, a message elsewhere?
- Do we use reactions for votes, and do we want a rule for tone in reviews?
- Do we share saved replies for common answers, such as a request for more information?

## 5 · Check yourself

1. Why use a reaction instead of a "+1" comment? **A reaction sends no notification to followers and keeps the discussion short, and it still counts.**
2. What does `@sam` in a comment do? **It notifies Sam and subscribes Sam to the conversation; `@org/team` notifies a whole team.**
3. What does `#12` do? **It links to issue or pull request 12 in the same repository, and shows "mentioned in" on that item.**
4. Where do saved replies live, and whose are they? **In your personal settings; they belong to you and work in every repository.**
5. What does "resolve conversation" do? **It folds a finished review thread away on a pull request; it can be reopened.**

## 6 · Playbook note

In section 6 of your team Git playbook, add a row "Comment etiquette": when to mention people or teams, whether reactions replace "+1", who resolves threads, and one line on tone in reviews. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Basic writing and formatting syntax", "Autolinked references and URLs", "About saved replies" and "Resolving conversations" (check the current pages).
- roadmap.sh, "Git and GitHub": topic names for comments and collaboration (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Issues and pull requests are conversations, and a conversation is only as good as its comments. A comment on GitHub is a small Markdown document. Most of the craft is knowing which small tool to reach for.

Markdown works. Bold, lists, links. The one to use most is the fenced code block: three backticks, the language, the text, three backticks. Put error messages and commands in one, so line breaks survive and people can copy them. Use the Preview tab before you send a long comment.

Mentions. Type at and a name. That person is notified, and now follows the conversation. At organization slash team notifies a team. Mention someone when you need them to do or decide something, and say what. A mention is a tap on the shoulder. Do it five times for visibility, and people stop looking round.

[ pause ]

References. Hash twelve links to item twelve. Paste a commit ID, and it becomes a link with the commit's title. The other side shows mentioned in, so you can follow connections both ways.

Reactions. The little smiley under a comment. Use it instead of a comment that only says plus one. A plus-one comment notifies everyone who follows the issue. A reaction notifies nobody, and it still counts.

Quote reply. Select a sentence and quote it, so the reader sees what you answer. Quote the sentence, not the whole comment.

[ pause ]

Saved replies. If you type the same answer again and again, save it once. They are in your personal settings. Insert them from any comment box. They are yours, and they work in every repository. Change a word or two so the reply fits this person.

And resolving. On a pull request, a line comment starts a thread. When it is dealt with, resolve it, and it folds away. What is still visible is what is still open.

Try it now. Write your saved replies in a file, save them in settings, then open a practice pull request and use every tool once.

[ pause ]

And a note on tone. Say what you saw, not what the author is. Thank people for pull requests, even the ones you decline.

</details>
