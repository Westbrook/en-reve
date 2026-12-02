# probes/calendar-recipes

## Overview
Packed consumer probe composing `@en-reve/primitives/interactions/calendar.js` and `@en-reve/styles` (Lit adapters or `?delivery=css` portable CSS) into a `consumer-calendar` element without `@en-reve/elements`.

## Interface
- `ConsumerCalendar` custom element (`consumer-calendar`) with `configure(values)` and `?delivery=css` query switch `[recipes.ts:ConsumerCalendar]`
- `prepare.mjs` reading `EN_CALENDAR_RECIPES_OUT` (default `artifacts/calendar-recipes`) and emitting `site/`, `metafile.json`, `packed.json`, `type-files.txt` `[prepare.mjs:EN_CALENDAR_RECIPES_OUT]`
- Static HTTP server on `127.0.0.1:${EN_CALENDAR_RECIPES_PORT ?? 4406}` serving `EN_CALENDAR_RECIPES_OUT/site` with `Cache-Control: no-store` `[server.mjs:createServer]`
- Playwright config running `recipes.spec.ts` across `chromium`, `firefox`, and `webkit` `[playwright.config.ts:defineConfig]`

## Invariants
- `prepare.mjs` requires a fresh non-existing out directory (`mkdir` `recursive: false`), asserts `tsc --strict` resolves `@en-reve/*` declarations exclusively from staged tarballs, and asserts `esbuild` inputs contain no `/packages/*/src/` or `/@en-reve/elements/` paths `[prepare.mjs:preparedPackages]`
- Static server rejects path traversal outside `root + sep` with HTTP 404 `[server.mjs:file.startsWith]`
- Playwright enforces `forbidOnly: true`, `workers: 1`, `retries: 0`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `prepare.mjs` unpacks `@en-reve/{primitives,styles,tokens}` tarballs, runs `tsc` and `esbuild`, concatenates `foundations`/`buttons`/`calendar` CSS into `site/calendar.css`, and writes `packed.json`, `metafile.json`, `type-files.txt` `[prepare.mjs:build]`
- `recipes.ts` defines `consumer-calendar` on `customElements`, awaits shadow `<link>` stylesheet loads, and sets `document.body.dataset.ready = 'true'` `[recipes.ts:customElements.define]`
- `server.mjs` binds an HTTP listener on `127.0.0.1:4406` (or `EN_CALENDAR_RECIPES_PORT`) `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
