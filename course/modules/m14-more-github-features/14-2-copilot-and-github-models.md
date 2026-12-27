# Lesson 14.2 · Copilot and GitHub Models

**Covers:** what GitHub Copilot does in general (suggestions in the editor, chat, code review, and a coding agent that works on tasks); how an organization controls it with policies; what never to paste into an AI tool; reviewing AI-written code like any other pull request; GitHub Models as a place to try and compare models. **Does not cover:** plans, prices or the list of models, which change often and are not taught here; reviewing pull requests in general (Lesson [7.4](../m07-team-practices/7-4-code-reviews.md)); secrets and the token a workflow gets (Lesson [11.5](../m11-github-actions/11-5-secrets-and-environment-variables.md)); or the security features that catch leaked secrets (Lesson [14.1](14-1-security-features.md)).

## 1 · The idea

Picture a very fast new colleague who has read a huge amount, never tires, and sometimes states something wrong with complete confidence. You would let them draft, explain and suggest. You would not let them merge unchecked. That is the right picture for AI tools in a repository.

**GitHub Copilot** is GitHub's AI assistant. As of December 2026 it works in several places, and the list keeps growing, so think of them by what they do:

- **In the editor**, it suggests the next lines or a whole function as you type. You accept, change or ignore each suggestion.
- **In chat**, you ask questions about code, ask for an explanation of an error, or ask for a change, in the editor, on GitHub or on the command line.
- **In code review**, it can be asked to review a pull request and leave comments, as one more reviewer.
- **As a coding agent**, you give it a task, for example an issue. It works on its own in a separate environment, then opens a pull request for people to review.

**Models.** Copilot and similar tools run on large language models, and several models from different providers are on offer. Which ones, and what each plan includes, changes often. Check the Copilot settings and your organization's documentation instead of this lesson.

**Organization policies.** In an organization, the owners decide who may use Copilot and which features are on. Typical controls: which people or teams get seats, whether the chat, review and agent features are enabled, which models may be chosen, and whether suggestions that match public code are blocked. If your company has rules about AI tools, they are set here, not by each person. Ask what is already decided before you start.

**What not to paste.** Anything you send to a tool leaves your computer. Do not paste:

- **Secrets**: passwords, tokens, private keys, connection strings, `.env` contents.
- **Personal data**: customers' names, emails, records, anything covered by a privacy law or contract.
- **Confidential material** your company has not cleared: unreleased plans, other people's code under a licence that forbids sharing.

Replace real values with obvious fakes before you ask a question. Editor tools may also read the files you have open, so close the `.env` file first.

**Review AI-written code like any pull request.** A suggestion that compiles is not a suggestion that is right. Treat it as a pull request from a stranger: read every line, run it, test the edges, and look for hard-coded keys, leftover debug lines, missing validation and invented functions or packages that do not exist. The person who commits it owns it. "The AI wrote it" is not an answer in a review.

**GitHub Models** is a place on GitHub where you can try and compare AI models: write a prompt, run it against different models side by side, adjust the settings, and see the answers. It is for experiments and for choosing a model for something you build, not for your repository's code. As of December 2026, access and limits depend on your account and plan; read what the page says.

## 2 · Why it matters

- **Speed without review is how mistakes reach `main`.** The review habit you built in Module 7 matters more, not less.
- **Data leaves the building.** One pasted `.env` file is a leak and a key to rotate.
- **A policy beats a guess.** If the team has not said what is allowed, each person invents their own rule.
- **You can compare before you commit to a model.** Trying a prompt on several models costs minutes and avoids a poor choice.

## 3 · Try it

Fifteen minutes, in a new practice folder. No AI tool is needed: you play the reviewer of a suggestion, then write a short policy.

1. Make a tiny project with one good function:

```bash
cd ~/git-practice
git init ai-review
cd ai-review
cat > total.js <<'EOF'
export function total(prices) {
  return prices.reduce((sum, p) => sum + p, 0);
}
EOF
git add total.js
git commit -m "Add total()"
```

2. Pretend an assistant "improved" it. The token below is fake. Overwrite the file, then read the change as a reviewer:

```bash
cat > total.js <<'EOF'
// Sends the order total to our billing service.
const API_KEY = "ghp_EXAMPLE1234567890abcdef"; // a fake token for this lesson

export function total(prices) {
  console.log("prices:", prices);
  return prices.reduce((sum, p) => sum + p);
}

export async function send(sum) {
  await fetch("http://billing.example.com/api?key=" + API_KEY + "&sum=" + sum);
}
EOF
git diff
```

3. Look for the risky lines mechanically too:

```bash
git grep -n -E 'ghp_|API_KEY|http://|console\.log'
```

4. List on paper what you would put under "Must fix" and "Nits" in a review, then throw the suggestion away:

```bash
git restore total.js
git status --short
```

5. Write a short team policy and commit it:

```bash
cat > ai-policy.md <<'EOF'
# AI assistant policy

## What AI may help with

Drafting tests, explaining unfamiliar code, suggesting names and first drafts of documentation.

## Never paste

Passwords, tokens and keys; customer or personal data; code under a licence that forbids sharing;
anything marked confidential.

## Review

AI-written code goes through the same pull request review as any other code. The author can explain every line.
EOF
git add ai-policy.md
git commit -m "Add an AI assistant policy"
```

Use the Check it card after this one.

**What you should see:** (1) A commit `Add total()` with `1 file changed`. (2) A diff with green `+` lines for the comment, the token, the `console.log`, the second function, and a red `-` line for the old `reduce` with `, 0`. (3) Three matches: line 2 (the token), line 5 (`console.log`) and line 10 (`http://` and the key in the address). (4) Nothing printed by `git status --short`: the file is back as it was. The problems you should have spotted: a hard-coded token, a token in the web address, `http` instead of `https`, a leftover debug line, and `reduce` without the starting value `0`, which now crashes on an empty list. (5) A commit `Add an AI assistant policy`; your hash differs.

## 4 · In your repo

Nothing here changes a setting.

- Ask your lead, or look in the organization's settings if you may see them: is Copilot or another AI tool allowed at work? Which features, which people, and what do the company's rules say about code and data?
- Look at your last three merged pull requests. Could you tell which parts were written with help? Should a pull request say so?
- Search for what must never reach a tool: `git grep -n -E 'password|secret|token' -- ':!*.lock'` lists lines to look at before anyone pastes a file into a chat.

Questions to bring to the team:

- Which AI tools may we use, for which kinds of code, and who decides?
- What may never be pasted, and where do we write that down?
- Do we ask authors to say when a pull request was written with an AI tool?

## 5 · Check yourself

1. Name three things Copilot can do, in general terms. **Suggest code in the editor, answer questions in chat, review a pull request, or work on a task as a coding agent and open a pull request.**
2. Who decides which Copilot features a company's people may use? **The organization's owners, through the organization's policies.**
3. Give two kinds of content you must not paste into an AI tool. **Secrets such as tokens and keys, and personal or confidential data.**
4. An assistant wrote a function and the tests pass. Is review still needed? **Yes: read it like any pull request, because passing tests do not show leaked keys, odd behaviour on edge cases or invented code.**
5. What is GitHub Models for? **Trying and comparing AI models with prompts, for experiments and for choosing a model, not for editing your repository.**

## 6 · Playbook note

In section 14 of your team Git playbook, write one line: may the team use AI tools on work code, and what must never be pasted into them? Mark it decided, guess (?) or open, and name who owns the answer.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs, "GitHub Copilot" (features, policies for organizations) and "GitHub Models".
- Your own organization's rules on AI tools and data, which take precedence over any course page.
- roadmap.sh, "Git and GitHub": topic names "GitHub Copilot" and "GitHub Models" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture a very fast new colleague. They have read a huge amount. They never get tired. And now and then they state something wrong with total confidence. You'd let them draft, explain and suggest. You would not let them merge unchecked.

That's the right picture for AI tools in a repository.

GitHub Copilot works in several places. In the editor, it suggests the next lines. In chat, you ask about code and errors. In code review, it can comment on a pull request. And as a coding agent, you hand it a task, and it opens a pull request for people to review.

In an organization, the owners set the rules: who gets it, which features are on, which models you may pick. Ask what's already decided before you start.

[ pause ]

Now the rule that matters most. Whatever you paste leaves your computer. So never paste secrets, personal data, or confidential material. Swap real values for obvious fakes first, and close your dot-env file.

And review AI-written code like a pull request from a stranger. Read every line. Look for hard-coded keys, leftover debug lines, missing checks, and functions that don't exist. The person who commits it owns it.

GitHub Models is a place to try and compare models side by side with the same prompt. Use it for experiments and for choosing, not for editing your code.

In the practice repo you'll play reviewer on a bad suggestion, then write a short policy: what AI may help with, what to never paste, and how it's reviewed.

</details>
