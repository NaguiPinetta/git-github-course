# Key points · 8.7 Project automations

## What this lesson covers
at: the built-in workflows of a GitHub Project
**Built-in workflows**, **auto-add**, **auto-archive**, how to test them, and where Actions and the API come in.

## Rules that move the board
at: A board is only useful if it is true
A board that needs people to drag cards is rarely true. An **automation** does "when this happens, do that".

## Workflows area
at: Every project has a Workflows area in its settings
Each workflow is a switch in the project's settings, usually setting **Status** or another field.

## Common workflows
at: Item added to project: when something is added
Typical: item added (Status = Backlog), item closed or PR merged (Status = Done), item reopened, review states. Available ones depend on your version.

## Defaults
at: As of December 2026, several of these are switched on at the start
Several start on, with default values. Read each, and change values to **your** Status words.

## Auto-add
at: A workflow can add items automatically from a repository.
Choose a repository and a filter, and matching new items are added. A loose filter fills the board with noise, so start narrow.

## Auto-archive
at: Archiving removes items from the views
**Archiving** hides items from views but keeps them restorable in the archive. It is not delete, and the issue is untouched.

## Test them
at: Create a throwaway issue in your practice repository
Test with a throwaway issue: add, close, watch Status. If nothing fires, check the repository link and that the workflow is enabled.

## Beyond built-ins
at: When the built-in workflows are not enough
For richer rules use **GitHub Actions** or scripts on the **API** (Modules 11 and 12). Use built-ins first: no code, secrets or upkeep.

## Write rules down
at: Write the rules down.
Automations act silently. List each with its trigger and effect in the plan so people can change them on purpose.

## Why it matters
at: Merging a pull request moves its card
The board stays true, auto-add misses nothing, archiving keeps views readable, and written rules prevent surprises.

## In your repo
at: Read only. Do not switch workflows on or off
Read the workflows area at work: which are on, whether values match your Status words, and any Actions touching the project.
