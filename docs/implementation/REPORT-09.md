# REPORT-09 · Template change 1: back to module link

## Done
- `app/src/lib/back.js` (new): `backFor(toc, here)` returns `{ n, name }` of the lesson's module, or null.
- `app/src/routes/learn/[...slug]/+page.server.js`: load returns `back`.
- `app/src/lib/components/Deck.svelte`: "← Module N · name" / "← Course" link above the title, to `{base}/#mN`, 44px
  target. Label wrapped in `<span class="bt">` carrying the ellipsis rules (coordinator correction to the reference
  patch: `text-overflow` on an inline-flex link does nothing); `.back` has no overflow rules.
- `app/src/routes/+page.svelte`: module buttons get `id="mN"`; `#mN` opens the module and scrolls to it on load and
  on hashchange; `scroll-margin-top:64px` on `.mod`.
- `app/test/back.test.js` (new): module lesson, module page, capstone (null), unknown page (null).
- `docs/curriculum.md`: row 09 added.

## Evidence
`npm test`: 528 tests, 528 pass, 0 fail. `npm run build`: ok (adapter-static wrote the site).

## Not verified
Browser check at desktop and 375px (link shows, click lands with the module open, ellipsis on a long module name)
is left to the coordinator. The real `load` was not run in node (content.js needs Vite); only the helper is tested.

## Differences from the reference patch
- Module lookup moved to a testable helper instead of inline in the load.
- Ellipsis on `.bt`, not `.back`.
