# Assignment changelog

## Unreleased

- Corrected theme-layer precedence so semantic gray-tint ramps are not
  overwritten by fixed global gray tokens.
- Keyed the stateful theme provider by its per-library storage key so each
  library loads and restores its own brand and appearance settings.
- Corrected the selected station-card CSS variable and added the Volt molecule
  stylesheet to the CSS/token contract inputs.
- Updated JSX generation to emit separate fixture imports for separate source
  modules, fixing the Station detail export.
- Added focused regression coverage for gray tint precedence, library state
  boundaries, selected-card CSS tokens, and Station detail fixture imports.
- Documented setup, verification, assumptions, and known limitations in the
  README.
