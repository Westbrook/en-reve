# probes/api-contracts

## Overview
Vite-served browser fixture registering all `@en-reve/elements` catalog definitions into `customElements` for cross-browser API contract Playwright specs.

## Interface
- Playwright config supporting `EN_API_CONTRACTS_TEST_OUTPUT_DIR` (default `../../artifacts/api-10-completion`) and running `*.spec.ts` across `chromium`, `firefox`, and `webkit` at `http://127.0.0.1:4613` `[playwright.config.ts:EN_API_CONTRACTS_TEST_OUTPUT_DIR]`
- Vite dev server bound to `127.0.0.1:4613` with `cacheDir` `node_modules/.cache/api-contracts` `[server.mjs:createServer]`
- Fixture importing `@en-reve/tokens/default.css`, `@en-reve/styles/foundations.css`, and registering all definitions from `@en-reve/elements/catalog.js` `[fixture.ts:registerDefinition]`

## Invariants
- Vite server enforces `strictPort: true` on port 4613 `[server.mjs:strictPort]`
- Playwright enforces `forbidOnly: true`, `fullyParallel: true`, `workers: 3`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- Registers every catalog element definition on global `customElements` and sets `document.body.dataset.ready = 'true'` `[fixture.ts:registerDefinition]`
- Starts a Vite HTTP server on `127.0.0.1:4613` `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
