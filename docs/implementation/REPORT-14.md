# REPORT-14: Safer build steps

Done on 23 Dec 2026, as planned in TASK-14.

- Every action is pinned to a full commit ID, looked up on GitHub the same day.
- The gitleaks download is checked against the SHA-256 that GitHub lists for the 8.30.1 release.
- Only the deploy job can publish the site. The build job can only read the repo.
- upload-pages-artifact is now v4.0.0, which pins the action it calls. It leaves out hidden files; the site has none.
- Lessons 3.1 and 3.2 use git.example.com. The checks accept the same commands as before.
- Not changed: the GitHub exercises in Modules 5 and 6 still show made-up addresses under example-user and example-org,
  names that belong to other people on GitHub. Learners type them into a text check.

Checks on the Mac: 532 tests passed, 0 skipped, 0 failed; the workflow files parse.
Not checked: the Pages workflow has not run on GitHub, because this repo is private and has no Pages site.
