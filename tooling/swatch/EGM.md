# tooling/swatch

## Overview
Playwright and axe-core production verification script for `en-swatch` and `#foundations` in `dist/index.html` across Chromium, Firefox, and WebKit.

## Interface
- `[verify-production.mjs:EN_REVE_PREVIEW_URL]` — Environment variable for preview server URL (defaults to `'http://127.0.0.1:4196/'`).
- `[verify-production.mjs:countSwatches]` — Recursively counts `<en-swatch>` elements in a `parse5` AST including template content.

## Invariants
- `[verify-production.mjs:expectedSwatches]` — Asserts `dist/index.html` contains at least one authored `<en-swatch>`.
- `[verify-production.mjs:results]` — Across Chromium, Firefox, and WebKit asserts SSR `<en-swatch>` count matches `expectedSwatches`, pre-hydration constructor is `HTMLElement` with visible copy button, post-hydration button DOM identity and `[part=color]` `backgroundColor` are preserved, copy sets status to `'CSS reference copied.'` and Reset clears it, source disclosure is selectable and CSS-highlighted without child markup, Light and Dark `--en-color-action` colors differ with zero WCAG `wcag2a`/`wcag2aa`/`wcag21aa`/`wcag22aa` axe violations on `#foundations`, `390x844` mobile viewport has no horizontal overflow, `'Progress Report'` link count is 0, and zero `pageerror`s; sets `process.exitCode = 1` if any engine fails.

## Side Effects
- `[verify-production.mjs:evidenceDir]` — Creates `evidenceDir` (via `evidenceDirectory`) and writes `production.json` plus PNG screenshots (`<engine>-foundations.png`, `<engine>-mobile.png`, and `<engine>-failure.png` on error).
- `[verify-production.mjs:results]` — Launches Chromium (granting `clipboard-write`), Firefox, and WebKit via Playwright, navigates to `baseURL`, logs per-engine JSON records to stdout, and may set `process.exitCode = 1`.

## Verification
- Run: `npm run test:tooling`
