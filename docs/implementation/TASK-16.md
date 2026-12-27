# TASK-16: Three small corrections in Modules 12 and 14

Found while drawing the videos ({voice-tool}).

1. Lesson 12.2's video script: `gh pr checkout` stands for two Git steps, a fetch and a switch, as the page says.
2. Lesson 12.4's video script: `gh api` follows the pages only with `--paginate`, as the page says.
3. Lesson 14.4: `docker login --password-stdin` also needs a username (`-u`), or Docker refuses.

Done when the course tests pass. Commit and push are the owner's.
