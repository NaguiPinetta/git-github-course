# Lesson 5.4 · Your profile and profile README

**Covers:** the public profile page (name, bio, workplace, location, links, avatar); pinned repositories; the special repository whose name is exactly your username and whose README appears at the top of your profile; writing that README locally first; what is wise to share on a profile used for work. **Does not cover:** account security and sign-in (Lesson [5.1](5-1-your-github-account.md)), Markdown syntax (Lesson [5.3](5-3-markdown-on-github.md)), creating and publishing repositories (Lesson [5.5](5-5-creating-repositories-private-and-public.md)) or organization profiles (Lesson [8.2](../m08-teams-organizations-and-projects/8-2-organizations.md)).

## 1 · The idea

Imagine the name badge you wear at a conference. It tells people who you are, what you do, and how to find you. Your **profile** is the same on GitHub: the page at `github.com/<your-username>` that anyone who sees your name in a comment or a pull request can open.

**The profile fields.** In your profile settings you can set:

- a **display name** (it can differ from your username),
- a short **bio**,
- the company or team you work with,
- a location,
- a website and social links,
- a profile picture.

All are optional. Everything you fill in is visible to people who can see your profile, which for a public profile means anybody on the internet. Share what you are happy to have next to your work.

**Pinned repositories.** The profile page can pin a handful of repositories to the top, chosen by you. They are the first thing a visitor sees below the introduction. As of December 2026, you can pin public repositories that you own or have contributed to. Pin what you want to be known for, not whatever is newest.

**The profile README.** GitHub has one special rule. If you create a **public repository whose name is exactly your username**, and put a file called `README.md` in it, GitHub shows that file at the top of your profile page. It is a free-form page that you control. It is ordinary Markdown (Lesson 5.3), so you can use headings, lists, links and images.

For a user named `example-user`, the pieces are:

```
repository name:  example-user
file:             README.md
shown at:         https://github.com/example-user
```

The special treatment only works when the repository is public and the name matches your username (as of December 2026, check the GitHub Docs page "Managing your profile README" if it does not appear). A private repository of that name is just a private repository.

**Write it locally first.** A README is a normal file, so you can write, commit and improve it in Git before anybody sees it. When it is ready, you create the repository on GitHub (Lesson 5.5) and push it.

**What to put in it.** A short README is better than a long one. Useful things:

- who you are in one or two sentences,
- what you work on,
- what you are learning,
- how to reach you or where to read more.

**What to leave out.** Anything you would not want a stranger, a customer or a future employer to read. No private email addresses, phone numbers, client names, internal system names, or details of unreleased work. If your employer has a policy on public profiles, follow it. A profile README is public even if your work is not.

## 2 · Why it matters

- **People will look you up.** When you comment on a repository, others click your name. A clear profile builds trust.
- **It is a safe place to practise.** A README is low risk and teaches the whole loop: write, commit, push, view.
- **Pinned repositories tell your story.** They answer "what does this person work on?" in seconds.
- **Anything public stays public.** Deciding what to share now avoids removing it later (Lesson [5.5](5-5-creating-repositories-private-and-public.md) explains why removal is hard).

## 3 · Try it

Fifteen minutes. The writing happens in your practice folder.

1. Make the folder, with a repository in it. Its name on GitHub would be your username; locally any name works:

```bash
cd ~/git-practice
mkdir profile-readme
cd profile-readme
git init
```

2. Create `README.md`. Replace the name and the lines with your own, keeping to what you are happy to share. The text below is an example:

```bash
cat > README.md <<'EOF'
# Hi, I'm Sam Example

I work on the web team and look after our release notes. This page is a short introduction.

### What I work on

- The team website
- Documentation for new teammates

### Learning right now

- Git and GitHub, one lesson at a time

### Find me

- [Team handbook](https://example.com/handbook)
EOF
```

3. Commit it and look at the result:

```bash
git add README.md
git commit -m "Add profile README"
git status --short
git log --oneline
```

4. In your browser, open your profile settings and fill in a display name and a short bio. Decide, on purpose, what you leave empty.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 5.4`. It looks at `~/git-practice/profile-readme`: a committed `README.md` that starts with a title, has at least one section heading and at least one list item.

**What you should see:** (3) a line such as `[main (root-commit) 85c32ce] Add profile README`, then `1 file changed, 16 insertions(+)`, an empty status (nothing to show means everything is committed), and one log line. Your code will differ. (4) Settings pages in the browser; your profile page shows the fields you filled in.

When you are ready, you will publish it as a repository called exactly your username (after Lesson 5.5) and your profile will show it.

## 4 · In your repo

Look at the profile of a teammate or lead you trust on GitHub, with their permission, and at your own, as a stranger would see it (a private window helps).

- Does your name or bio tell a colleague who you are?
- Is anything shown that you would not want a customer to read?
- If your team has a public organization page, which repositories are pinned there?

Questions to bring to the team:

- Do we use real names and photos on GitHub, or only usernames?
- Is there a company policy about naming the employer on a personal profile?

## 5 · Check yourself

1. What is the exact name of the repository whose README shows on your profile? **Your own username.**
2. What must be true of that repository for the README to show? **It must be public and contain a `README.md`.**
3. What are pinned repositories? **Repositories you choose to show at the top of your profile.**
4. Name two things to keep out of a profile README. **For example private contact details, client names, internal system names or unreleased work.**
5. Why write the README locally first? **It is an ordinary file: you can edit and commit it in Git before anyone sees it.**

## 6 · Playbook note

In section 5 of your team Git playbook, add a row "Profiles": whether people use real names and photos and whether the team names its employer on profiles. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Customizing your profile", "Pinning items to your profile" and "Managing your profile README" (check the current pages).
- roadmap.sh, "Git and GitHub": topic names for the profile and profile README (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of the name badge you wear at a conference. It says who you are, what you do, and how to find you. Your GitHub profile is that badge.

It's the page at github dot com, slash your username. Anyone who sees your name in a comment can open it.

You can fill in a display name, a short bio, the company or team you work with, a location, a website, and a picture. All optional. And on a public profile, all visible to anybody. Share only what you're happy to have next to your work.

[ pause ]

Under the introduction, you can pin repositories. You choose them. Pin what you want to be known for, not whatever happened to be newest.

Then the trick. If you create a public repository whose name is exactly your username, and put a README dot m d in it, GitHub shows that file at the top of your profile. It's a free page, in Markdown.

Write it locally first. It's an ordinary file. You write it, commit it, improve it. When it's ready, you create the repository on GitHub and push.

[ pause ]

Keep it short. Who you are in a sentence or two. What you work on. What you're learning. How to reach you.

And leave things out. No private contact details. No client names. No internal systems. No unreleased work. A profile README is public even if your work is not. If your employer has a policy, follow it.

Try it now. Write the README in your practice folder and commit it. After Lesson 5.5, you'll publish it.

[ pause ]

A last word on the pinned repositories. Treat them like a short portfolio. Choose two or three that show what you do, and make sure each has a clear README. If you have nothing public yet, that is fine: leave them empty, or pin a repository from your team's organization, if it is public and you have contributed to it. A tidy empty profile is better than a messy full one, and you can always add more later.

</details>
