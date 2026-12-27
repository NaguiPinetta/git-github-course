#!/usr/bin/env python3
"""The course outline in one place. Writes course/SUMMARY.md and docs/outline.md.

Run from the repo root:  python3 tools/curriculum.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

PARTS = [
    ("Part 1 · Git on your computer", [0, 1, 2]),
    ("Part 2 · Sharing work", [3, 4]),
    ("Part 3 · GitHub", [5, 6, 7, 8]),
    ("Part 4 · Git in depth", [9, 10]),
    ("Part 5 · Automation", [11, 12]),
    ("Part 6 · Expert Git and the wider GitHub", [13, 14]),
]

# (module, title, lessons, kit tool title, kit file stem, what it lands as in the work repo)
MODULES = [
    (0, "Orientation and setup", [
        "What version control is",
        "Git, other version control systems, and GitHub",
        "Installing and configuring Git",
        "Meet the case: your repo and the practice repo",
    ], "Workstation setup checklist", "setup-checklist", "playbook section 0"),
    (1, "Repository basics", [
        "What a repository is",
        "Working directory, staging area and commits",
        "Committing changes well",
        "Ignoring files with .gitignore",
        "Viewing history",
        "Viewing diffs",
    ], ".gitignore and never-commit list", "gitignore-and-never-commit", ".gitignore"),
    (2, "Branches", [
        "What a branch is, and HEAD",
        "Creating and switching branches",
        "Renaming and deleting branches",
        "Merging basics",
        "Stash basics",
    ], "Branching policy", "branching-policy", "playbook section 2"),
    (3, "Remotes", [
        "Cloning a repository",
        "Managing remotes",
        "Pushing and pulling",
        "Fetch without merge",
        "Tracking branches and staying in sync",
    ], "Daily sync routine", "daily-sync-routine", "playbook section 3"),
    (4, "Merge strategies and conflicts", [
        "Fast-forward and non-fast-forward merges",
        "Rebase",
        "Squash",
        "Handling conflicts",
        "Cherry-picking",
        "Choosing the team's strategy",
    ], "Merge strategy decision", "merge-strategy", "repository merge settings"),
    (5, "GitHub essentials", [
        "Your GitHub account",
        "Finding your way around GitHub",
        "Markdown on GitHub",
        "Your profile and profile README",
        "Creating repositories: private and public",
        "The project README",
    ], "New repository checklist", "new-repository-checklist", "README.md"),
    (6, "Collaborating on GitHub", [
        "Forking and cloning",
        "Issues",
        "Labels",
        "Pull requests",
        "Pull requests from a fork, and collaborators",
        "Comments, mentions, reactions and saved replies",
        "GitHub Discussions",
    ], "Issue forms, labels and PR template", "issue-and-pr-templates", ".github/ISSUE_TEMPLATE/ and pull_request_template.md"),
    (7, "Team practices", [
        "Commit messages",
        "Branch naming",
        "Pull request guidelines",
        "Code reviews",
        "Contribution guidelines",
        "A clean Git history",
        "Wikis and CITATION files",
    ], "Contributing guide and review checklist", "contributing-and-review", "CONTRIBUTING.md"),
    (8, "Teams, organizations and Projects", [
        "Collaborators and members",
        "Organizations",
        "Teams and code owners",
        "Planning with GitHub Projects",
        "Kanban boards",
        "Roadmaps",
        "Project automations",
    ], "Access map and board setup", "access-map-and-board", ".github/CODEOWNERS"),
    (9, "History, undo and rewriting", [
        "Linear and non-linear history",
        "HEAD and detached HEAD",
        "git log options",
        "Undoing with git revert",
        "git reset: soft, mixed and hard",
        "Amend and interactive rebase",
        "Rewriting shared history and pushing with force",
    ], "Undo card", "undo-card", "playbook section 9"),
    (10, "Tags, releases and hooks", [
        "Tags",
        "GitHub Releases",
        "Git hooks: what, why, client and server",
        "pre-commit and commit-msg hooks",
        "pre-push, post-checkout and post-update hooks",
        "Patches and submodules",
    ], "Release checklist and hooks pack", "release-checklist-and-hooks", "RELEASING.md and hooks"),
    (11, "GitHub Actions", [
        "Workflows and YAML syntax",
        "Triggers and scheduled workflows",
        "Runners",
        "Contexts and expressions",
        "Secrets and environment variables",
        "Caching dependencies and artifacts",
        "Workflow status and Marketplace actions",
    ], "CI workflow", "ci-workflow", ".github/workflows/ci.yml"),
    (12, "GitHub CLI, API and apps", [
        "Installing and signing in to the GitHub CLI",
        "Repositories, issues and pull requests from gh",
        "gh in automation",
        "The GitHub API: REST and GraphQL",
        "GitHub Apps and OAuth Apps",
        "Webhooks",
    ], "Team automation scripts", "automation-scripts", "scripts/gh/"),
    (13, "Advanced Git", [
        "reflog: getting work back",
        "bisect: finding the commit that broke it",
        "worktree: two branches at once",
        "Git attributes",
        "Git LFS",
    ], "Recovery runbook", "recovery-runbook", ".gitattributes and playbook section 13"),
    (14, "More GitHub features", [
        "Security features",
        "Copilot and GitHub Models",
        "Codespaces",
        "Packages and Gists",
        "GitHub Pages",
        "Marketplace, Sponsors and Education",
    ], "Security baseline", "security-baseline", "SECURITY.md and .github/dependabot.yml"),
]


def slug(s):
    s = s.lower().replace("'", "").replace(".gitignore", "gitignore")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def mod_dir(n, title):
    return f"modules/m{n:02d}-{slug(title)}"


def lesson_path(n, i, title):
    return f"{mod_dir(n, MODULES[n][1])}/{n}-{i}-{slug(title)}.md"


def main():
    out = ["# Table of contents", "", "* [Git and GitHub](README.md)", ""]
    for part, mods in PARTS:
        out += [f"## {part}", ""]
        for n in mods:
            _, title, lessons, *_ = MODULES[n]
            out.append(f"* [Module {n} · {title}]({mod_dir(n, title)}/README.md)")
            for i, l in enumerate(lessons, 1):
                out.append(f"  * [Lesson {n}.{i} · {l}]({lesson_path(n, i, l)})")
        out.append("")
    out += ["## Capstone", "", "* [Capstone · Adopt the playbook](capstone/README.md)", "",
            "## Work kit", "", "* [How the kit works](kit/README.md)", "* [Team Git playbook](kit/team-playbook.md)"]
    for n, title, lessons, tool, stem, lands in MODULES:
        out.append(f"* [{tool}](kit/{stem}.md)")
    (ROOT / "course/SUMMARY.md").write_text("\n".join(out) + "\n")

    o = ["# Outline (generated by tools/curriculum.py; do not edit by hand)", "",
         "| Module | Lessons | Kit tool | Lands in the work repo as |", "|---|---|---|---|"]
    for n, title, lessons, tool, stem, lands in MODULES:
        o.append(f"| M{n} {title} | {len(lessons)} | [{tool}](../course/kit/{stem}.md) | {lands} |")
    o += ["", f"Total: {sum(len(m[2]) for m in MODULES)} lessons.", ""]
    for n, title, lessons, *_ in MODULES:
        o += [f"## Module {n} · {title}", f"Folder: `course/{mod_dir(n, title)}/`", ""]
        o += [f"- {n}.{i} {l} · `{lesson_path(n, i, l).split('/')[-1]}`" for i, l in enumerate(lessons, 1)]
        o.append("")
    (ROOT / "docs/outline.md").write_text("\n".join(o))
    print(f"{len(MODULES)} modules, {sum(len(m[2]) for m in MODULES)} lessons")


if __name__ == "__main__":
    main()
