# tooling/slider

## Overview
Playwright and axe-core production verification script for the `en-slider` opacity specimen in `dist/index.html` across Chromium, Firefox, and WebKit.

## Interface
- `[verify-production.mjs:EN_REVE_PREVIEW_URL]` — Environment variable for preview server URL (defaults to `'http://127.0.0.1:4196/'`).
- `[verify-production.mjs:controls]` — Returns Playwright locators (`specimen`, `slider`, `range`, `editor`, `sample`) for `[data-specimen="opacity"]`.
- `[verify-production.mjs:assertInitial]` — Asserts initial range/editor visibility, accessible names, value `'64'`, min/max/step, absent `[part~="output"]`, and sample opacity `'0.64'`.
- `[verify-production.mjs:assertAccepted]` — Asserts slider JS value, range/editor values, and sample CSS opacity.
- `[verify-production.mjs:eventCounts]` — Evaluates `window.__enSliderProduction` request and change counts.

## Invariants
- `[verify-production.mjs:buildFingerprint]` — Asserts served HTTP document SHA-256 matches `dist/index.html` `buildFingerprint` and `dist/index.html` is unchanged after the run (otherwise sets `process.exitCode = 1`).
- `[verify-production.mjs:results]` — Across Chromium, Firefox, and WebKit asserts JS-disabled initial HTML, deferred hydration (at least one `.js` asset deferred, editor/range DOM identity and focus preserved, pre-hydration draft `'73'` retained uncommitted with 0 events), Enter commit, invalid draft `'101'` retained with `rangeOverflow` and restored by Escape, canceled `en-change` draft retained and reconciled by same-value author write without fabricating a commit, single commit on Tab/blur, ArrowRight range reconciliation, specimen Reset replacing instance, selectable CSS Highlight API source without child markup, responsive (`1440`/`390`) x `ltr`/`rtl` x `small`/`medium`/`large` geometry without page overflow, zero WCAG `wcag2a`/`wcag2aa`/`wcag21aa`/`wcag22aa` axe violations in Light/Dark modes, and zero `pageerror`s; sets `process.exitCode = 1` on any failure.

## Side Effects
- `[verify-production.mjs:evidenceDir]` — Creates `evidenceDir` (via `evidenceDirectory`) and writes `production.json` plus PNG screenshots (`<engine>-mobile-rtl-large.png`, `<engine>-desktop-dark.png`, and `<engine>-failure.png` on error).
- `[verify-production.mjs:results]` — Launches Chromium, Firefox, and WebKit via Playwright, navigates to `baseURL`, logs per-engine JSON records to stdout, and may set `process.exitCode = 1`.

## Verification
- Run: `npm run test:tooling`
