# Key points · 0.1 What version control is

## What this lesson covers
at: the problem version control solves
The problem of many copies of one project, and what version control gives you: **snapshots, history, collaboration and undo**. Also the words version and repository.

## The folder everyone has seen
at: Nobody planned it.
Files like `report-final-FINAL.docx` come from careful habits, yet you cannot tell which is current, what changed or who changed it. Two people editing means a **hand merge**.

## Frame and album
at: is a tool that does this job properly
**Version control** keeps, names and orders the copies for you and remembers who made each one. A frame shows today only; an **album** keeps every page.

## Snapshots and history
at: At moments you choose, you tell the tool
A **snapshot** saves the whole project at a moment you choose; each one is a **version** (a commit in Git). Versions are kept in order, so you can open any one and see what changed.

## Collaboration and undo
at: Several people can work on the same project at the same time
People work in parallel, each in their own copy, and the tool helps join the work. Because old versions are kept, **a mistake is rarely final**.

## Messages
at: Each snapshot comes with a short
Each snapshot has a short **message** you write. Over time the messages become a diary of the project.

## Repository
at: The place where all this is stored is called a
A **repository** (repo) is your project folder plus a hidden record of every version.

## Best with text
at: One boundary is worth stating early.
Version control works best on **text files**, where it can show line-by-line changes. It can store images and Word files, but cannot show what changed inside, and big binary files make a repo heavy.

## Why it matters
at: You can try things without fear.
You can experiment and go back, find who changed what and why, work in parallel, and agree on **one state** of the project.

## In your repo
at: This lesson is about the problem, so the first step
See how your team copes today. Show hidden files and look for a `.git` folder: if present, the project is already under Git. Count "final" and "copy of" files.
