# TASK-09 · Template change 1: back to module link

**Mode:** Claude implements directly, adapting the reference patch
(`university/template-changes/01-back-to-module.patch`, from system-design-course a1fcf8a) by hand.

## Why
From a lesson there was no way back to the module it belongs to; the learner had to go home and find the
module again. The owner asked for the navigation change to be passed on to every course
(`university/COURSE-BRIEF.md`, "Template changes", item 1).

## Scope
- The lesson load returns `back: { n, name }` for the lesson's module, `null` outside a module (the capstone).
  The module number and name come from the same toc data the home page uses.
- `Deck.svelte` shows "← Module N · name" above the lesson title at every width (44px tap target, ellipsis
  on overflow), or "← Course" outside a module, linking to `{base}/#mN`.
- Home page module buttons get `id="mN"`; a `#mN` hash opens that module and scrolls it into view on load
  and on hash change.
- A small pure helper (`app/src/lib/back.js`) so the rule is unit-tested; `content.js` needs Vite and cannot
  be imported by `node --test`.

## Done when
`npm test` passes; build ok; the coordinator checks in the browser at desktop and 375px that the link shows
and clicking it lands with the module open.
