# TASK-10 · Template change 2: header title ellipsis

**Mode:** Claude implements directly, adapting `university/template-changes/02-header-title-ellipsis.patch`
(system-design-course 77ed362) by hand.

## Why
On phones a long course title in the header runs under the theme buttons
(`university/COURSE-BRIEF.md`, "Template changes", item 2).

## Scope
In `app/src/routes/+layout.svelte`: the title (`config.title`) goes in `<span class="lt">` with
`min-width:0;overflow:hidden;text-overflow:ellipsis`; `.logo` gets `min-width:0`, `.logo svg{flex:none}`,
and `.seg` gets `flex:none`. This app's header has no pixel title (Pixel.svelte is only on the home page).

## Done when
`npm test` passes; build ok; the coordinator checks at 320px that the title ends in an ellipsis before the
theme buttons and the page does not scroll sideways.
