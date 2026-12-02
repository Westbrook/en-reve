# tooling/browser

## Overview
Provides a local HTTP fixture server for built package consumers with an injected import map and Playwright helpers for animation-frame and layout-stability settling.

## Interface
- `[fixture-server.mjs:startFixtureServer]` — Exported async function `startFixtureServer({root, fixtureRoot, port, label, additionalImports={}, additionalRoots=[]})` returning the started `http.Server`; serves `/fixture`, `/fixture.mjs`, `/favicon.ico`, and allowed static files.
- `[settling.ts:frames]` — Exported async function `frames(page: Page, count = 2)` awaiting `requestAnimationFrame` ticks.
- `[settling.ts:placed]` — Exported async function `placed(locator: Locator)` awaiting visibility and stable non-zero bounding geometry.

## Invariants
- `[fixture-server.mjs:startFixtureServer]` — Requires `port` to be an integer in `[1, 65535]`; throws otherwise.
- `[fixture-server.mjs:createServer]` — Allows only `GET` and `HEAD` (returns 405 otherwise); restricts static file reads other than `/fixture.mjs` to configured roots (built `packages/*/dist`, `node_modules/*`, `additionalRoots`) returning 404 otherwise; sends `Cache-Control: no-store`.
- `[settling.ts:placed]` — Requires locator visibility, positive width and height, and `x`/`y`/`width`/`height` deltas `< 0.5` across two `requestAnimationFrame` callbacks.

## Side Effects
- `[fixture-server.mjs:startFixtureServer]` — Reads `fixture.html` and served files from disk, binds an HTTP server on `127.0.0.1:${port}`, and registers `SIGINT`/`SIGTERM` listeners that close the server and call `process.exit(0)`.
- `[settling.ts:frames]` — Executes `requestAnimationFrame` loops inside the Playwright page.
- `[settling.ts:placed]` — Polls `getBoundingClientRect()` and `requestAnimationFrame` on the Playwright locator.

## Verification
- Run: `npm run test:tooling`
