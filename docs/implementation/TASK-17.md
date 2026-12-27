# TASK-17: Make the course ready for GitHub Pages

**Owner (2026-12-26):** "finishing a course means it is in good shape to go to pages."

1. The site serves the lesson videos itself: `app/media-pages.json` lists them with their SHA-256, the Pages workflow takes the files from the
   `videos-v1` release, checks them and puts them in `media/`. It stops if the site is larger than 950 MB.
2. Every exercise has its place in its lesson (`app/test/exercise-places.test.js`); a missing one stops the lesson's page from being built.
3. Placeholders instead of private page links in the README and `docs/`.
4. Tests, publish guard, gitleaks, a search for private names, and a trial build with the files that would be published.

Publishing is a separate step and needs the owner's yes.
