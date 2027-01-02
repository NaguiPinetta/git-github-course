# REPORT-20: Repair links that lead nowhere

2027-01-02.

- Dead links found on the live site: 26 (42 addresses). Cause: only links to diagrams and to `.md` files were converted; everything else stayed relative to
  the page, and some `.md` files have no page.
- `app/src/lib/links.js` decides where a link leads: a page of the site, or the file in the course's public repository.
- `app/test/links.test.js` follows every relative link in the course and fails on a dead one.
- 616 tests pass, 0 fail. In the new build (130 pages) every link leads to a page or to a file that exists.
