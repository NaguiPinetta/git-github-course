# Lesson 5.3 · Markdown on GitHub

**Covers:** the Markdown that GitHub shows as formatted text (GitHub Flavored Markdown): headings, emphasis, lists, task lists, links, images, code blocks with a language, tables, quotes, alerts, footnotes, mentions and issue references, links between files in a repository, and previewing. **Does not cover:** the README as a project's front page (Lesson [5.6](5-6-the-project-readme.md)), the profile README (Lesson [5.4](5-4-your-profile-and-profile-readme.md)) or issue and pull request templates (Lesson [6.2](../m06-collaborating-on-github/6-2-issues.md) and Lesson [6.4](../m06-collaborating-on-github/6-4-pull-requests.md)).

## 1 · The idea

Imagine writing a note on a typewriter, where you cannot change the font. To mark a title you underline it with dashes, to mark a list you start lines with a dash. **Markdown** is that habit written down as rules. You type plain text with a few simple marks, and a program turns it into a nicely formatted page. The file stays readable even without the program, which is why it suits Git: every change shows as a clean line-by-line difference.

GitHub shows files ending in `.md` as formatted pages, and uses Markdown in issues, pull requests, comments and the wiki. Its version, **GitHub Flavored Markdown (GFM)**, adds a few extras. These are the pieces you will use every day.

````markdown
# Title
### A smaller heading

Some **bold**, some *italic*, some `code`.

- A bullet
- Another bullet
  - A nested bullet

1. A numbered step
2. The next step

- [x] A finished task
- [ ] An open task

[Link text](https://example.com)
![Description of the picture](images/logo.png)

> A quotation or a note
````

- **Headings** start with `#`; more `#` marks mean a smaller heading (up to six). GitHub builds a clickable outline of them.
- **Task lists** are bullets that start with `[ ]` or `[x]`. In issues and pull requests the boxes can be ticked with a click.
- **Images** look like links with a leading `!`. The text in square brackets is the description that screen readers speak, so write a real one.
- **Links** can point to a web address or, inside a repository, to another file by a **relative path**: `[guide](docs/guide.md)` opens `docs/guide.md` from the folder of the current file, and it keeps working on every branch and every copy of the repository.

**Code blocks** use three backticks. Name the language after them and GitHub colours the code:

````markdown
```bash
git status --short
```
````

**Tables** use `|` and a line of dashes under the header:

````markdown
| Command | What it does |
|---|---|
| `git add` | Stages a change |
````

**Alerts** are GitHub's own extra. A quote whose first line is `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]` is shown as a coloured box. They work on GitHub and in some other tools, but a plain Markdown viewer shows an ordinary quote:

````markdown
> [!NOTE]
> Useful information that people should know.
````

**Footnotes** put a small number in the text and the note at the bottom of the page: write `text[^1]` in the sentence and `[^1]: The note.` on a line of its own.

**Mentions and references** only mean something on GitHub, in issues, pull requests and comments:

- `@username` mentions a person (they get a notification); `@org/team` mentions a team.
- `#123` links to issue or pull request number 123 in the same repository, and `owner/repo#123` to another repository's.
- A commit's full or short ID turns into a link to that commit.

**Preview before you post.** The editing box on GitHub has a tab to switch between writing and previewing. Most code editors have a Markdown preview too. A blank line separates paragraphs; one line break alone is often not enough, so preview first.

As of December 2026 GitHub supports all the pieces above. If something does not render, check the GitHub Docs page "Basic writing and formatting syntax" for the current list.

## 2 · Why it matters

- **You will write Markdown daily.** Issues, pull request descriptions, READMEs and the wiki all use it.
- **Readable source means readable diffs.** A change to one sentence is one changed line in review.
- **Relative links survive moves.** A link to a file by relative path works on every branch and every clone.
- **Alerts and task lists make pages useful,** not just pretty: a reader sees the warning and a reviewer sees what is still open.

## 3 · Try it

Fifteen minutes, in your practice folder.

1. Make a repository for the exercise:

```bash
cd ~/git-practice
mkdir markdown-lab
cd markdown-lab
git init
```

2. Create `cheatsheet.md` with the command below (copy the whole block, up to and including the last `EOF` line). It uses a heading, bold and italic, a link, nested and numbered lists, a task list, a code block with a language, a table, an alert and a footnote:

````bash
cat > cheatsheet.md <<'EOF'
# Markdown cheat sheet

A **short** page with *every* piece I use at work. See [the Git docs](https://git-scm.com/doc).

### Lists

- First item
- Second item
  - A nested item

1. Step one
2. Step two

### Tasks

- [x] Create the file
- [ ] Preview it on GitHub

### Code

Run this to see the state of your work:

```bash
git status --short
```

### Table

| Command | What it does |
|---|---|
| `git add` | Stages a change |
| `git commit` | Saves the staged changes |

> [!NOTE]
> Alerts like this one are a GitHub feature, not plain Markdown.

A footnote[^1] goes here.

[^1]: The note text appears at the bottom of the page.
EOF
````

3. Check it and commit it:

```bash
wc -l cheatsheet.md
git add cheatsheet.md
git commit -m "Add Markdown cheat sheet"
git log --oneline
```

4. Open `cheatsheet.md` in an editor with a Markdown preview, if yours has one, and look at the result. You will push this file to GitHub in Lesson [5.5](5-5-creating-repositories-private-and-public.md) and see GitHub's own rendering.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 5.3`. It looks at `~/git-practice/markdown-lab`: a committed `cheatsheet.md` with a title, a task list, a code block with a language, a table, an alert and a link.

**What you should see:** (3) `wc -l` prints `39 cheatsheet.md`, and the log shows one line such as `6ff4e71 Add Markdown cheat sheet`; your code will differ. (4) A big title, bullet and numbered lists, two check boxes (one ticked), a grey code box, a two-column table, a coloured note box and a small superscript number linking to the footnote.

## 4 · In your repo

Open the README of your work repository on GitHub.

- Which of the pieces above does it use? Is there anything that looks broken, such as a table that shows as plain text (usually a missing dashes line)?
- Do its links to other files in the repository use relative paths, or full web addresses that break on a different branch?
- Does it use `@mentions` for people who have left?

Questions to bring to the team:

- Do we write Markdown with one sentence per line (easier to review) or long paragraphs?
- Do we use alerts and task lists, or keep documents plain?

## 5 · Check yourself

1. How do you write a heading in Markdown? **Start the line with `#`; more `#` characters mean a smaller heading.**
2. Which line creates a task-list item that is not yet done? **`- [ ] item`.**
3. Why name a language after the three backticks of a code block? **GitHub then colours the code for that language.**
4. What does `owner/repo#123` do on GitHub? **It links to issue or pull request 123 in another repository.**
5. Why prefer a relative link such as `docs/guide.md` for a file in the same repository? **It keeps working on every branch and every copy of the repository.**

## 6 · Playbook note

In section 5 of your team Git playbook, add a row "Markdown style": for example one sentence per line, whether alerts are allowed, and who reviews documentation. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Basic writing and formatting syntax" and "About writing and formatting on GitHub" (check the current pages).
- GitHub Flavored Markdown specification, published by GitHub, and the CommonMark specification it builds on.
- roadmap.sh, "Git and GitHub": topic name for Markdown (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture a typewriter where you can't change the font. To mark a title you underline it with dashes. To start a list you put a dash at the start of each line. Markdown is that habit, written down as rules.

You type plain text with a few marks. A program turns it into a formatted page. And the file stays readable even without the program. That's why it suits Git. A change to one sentence shows up as one changed line.

[ pause ]

GitHub shows any file ending in dot m d as a formatted page, and uses Markdown in issues, pull requests and comments. Its version is called GitHub Flavored Markdown.

Headings start with a hash. More hashes, smaller heading. Bold goes between double stars. Italic between single ones. Bullets start with a dash. Numbers start with one, a dot and a space.

A task list is a bullet with square brackets. Empty brackets for open, an x for done. In issues, you can tick them with a click.

Links are text in square brackets, then the address in round brackets. Put an exclamation mark in front and it becomes an image. Write a real description for the image. Screen readers read it out.

[ pause ]

Code goes between three backticks. Put the language after them, and GitHub colours it. Tables use pipes, with a line of dashes under the header.

GitHub adds extras. Alerts: a quote whose first line is note in square brackets with an exclamation mark, and GitHub draws a coloured box. Footnotes. At-mentions for people. A hash and a number for an issue.

And one habit: use relative links between files in the same repository. They keep working on every branch.

[ pause ]

Try it now. Make a cheat sheet with a bit of everything, preview it, and commit it. You'll see GitHub's own rendering of it in Lesson 5.5.

[ pause ]

Two small habits are worth learning early. First, preview before you post. A comment with a broken table is easy to fix before it is sent and annoying afterwards. Second, keep one sentence per line when you can. Git compares files line by line, so a reviewer then sees exactly which sentence changed. These habits cost nothing and make every document your team writes easier to read and to review.

</details>
