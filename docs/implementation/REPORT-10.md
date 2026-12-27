# REPORT-10 · Template change 2: header title ellipsis

## Done
`app/src/routes/+layout.svelte`: title wrapped in `<span class="lt">`; `.logo{min-width:0}`, `.logo svg{flex:none}`,
`.lt{min-width:0;overflow:hidden;text-overflow:ellipsis}`, `.seg{flex:none}`. `docs/curriculum.md`: row 10.

## Evidence
`npm test` and `npm run build` pass (counts in the commit run; see the coordinator report).

## Not verified
The 320px browser check (ellipsis before the theme buttons, no sideways scroll).

## Differences from the reference patch
The title comes from `config.title` instead of a literal. The pixel title (Pixel.svelte) is on the home page,
not in the header, so it needed no change.
