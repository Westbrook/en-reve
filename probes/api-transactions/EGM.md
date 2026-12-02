# probes/api-transactions

## Overview
Vite dev server (with workspace source aliases) and Playwright config for transactional change specs on `127.0.0.1:4492`.

## Interface
- Vite server on `127.0.0.1:4492` with `optimizeDeps.noDiscovery: true` and workspace source aliases for `@en-reve/{elements,primitives,styles}` `[server.mjs:createServer]`
- Playwright config running `*.spec.ts` across `chromium`, `firefox`, and `webkit` against `http://127.0.0.1:4492/probes/api-transactions/fixture.html` `[playwright.config.ts:defineConfig]`

## Invariants
- Vite server enforces `strictPort: true` on port 4492 `[server.mjs:strictPort]`
- Playwright enforces `forbidOnly: true`, `fullyParallel: true`, `workers: 3`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- Starts a Vite HTTP server on `127.0.0.1:4492` `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
