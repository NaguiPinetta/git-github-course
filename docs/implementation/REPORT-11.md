# REPORT-11 · Template change 3: part strip

## Done
`app/src/routes/+page.svelte`: this app has `.strip`; added `.strip span{flex:none}` and the min-width:900px
wrap rule exactly as in the reference patch. `docs/curriculum.md`: row 11.

## Evidence
`npm test` 528/528 pass; `npm run build` ok.

## Not verified
The browser check at 375px and on desktop.

## Differences from the reference patch
None.
