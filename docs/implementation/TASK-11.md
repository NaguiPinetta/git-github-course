# TASK-11 · Template change 3: part strip

**Mode:** Claude implements directly, adapting `university/template-changes/03-part-strip.patch`
(system-design-course dbdac89) by hand.

## Why
On phones the Part labels in the home page strip shrank as flex items and overlapped
(`university/COURSE-BRIEF.md`, "Template changes", item 3).

## Scope
In `app/src/routes/+page.svelte`: `.strip span{flex:none}`; at 900px and up the strip wraps
(`flex-wrap:wrap;row-gap:8px;column-gap:24px;overflow-x:visible`).

## Done when
`npm test` passes; build ok; the coordinator checks at 375px (labels full width, strip scrolls, no page scroll)
and on desktop (no overflow).
