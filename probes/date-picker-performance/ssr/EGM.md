# probes/date-picker-performance/ssr

## Overview
SSR build script, hydration island boot script, Lit template module, and cross-browser Playwright verification for deferred `en-date-picker` SSR in global and shadow delivery modes.

## Interface
- Exports `version` (`'phase6-date-v1'`), `definitions` (`[datePickerShellDefinition]`), `template()`, and `ready(root)` `[date.mjs:version]` `[date.mjs:definitions]` `[date.mjs:template]` `[date.mjs:ready]`
- Exposes `window.ssrStudy` with `{root, island, activate}` `[boot.mjs:window.ssrStudy]`
- Build script reading `REVIEW_OUT` environment variable `[build.mjs:REVIEW_OUT]`
- Verification script reading `PHASE6_BASE` environment variable (default `'artifacts/scoped-registry-phase-6'`) `[verify.mjs:PHASE6_BASE]`

## Invariants
- Rendered SSR island HTML must omit `<en-calendar` and include `type="date"` for both global and shadow deliveries `[build.mjs:renderIslandMarkup]`
- Before hydration, zero `en-calendar` elements exist and `FormData.get('eventDate')` is `null` even after mutating the native input value to `'2026-09-20'` `[verify.mjs:ssrStudy]`
- After `ssrStudy.activate()`, native input element identity is preserved (`===` original), `FormData.get('eventDate')` equals `'2026-09-20'`, `en-calendar` count remains `0` until trigger click, clicking `#picker-trigger` focuses `en-calendar button[data-date="2026-09-20"]`, and `pageerror` list is empty across Chromium, Firefox, and WebKit `[verify.mjs:ssrStudy]`

## Side Effects
- Creates `REVIEW_OUT` directory, writes `global.html` and `shadow.html` to CWD, runs Vite build into `REVIEW_OUT` with `emptyOutDir: true`, and disposes the scoped renderer `[build.mjs:build]`
- Wires `#hydrate` button `onclick` to `island.activate()` for `#date` hydration island `[boot.mjs:createHydrationIsland]`
- Runs `serve('ssr', 0, phase6Base)` and launches Chromium, Firefox, and WebKit under `exclusiveBrowserWork`, writing `${phase6Base}/ssr/verification.json` `[verify.mjs:writeFile]`

## Verification
- Run: `npm run test:probes`
