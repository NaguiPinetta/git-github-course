# Lesson 6.7 · GitHub Discussions

**Covers:** what **Discussions** are for, compared with issues; categories and their formats (open talk, Q&A with a marked answer, announcements, polls); turning Discussions on in a repository's settings; moving an issue into a discussion, and creating an issue from a discussion; pointing newcomers to the right place. **Does not cover:** issues and their forms (Lesson [6.2](6-2-issues.md)), organization-wide discussions and teams (Module [8](../m08-teams-organizations-and-projects/8-2-organizations.md)) or moderation tools in general (Lesson [14.1](../m14-more-github-features/14-1-security-features.md)).

## 1 · The idea

An issue is a task card: it has an owner and an end, and it is "done" when it is closed. But a lot of what people want to say to a project is not a task. "How do I set this up on Windows?" "Would anyone use a dark theme?" "We are releasing next week." Put these in issues and the list fills with items that nobody can close, so real work disappears among them.

**Discussions** is a separate area of a repository for that kind of conversation, a bit like a forum or a notice board attached to the project. It is off until someone switches it on. Each discussion has a title, a first post, replies, and, if its category allows, threaded answers to a reply.

**The rule of thumb:** if the outcome is a change someone will make, it is an **issue**. If the outcome is an answer, an opinion or an announcement, it is a **discussion**. A discussion can turn into an issue once it settles into "yes, let us build that".

**Categories.** Every discussion lives in a category, and the category decides the format. When you switch Discussions on, GitHub usually creates a starter set (as of December 2026): General, Ideas, Q&A, Show and tell, Polls and Announcements. The four formats are:

- **Open-ended discussion:** a conversation with replies, for general talk and ideas.
- **Question and answer:** replies can be marked as **the answer**. The discussion's author, and people with enough access, press a button on one reply, and the discussion shows as answered with that reply pinned under the question. The next person with the same question finds the answer without reading the thread.
- **Announcement:** only maintainers can start one, and everyone may comment. Good for releases and changes of plan.
- **Poll:** a question with a few options. People vote, and the results show as bars.

Maintainers can edit the categories, add their own ("Deployment help") and choose each one's format, in the Discussions settings. People can upvote discussions and replies, so popular questions rise.

**Turning it on.** In the repository's Settings, in the General area under the features list, there is a checkbox for Discussions. Switching it on adds a Discussions tab. For a team repository this is a team decision, because someone then has to read it.

**Between issues and discussions.** A maintainer can move an issue into Discussions when it turns out to be a question: the issue page has a way to convert it to a discussion, and you choose the category. The issue's text and comments come with it. In the other direction, a discussion can produce a new issue: the discussion's menu offers to create an issue from it, which is a fresh issue linking back to the discussion. It is not an exact undo, because the discussion stays where it is, so look at what the page says before you press. Both are useful in triage (Lesson [6.3](6-3-labels.md)): "this is a question, I have moved it to Discussions, where it can be answered".

**Pointing people to the right place.** Most newcomers will not know the rule of thumb. Tell them where to go in three places: the `contact_links` in your issue chooser (Lesson [6.2](6-2-issues.md)), a "Getting help" section in the README, and a saved reply (Lesson [6.6](6-6-comments-mentions-reactions-and-saved-replies.md)) for moving things over. Discussions can also have forms, in `.github/DISCUSSION_TEMPLATE/`, one file per category, shaped like issue forms. You will not need them at the start.

**Cost.** One more place to watch. A discussion area nobody answers is worse than none, because the question sits there unanswered with the project's name above it. Switch it on when someone is ready to read it.

## 2 · Why it matters

- **It keeps the issue list for work.** Questions and ideas get a home, and open issues mean "something to do".
- **Answers become findable.** A marked answer in Q&A helps every later reader, and search engines can find it.
- **An announcement place reaches everyone who follows the project.** Maintainers do not need a separate mailing list.
- **A decision about Discussions is a decision about people's time.** Who answers, and how fast?

## 3 · Try it

Twenty minutes in `practice-sandbox`, mostly on GitHub, then one change on your computer.

1. **On GitHub:** in the repository's Settings, General area, switch on Discussions. Open the new Discussions tab and read the categories.
2. **On GitHub:** start a discussion in the Q&A category, for example "Which merge method should my team use?". Write a reply to it, and mark your reply as the answer.
3. **On GitHub:** start a poll in the Polls category with three options, and cast your vote.
4. **On GitHub:** in the Issues area, open a new issue (blank, or from your form) titled "How do I add a collaborator?". Then convert it to a discussion in the Q&A category. Check that it is now in Discussions and gone from the open issues. Open it, and look in its menu for the way to create an issue from a discussion. You do not have to use it.
5. **On your computer:** tell newcomers where to go. Add a section to the README, with your own user name in both links, then commit and push:

```bash
cd ~/git-practice/practice-sandbox
git switch main
git pull
printf '\n## Getting help\n\n- Questions and ideas: [Discussions](https://github.com/<your-username>/practice-sandbox/discussions)\n- Bugs and tasks: [Issues](https://github.com/<your-username>/practice-sandbox/issues)\n' >> README.md
git add README.md
git commit -m "Add Getting help section"
git push
```

**Check your work:** run `node ~/git-github-course/practice/check.mjs 6.7`. It reads only your repository: the README has a "Getting help" section with a link to `.../practice-sandbox/discussions` and one to `.../practice-sandbox/issues`, you replaced `<your-username>`, everything is committed, and the commit is pushed. It cannot see GitHub's settings, so check steps 1 to 4 yourself. Use the Check it card to try the section first.

**What you should see:** (1) A Discussions tab appears in the repository, with the starter categories. (2) The discussion shows an "Answered" mark and your reply is pinned under the question. (3) A poll with three bars. (4) The converted item now sits in Discussions and the issue count dropped by one. (5) `git pull` says `Already up to date.`; the commit prints `[main a1b2c3d] Add Getting help section` (your ID differs) and ` 1 file changed, 5 insertions(+)`; the push ends with a `main -> main` line. The README on GitHub shows a "Getting help" heading with two links.

## 4 · In your repo

Read only. Switching Discussions on or off at work is a team decision.

- Is Discussions on in your repository? If so, how many discussions have no answer, and how old is the oldest?
- Look at your open issues. How many are really questions or ideas, and could be discussions?
- Where does a newcomer find out where to ask a question: the README, the issue chooser, or nowhere?

Questions to bring to the team:

- Do we want Discussions, and who answers questions there, within how long?
- Which categories do we need, and who may post announcements?
- Where do questions go today, and does everyone know that?

## 5 · Check yourself

1. When is something an issue and when a discussion? **An issue is work with an owner and an end; a discussion is a question, an idea or an announcement whose outcome is an answer or an opinion.**
2. What does marking an answer do in a Q&A discussion? **It shows the discussion as answered and puts that reply under the question, so later readers find it quickly.**
3. Who can start an announcement? **Only maintainers; everyone can comment.**
4. Where do you switch Discussions on? **In the repository's Settings, in the General area, in the features list.**
5. Why can a Discussions area without answers be worse than none? **Questions sit unanswered under the project's name, and people read the silence as neglect.**

## 6 · Playbook note

In section 6 of your team Git playbook, add a row "Issues or Discussions": where questions, ideas and announcements go, who answers and how fast. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About discussions", "Enabling or disabling GitHub Discussions for a repository", "Managing categories for discussions" and "Moderating discussions" (check the current pages).
- roadmap.sh, "Git and GitHub": topic names for Discussions (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

An issue is a task card. It has an owner and an end. It is done when it is closed.

But much of what people say to a project is not a task. How do I set this up on Windows? Would anyone use a dark theme? We release next week. Put these in issues, and the list fills with things nobody can close, and the real work gets lost.

Discussions is a separate area of a repository for that kind of talk, like a notice board attached to the project. It is off until someone turns it on, in Settings, in the General area.

[ pause ]

The rule of thumb. If the outcome is a change someone will make, it is an issue. If the outcome is an answer, an opinion or an announcement, it is a discussion. A discussion can become an issue once it settles into: yes, let us build that.

Every discussion lives in a category, and the category decides the format. Open talk. Question and answer, where one reply can be marked as the answer and sits under the question. Announcements, which only maintainers can start. And polls, with options and bars. As of December 2026 GitHub makes a starter set of categories when you switch it on, and maintainers can edit them.

[ pause ]

Between issues and discussions. A maintainer can convert an issue into a discussion when it turns out to be a question. And a discussion can create a new issue that links back. It is not an exact undo, so read the page before you press.

Tell newcomers where to go. Three places: the links in your issue chooser, a Getting help section in the README, and a saved reply for moving things over.

One warning. Discussions is one more place to watch. A discussion area that nobody answers is worse than none, because the silence sits under your project's name.

Try it now. Switch it on in your sandbox, ask a question, mark an answer, run a poll, convert an issue, and add the Getting help section to the README.

[ pause ]

At work, decide before you switch it on: who answers, and how fast?

</details>
