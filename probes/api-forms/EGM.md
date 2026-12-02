# probes/api-forms

## Overview
Vite dev server (aliasing `@en-reve/{elements,primitives,styles}/*.js` to workspace `src/*.ts`) and Playwright config for form API specs on `127.0.0.1:45943`.

## Interface
- Vite server on `127.0.0.1:45943` with `optimizeDeps.noDiscovery: true` and workspace source aliases for `@en-reve/{elements,primitives,styles}` `[server.mjs:createServer]`
- Playwright config running `*.spec.ts` across `chromium`, `firefox`, and `webkit` against `http://127.0.0.1:45943/probes/api-forms/fixture.html` `[playwright.config.ts:defineConfig]`

## Invariants
- Vite server enforces `strictPort: true` on port 45943 `[server.mjs:strictPort]`
- Playwright enforces `forbidOnly: true`, `fullyParallel: true`, `workers: 3`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- Starts a Vite HTTP server on `127.0.0.1:45943` `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
