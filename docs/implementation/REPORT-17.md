# REPORT-17: Make the course ready for GitHub Pages

Done on 27 Dec 2026, as planned in TASK-17.

- 90 lesson videos, one per lesson; each small copy was checked against its original (length, picture, loudness).
- The Pages workflow adds the videos to the site after a SHA-256 check. `app/media-pages.json` lists them.
- `app/test/exercise-places.test.js` checks the place of every exercise.
- Placeholders instead of private page links.
- Tests (614), publish guard, gitleaks and a trial build passed. Not published: that needs the owner's yes.
