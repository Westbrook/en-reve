# probes/component-patterns

## Overview
Playwright configurations and dedicated Vite servers for component-pattern gallery tests (Chromium), CSS Parts tests (`../api-contracts/parts.spec.ts` on port 4499), and transactional tests (`../api-transactions/*.spec.ts` on port 4498).

## Interface
- `playwright.config.ts` running local `*.spec.ts` on `chromium` against `EN_PATTERN_GALLERY_URL` (default `http://127.0.0.1:4480`) `[playwright.config.ts:EN_PATTERN_GALLERY_URL]`
- `parts.config.ts` and `parts-server.mjs` serving `probes/api-contracts/fixture.html` via Vite on `127.0.0.1:4499` for `../api-contracts/parts.spec.ts` across `chromium`, `firefox`, and `webkit` `[parts.config.ts:defineConfig]`
- `transactions.config.ts` and `transactions-server.mjs` serving `probes/api-transactions/fixture.html` via Vite (with `@en-reve/{elements,primitives,styles}` workspace source aliases) on `127.0.0.1:4498` for `../api-transactions/*.spec.ts` across `chromium`, `firefox`, and `webkit` `[transactions.config.ts:defineConfig]`

## Invariants
- `parts-server.mjs` enforces `strictPort: true` on port 4499 `[parts-server.mjs:strictPort]`
- `transactions-server.mjs` enforces `strictPort: true` on port 4498 `[transactions-server.mjs:strictPort]`
- All three Playwright configs enforce `forbidOnly: true` and `workers: 3`; `parts.config.ts` and `transactions.config.ts` enforce `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `parts-server.mjs` starts a Vite HTTP server on `127.0.0.1:4499` with `cacheDir` `node_modules/.cache/component-pattern-parts` `[parts-server.mjs:listen]`
- `transactions-server.mjs` starts a Vite HTTP server on `127.0.0.1:4498` `[transactions-server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
