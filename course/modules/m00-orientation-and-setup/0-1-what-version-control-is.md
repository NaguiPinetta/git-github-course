# Lesson 0.1 · What version control is

**Covers:** the problem version control solves (many copies of one set of files, lost work, unclear who changed what); the four things it gives you: snapshots, history, collaboration and undo; the words **version control**, **version** and **repository**. **Does not cover:** which tools exist and how Git differs from the others (Lesson [0.2](0-2-git-other-version-control-systems-and-github.md)), installing Git (Lesson [0.3](0-3-installing-and-configuring-git.md)), or how a Git repository stores its snapshots (Lesson [1.1](../m01-repository-basics/1-1-what-a-repository-is.md)).

## 1 · The idea

You have probably seen a folder like this:

```
report.docx
report-v2.docx
report-final.docx
report-final-FINAL.docx
report-final-FINAL-reviewed-by-Sam.docx
```

Nobody planned it. Each copy was a small act of caution: "I will keep the old one, just in case." But now you cannot tell which file is current, what changed between two of them, or who made the change. And if Sam also edited `report-final.docx` on a different day, someone has to merge the two by hand.

**Version control** is a tool that does this job properly. Instead of you copying files and inventing names, the tool keeps the copies, names them, orders them and remembers who made each one. You keep working in one set of ordinary files.

Think of a photo frame and a photo album. A frame shows only the picture of today. An album keeps every photo, in order, with a date and a note on the back. Version control turns your project folder from a frame into an album, and lets you open the album at any page.

Four ideas make this work:

- **Snapshots.** At moments you choose, you tell the tool "save the project as it is now". Each saved state is a **version** (Git calls it a **commit**, from Lesson 1.2). A version holds the whole project at that moment, not only the file you edited.
- **History.** The versions are kept in order. You can list them, open any one, and see what changed between two of them.
- **Collaboration.** Several people can work on the same project at the same time, each in their own copy, and the tool helps bring their work together.
- **Undo.** Because every earlier version is kept, a mistake is rarely final. You can go back to a version, or take back one change and keep the rest.

Each snapshot comes with a short **message** you write, such as "Fix the totals in table 2". Over time the messages become a diary of the project.

The place where all this is stored is called a **repository** (often shortened to **repo**). In practice it is your project folder plus a hidden record of every version. Lesson 1.1 opens it up.

One boundary is worth stating early. Version control works best on text files: code, documents written in Markdown, configuration, data tables. It can store any file, including images and Word documents, but it cannot show you what changed inside them line by line, and big binary files make a repository heavy. Lesson 13.5 returns to that.

## 2 · Why it matters

- **You can try things without fear.** If an experiment goes wrong, you go back to the last good version instead of hoping you kept a copy.
- **"Who changed this, when and why?" has an answer.** The history records the author, the date and the message, so you stop guessing.
- **People can work in parallel.** Two people editing the same project no longer means taking turns or emailing files around.
- **The project has one agreed state.** Everyone can point at the same version and say "this is what we shipped".

## 3 · Try it

Ten minutes, no terminal and no installation. You will feel the problem first, by solving it the hard way.

1. On your Desktop, make a folder called `copy-experiment`. Inside it, create a plain text file `report.txt` with three lines: a title, one sentence about last month, one sentence about next month. Save it.
2. Save a copy as `report-v2.txt`. In the copy, change the title and delete the sentence about last month. Save.
3. Save a copy of `report-v2.txt` as `report-final.txt`. Add a new sentence at the end. Save.
4. Save a copy of `report-final.txt` as `report-final-FINAL.txt` and correct a typo in it. Save.
5. Now answer, using only the files:
   - Which file is the newest? How do you know?
   - What exactly changed between `report-v2.txt` and `report-final-FINAL.txt`?
   - Can you get back the sentence about last month? From which file?
   - A colleague emails you their own edited `report-final.txt`. What do you do with it?
6. Write one sentence on a piece of paper: what would you want a tool to do for you here?

**What you should see:** (1) to (4) four files with different content and names that hide it. (5) The newest file is the one you made last, but only because you remember the order; the file names do not say it, and the dates in the folder only say when you saved. To find what changed you must open the files side by side and compare them yourself. The deleted sentence is only in `report.txt`, and only because you happened to keep it. Your colleague's file is a second "final": you must read both and merge them by hand. (6) Most people write something like "keep every version in order, show me what changed, and let two people work together". That sentence is a good description of version control.

## 4 · In your repo

This lesson is about the problem, so the first step is to see how your team handles it today. No terminal is needed.

- Open the folder of your work project in your file manager. Turn on hidden files (on macOS, press Command, Shift and the full stop key in Finder; on Windows, use the View menu in File Explorer and tick the option for hidden items).
- Look for a folder called `.git`. If it is there, the project is already under Git, and the course will use it. If it is not there, the project may be in another tool (Lesson 0.2) or have no version control at all.
- Count how many "final" or "copy of" style files you can find in shared folders your team uses.

Questions to bring to the team:

- Which of the four ideas (snapshots, history, collaboration, undo) does the team miss most today?
- Has anyone lost work, or overwritten a colleague's work, in the last year? What happened?

## 5 · Check yourself

1. Name the four things version control gives you. **Snapshots, history, collaboration and undo.**
2. What is a repository? **The place where a project's versions are stored; in practice your project folder plus a hidden record of every version.**
3. Why is `report-final-FINAL.docx` a poor way to track versions? **The names do not say the order, the author or what changed, and two people editing at once means merging by hand.**
4. Does a version hold only the file you edited? **No. It holds the whole project as it was at that moment.**
5. What kind of file does version control work best on? **Text files, because the tool can show what changed line by line.**

## 6 · Playbook note

In section 0 of your team Git playbook, write one line: what is the main problem the team wants version control to solve (lost work, unclear history, working in parallel, or something else)? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- Scott Chacon and Ben Straub, *Pro Git*, second edition (Apress), chapter 1, "Getting Started: About Version Control".
- Git documentation: the `gittutorial` manual page.
- roadmap.sh, "Git and GitHub": topic names "What is version control" and "Why use version control" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You have seen this folder. Report. Report version two. Report final. Report final, capital F-I-N-A-L. Report final, reviewed by Sam.

Nobody planned it. Each copy was a small act of caution. Keep the old one, just in case. But now you can't tell which file is current, what changed between two of them, or who changed it. And if Sam edited report-final on a different day, somebody has to merge the two by hand.

[ pause ]

Version control is a tool that does this job properly. Instead of you copying files and inventing names, the tool keeps the copies, orders them, and remembers who made each one. You keep working in one set of ordinary files.

Think of a photo frame and a photo album. A frame shows only today's picture. An album keeps every photo, in order, with a date and a note on the back. Version control turns your project folder from a frame into an album.

Four ideas make it work.

Snapshots. At moments you choose, you say: save the project as it is now. Each saved state is a version, and it holds the whole project, not just the file you touched.

History. The versions are kept in order. You can list them, open any one, and see what changed between two of them.

Collaboration. Several people work at the same time, each in their own copy, and the tool helps bring the work together.

And undo. Every earlier version is kept, so a mistake is rarely final.

[ pause ]

Each snapshot carries a short message you write. Over time the messages become a diary of the project. The place where it all lives is called a repository, or repo: your project folder plus a hidden record of every version.

One honest limit. Version control is best with text files, like code and Markdown. It can store images and Word documents, but it can't show you what changed inside them.

Now try the problem the hard way. Make a few copies of a text file, rename them, and then ask yourself: which one is newest, and what changed? That small frustration is the reason this course exists.

</details>
