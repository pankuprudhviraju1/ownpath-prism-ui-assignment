## What changed

- Fixed Gray tint changes being overwritten by the fixed global neutral scale.
- Restored the selected StationListCard accent ring and ensured its stylesheet is covered by the CSS/token contract.
- Fixed Station detail JSX exports so fixtures from different modules receive separate, correct imports.
- Isolated theme state by UI library, including brand settings and light/dark appearance.
- Added focused regression tests and documented setup, verification, assumptions, and limitations.

## Root causes

### Issue #1 — Gray tint did nothing

`src/theme/ThemeProvider.tsx` merged the semantic layer before the global layer. Both emit `--ev-gray-*` variables, and `mergeEmitted` gives later layers precedence, so the fixed global gray scale overwrote the generated tint-specific scale.

The provider now merges layers in global → semantic → component order.

### Issue #2 — Station cards lost their selected state

`src/components/molecules/molecules.css` referenced the misspelled variable `--ev-card-selected-boder` instead of `--ev-card-selected-border`. The invalid custom property caused the selected inset ring declaration to fail.

The CSS contract did not detect this because Volt’s library manifest omitted the molecule stylesheet from `cssFiles`. The variable was corrected and the missing stylesheet was added to the contract inputs.

### Issue #3 — Exported JSX would not compile

`src/composer/codegen.ts` collected every fixture into a single import and chose the module using only the first fixture name. Station detail uses `SAMPLE_PRICE_BANDS` from `components/data` and `SAMPLE_TARIFF_NOTES` from `components/tariffs`, so one fixture was imported from the wrong module.

Fixtures are now grouped by source module before imports are generated.

### Issue #4 — Theme settings leaked across libraries

The stateful ThemeProvider remained mounted when `storageKey` changed. Its `useState` initializers ran only once, so switching libraries retained the previous library’s brand and appearance and could persist them under the new key.

The stateful provider is now keyed by the per-library persistence key. Switching libraries remounts that state boundary and loads the correct saved state or library default.

## Verification

- `npm test` — 282 tests passed across 17 test files
- `npm run build` — strict TypeScript check and Vite production build passed
- `git diff --check` — passed
- Manual playground checks:
  - Mauve and Sand produce different neutral variables
  - Selected StationListCard has a 2px accent inset ring and elevated shadow
  - Atlas Web opens with its own default after Volt is customized
  - Returning to Volt restores its saved customization
- Manual composer checks:
  - Theme isolation and restoration match playground behavior

## Notes

- No dependencies or public component APIs were changed.
- There is no separate lint script in `package.json`.
- The existing dependency-audit findings and large-chunk warning remain outside this focused fix.
- `DECISIONS.md` was completed personally after reviewing the final diff.
