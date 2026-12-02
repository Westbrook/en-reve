# Tokens Scripts

## Overview
Top-level ESM build script (`generate.mjs`) that resolves themes via `../dist/index.js` and emits static JS/DTS default maps, CSS `@property` registrations, root light/dark CSS, customization/manifest/DTCG JSON files, and per-mode/density theme files into `../dist/`.

## Interface
- `[generate.mjs:resolveTheme]` Top-level script with no exports; consumes `resolveTheme`, `emitThemeCSS`, `managedEditors`, `stableStringify`, `tokenDocument`, `densityNames`, `createThemePair`, `emitThemePairCSS`, `customizationContracts`, `createPropertyRegistrationPlan`, and `emitPropertyRegistrations` from `../dist/index.js`.
- `[generate.mjs:defaultCSSValues]` Emits `../dist/defaults.js` exporting `defaultCSSValues` and `defaultCSSValue(name)`, plus matching `../dist/defaults.d.ts` declarations.

## Invariants
- `[generate.mjs:defaults]` Excludes tokens whose `id` starts with `'component.'`.
- `[generate.mjs:defaultCSSValue]` Generated `defaultCSSValues` is `Object.freeze`-protected and `defaultCSSValue(name)` throws `RangeError('Unknown token ' + name)` when `!Object.hasOwn(defaultCSSValues, name)`.
- `[generate.mjs:schemaVersion]` `customization.json` and `manifest.json` emit `schemaVersion: 1`; `manifest.json` records `dtcgSubset` `'2025.10 nested groups, whole-token aliases; sRGB color subset'`.
- `[generate.mjs:defaultPair]` `default.css` prepends `emitPropertyRegistrations(theme)` to `emitThemePairCSS(defaultPair, { scope: 'root' })` for the default light/dark theme pair.
- `[generate.mjs:densityNames]` Generates per-theme CSS (`{ colorScheme: true }`) and `stableStringify` JSON for every `(mode, density)` combination.

## Side Effects
- `[generate.mjs:mkdir]` Creates `../dist/themes` recursively.
- `[generate.mjs:writeFile]` Writes `defaults.js`, `defaults.d.ts`, `properties.css`, `default.css`, `customization.json`, `tokens.json`, `source.tokens.json`, `manifest.json`, and `themes/${result.name}.{css,tokens.json}` into `../dist/`.

## Verification
- Run: `npm test -w @en-reve/tokens`
