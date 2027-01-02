# REPORT-18: Published on GitHub Pages, from a clean repo

Published on 27 Dec 2026, after the owner's yes in chat ("yes, publish AI Agents and Git and GitHub").

- The repo holds one clean commit. The 21 versions from before are not reachable in it; the earlier repo is private and stays private.
- "Protect main" (no deletion, no force-push), secret scanning and push protection are on; workflows have read permission by default.
- Release `videos-v1`: 90 videos, each with the SHA-256 in `app/media-pages.json`.
- Live check of https://naguipinetta.github.io/git-github-course/: 130 of 130 pages and 90 of 90 videos. Lesson 0.1's video plays at phone size.
- 614 tests, publish guard and gitleaks passed before it was made public.
