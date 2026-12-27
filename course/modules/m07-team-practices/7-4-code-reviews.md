# Lesson 7.4 · Code reviews

**Covers:** what a reviewer looks for; writing kind and specific comments; the difference between a request and a suggestion, and between a blocking and a non-blocking comment (the `nit:` habit); how fast to answer; the author's side of a review; approving, requesting changes and commenting; a review checklist. **Does not cover:** opening and merging a pull request (Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md)), how to write the pull request itself (Lesson [7.3](7-3-pull-request-guidelines.md)), requiring reviews from the right people with code owners (Lesson [8.3](../m08-teams-organizations-and-projects/8-3-teams-and-code-owners.md)), or the comment tools such as mentions and reactions (Lesson [6.6](../m06-collaborating-on-github/6-6-comments-mentions-reactions-and-saved-replies.md)).

## 1 · The idea

Think of a second pair of eyes on a recipe before it goes into the cookbook. The reviewer is not there to judge the cook. The reviewer checks that the recipe works, that a stranger could follow it, and that nothing in it will surprise the people who eat the dish.

A **code review** is that second look at a pull request, before it is merged. A good review is a conversation about the change, between people who both want it to be good.

**What reviewers look for**, roughly in this order:

1. **Does it do what the description says?** Compare the diff with the pull request's purpose (Lesson [7.3](7-3-pull-request-guidelines.md)). Is anything missing, or anything unrelated?
2. **Is it correct?** Look for wrong results at the edges: empty input, a value of zero, a negative number, something much larger than expected.
3. **Is it tested?** Is there a test, or a clear way to try it, and does it cover the new behaviour?
4. **Is it safe?** No secrets in the diff, no unchecked input, nothing that exposes data it should not.
5. **Can the next person read it?** Clear names, small functions, comments that explain why. Leftovers such as debug output count here.
6. **Does it fit the project?** Same style, same structure as the code around it.

Leave formatting and style to automatic tools (a formatter and a linter in the checks), so people can spend their attention on the rest.

**Kind and specific comments.** Write about the code, not the person: "This loop never ends when the list is empty", not "you forgot". Say what you see, why it matters and, when you can, what you would do. Ask questions when you are not sure ("What should happen if the discount is above 100?"). Say what is good too: a short "nice, this is easier to read" costs nothing.

**Request or suggestion.** Make clear which one you mean.

- A **request** says the change cannot merge as it is: "Please remove this debug line."
- A **suggestion** offers an option the author may take or leave: "You could name this `percent`." GitHub can show a suggestion as a ready-made edit that the author applies with one click.

**Blocking or not.** Mark the small stuff so the author knows what really matters. A common habit is a prefix: `nit:` for a tiny matter of taste that should not hold up the merge ("nit: two blank lines here"), `question:` for something you need explained, and no prefix for something that must change. Agree on the words as a team.

**Response time.** A pull request waiting for days blocks the author and invites bigger, riskier changes. Teams agree a time, for example "a first answer within one working day". It does not mean a full review; it means the author is not left in silence.

**The author's side.** Answer every comment, even with "Done" or "I disagree because ...". Do not take comments personally: they are about the diff. Push fixes while the review is open, and say when you are ready for another look. If a thread goes back and forth more than twice, talk in person or on a call, then write down the result.

**Approving.** On GitHub a reviewer can leave three kinds of review: **Comment** (feedback only), **Approve** (I read it and I am happy for it to merge) and **Request changes** (this must change first). Approving means you read all of it. If you only looked at part, say which part. Who must approve which files can be made automatic with code owners (Lesson [8.3](../m08-teams-organizations-and-projects/8-3-teams-and-code-owners.md)).

## 2 · Why it matters

- **Reviews catch what the author cannot see.** Authors read what they meant, reviewers read what is there.
- **Knowledge spreads.** More than one person knows how each part works, so nobody is a single point of failure.
- **Tone decides whether reviews work.** Harsh or vague comments make people avoid review or avoid asking for it.
- **A written checklist keeps reviews even.** Every pull request gets the same basic questions, whoever the reviewer is.

## 3 · Try it

Fifteen minutes. This time you are the reviewer. Use the repository from Lesson [7.3](7-3-pull-request-guidelines.md). If you do not have it, build it:

```bash
bash ~/git-github-course/practice/m07-review-me.sh
```

1. Go to the repository and read the author's commit message:

```bash
cd ~/git-practice/review-me
git switch feature/31-order-discount
git show --stat HEAD
```

2. Read the change as GitHub would show it:

```bash
git diff main...HEAD
```

3. Write your review in a file named `review.md` in the same folder, with a title line and the sections `Must fix`, `Suggestions`, `Nits` and `Verdict`. Each comment says what, why and, where you can, how. Use `###` for the sections. This is a shape to adapt, not the only answer:

```markdown
# Review of feature/31-order-discount

### Must fix
- order.js, the `console.log` line: please remove it. It prints on every call and would fill the logs.

### Suggestions
- A discount above 100 gives a negative total. Could we reject it, or cap it? What should happen?
- Could you add a test for 0 and for 10 per cent?

### Nits
- nit: `discount / 100` could be a named value such as `rate`.

### Verdict
Request changes: the debug line has to go. Everything else can wait.
```

Do not commit `review.md` and do not change `order.js`: a review is feedback, and the author makes the changes.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 7.4`. It looks at `~/git-practice/review-me`: the author's branch is untouched, and `review.md` has the four sections and mentions the `console.log` line.

**What you should see:** (1) `Already on 'feature/31-order-discount'`, then the commit message `Add discount to the order total` with its body, and `order.js | 7 ++++++-`, `1 file changed, 6 insertions(+), 1 deletion(-)`; the ID and date differ. (2) A diff of `order.js` with six added lines: the new comment, the new parameter, the `console.log`, and the discount block. (3) No output; `git status --short` shows `?? review.md` (and `?? pr-description.md` if you did Lesson 7.3).

## 4 · In your repo

Read a few finished reviews, read-only, on GitHub (Pull requests, Closed, open a few and read the Conversation).

- Are comments specific and polite? Do they say why?
- Is it clear which comments blocked the merge and which did not?
- How long did the first answer take? How many people reviewed, and did anyone only click Approve?

Questions to bring to the team:

- What is our response time for a first answer, and what do we do when someone is away?
- Which prefixes do we use (`nit:`, `question:`) and what does each one mean?
- How many approvals do we need, and may an author merge their own pull request?

The ready-made checklist is in the [contributing guide and review checklist](../../kit/contributing-and-review.md).

## 5 · Check yourself

1. Name three things a reviewer looks for. **For example: it does what the description says, it is correct and tested, it is safe, it is readable, it fits the project.**
2. What does `nit:` tell the author? **The comment is a small matter of taste that should not block the merge.**
3. What is the difference between a request and a suggestion? **A request must be done before merging; a suggestion is an option the author may take or leave.**
4. What are the three kinds of review on GitHub? **Comment, Approve and Request changes.**
5. What should an author do with every comment? **Answer it: do the change, or explain why not.**

## 6 · Playbook note

In section 7 of your team Git playbook, write the review rules: the response time, the comment prefixes (`nit:` and others), how many approvals are needed, and whether authors may merge their own pull requests. Mark each decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "About pull request reviews", "Reviewing proposed changes in a pull request" and "Incorporating feedback in your pull request" (including suggested changes).
- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 5, "Distributed Git".
- roadmap.sh, "Git and GitHub": topic name "Code reviews" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a second pair of eyes on a recipe before it goes into the cookbook. The reviewer isn't there to judge the cook. They check that the recipe works, that a stranger could follow it, and that nothing will surprise the people who eat it.

A code review is that second look, on a pull request, before it's merged.

What do reviewers look for? Does it do what the description says? Is it correct at the edges: empty input, zero, a huge value? Is it tested? Is it safe: no secrets, no unchecked input? Can the next person read it? And does it fit the project? Leave formatting to automatic tools.

[ pause ]

How you say it matters. Write about the code, not the person. Say what you see, why it matters, and what you'd do. Ask questions when you're unsure. And say what's good.

Make clear what kind of comment it is. A request has to change before the merge. A suggestion is an option. And mark the small stuff: "nit" means a tiny matter of taste that shouldn't block anything.

Agree on a response time. A pull request waiting for days blocks the author. A first answer within a working day is a common goal.

[ pause ]

Authors: answer every comment. Do the change, or say why not. It's about the diff, not about you.

Reviewers: you can comment, approve, or request changes. Approve means: I read it, and I'm happy to see it merged.

Try it. Review the practice pull request. Find the debug line. Write your review with must-fix, suggestions, nits and a verdict. Then read three finished reviews at work, and ask: which comments blocked the merge?

</details>
