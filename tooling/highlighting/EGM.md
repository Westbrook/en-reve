# tooling/highlighting

## Overview
Playwright end-to-end verification script checking deferred syntax highlighting, CSS Custom Highlight API ranges, light/dark theme contrast, DOM integrity, and idempotent reopening across Chromium, Firefox, and WebKit.

## Interface
- `[verify.mjs:EN_REVE_PREVIEW_URL]` — Environment variable configuring the preview URL (defaults to `http://127.0.0.1:4284/`).
- `[verify.mjs:EN_REVE_HIGHLIGHT_MODE]` — Environment variable selecting verification mode (`development` default, or `production` to fetch and hash the HTML artifact).

## Invariants
- `[verify.mjs:resourcesBefore]` — Asserts `microlighter` JS and `lit-typescript` grammar remain deferred before disclosure open.
- `[verify.mjs:tabsRanges]` — Asserts `data-highlighted='true'`, expected `CSS.highlights` categories/text, unchanged `textContent`, and zero child elements in `pre > code`.
- `[verify.mjs:contrast]` — Requires `>= 4.5:1` contrast for foreground, all highlighted token categories, and resolved `::highlight(comment)` text in both light and dark modes, darker dark background luminance, and distinct light/dark tag highlight colors.
- `[verify.mjs:nodeState]` — Asserts fixture highlighting preserves the original single text node (`sameNode: true`, `childCount: 1`, `elementCount: 0`), does not execute embedded script (`executed: false`), does not tag fake markup, keeps identical range positions on reopen, and produces zero `pageerror` events.

## Side Effects
- `[verify.mjs:fetch]` — Fetches `baseURL` in production mode to compute artifact byte length and SHA-256.
- `[verify.mjs:mkdir]` — Creates the evidence output directory via `evidenceDirectory`.
- `[verify.mjs:engine.launch]` — Launches Chromium, Firefox, and WebKit browsers, navigates to `baseURL`, mutates DOM `textContent` and `globalThis.__sourceNode`, and writes `{engineName}-tabs-{theme}.png` screenshots.
- `[verify.mjs:writeFile]` — Writes `${mode}.json` report to the evidence directory and prints JSON results to stdout.

## Verification
- Run: `npm run test:tooling`
