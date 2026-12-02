# probes/activation-library

## Overview
Packed browser probe exercising `@en-reve/elements` activation boundaries (dormant, group, or `?global` fallback) for two independent `en-command-palette` surfaces, bundled with esbuild from `activation-registry`'s staged package install and served on `127.0.0.1:4211`.

## Interface
- `window.fixture` exposing `{entries, native, load, states}` and URL query params `?global` and `?policy=group|dormant` `[fixture.ts:window.fixture]`
- Lazy loader map for `en-command-palette` importing `@en-reve/elements/definitions/command-palette.js` `[fixture.ts:loaders]`
- Build script reading `EN_ACTIVATION_OUT` (default `artifacts/scoped-registry-phase-4/activation-packed`) and writing to `EN_ACTIVATION_LIBRARY_OUT` (default `artifacts/scoped-registry-phase-4/library-packed`) `[prepare.mjs:EN_ACTIVATION_LIBRARY_OUT]`
- Static HTTP server on `127.0.0.1:4211` mapping `/` to `/index.html` and serving `.js`/`.html` from `EN_ACTIVATION_LIBRARY_OUT` `[server.mjs:createServer]`
- Playwright config running `*.spec.ts` across `chromium`, `firefox`, and `webkit` with `hasTouch: true` and `baseURL` `http://127.0.0.1:4211` `[playwright.config.ts:defineConfig]`

## Invariants
- Static server rejects path traversal outside `root + '/'` with HTTP 404 `[server.mjs:file.startsWith]`
- Activation ready callback checks cancellation via `signal.throwIfAborted()` after `palette.updateComplete` `[fixture.ts:entries]`
- Playwright enforces `forbidOnly: true`, `workers: 1`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- Appends two `<section>` roots and two `<button>` triggers to `document.body` and assigns `window.fixture` `[fixture.ts:entries]`
- Copies `probes/activation-library/fixture.ts` into the `activation-packed` stage dir, runs `esbuild` with splitting, and writes `metafile.json` and `index.html` into `EN_ACTIVATION_LIBRARY_OUT` `[prepare.mjs:build]`
- Binds an HTTP server listening on `127.0.0.1:4211` `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
