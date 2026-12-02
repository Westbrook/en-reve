# probes/collection-style-recipes

## Overview
Packed consumer probe composing `@en-reve/primitives` (`TableModel`, `tableColgroup`, `tableRows`) and `@en-reve/styles` (`table`, `pagination`, `carousel`) into `consumer-table`, `consumer-pagination`, and `consumer-carousel` without `@en-reve/elements`.

## Interface
- Custom elements `consumer-table` (`ConsumerTable`), `consumer-pagination` (`ConsumerPagination`), and `consumer-carousel` (`ConsumerCarousel`) with `?delivery=css` mode and cancelable `before-selection`, `before-page`, and `before-slide` events `[recipes.ts:ConsumerTable]`
- `prepare.mjs` reading `EN_COLLECTION_STYLE_RECIPES_OUT` (default `artifacts/collection-style-recipes`) and emitting `site/{table,pagination,carousel}.css`, `packed.json`, `metafile.json`, `type-files.txt` `[prepare.mjs:EN_COLLECTION_STYLE_RECIPES_OUT]`
- Static HTTP server on `127.0.0.1:${EN_COLLECTION_STYLE_RECIPES_PORT ?? 4409}` serving `EN_COLLECTION_STYLE_RECIPES_OUT/site` with `Cache-Control: no-store` `[server.mjs:createServer]`
- Playwright config running `recipes.spec.ts` across `chromium`, `firefox`, and `webkit` `[playwright.config.ts:defineConfig]`

## Invariants
- `prepare.mjs` requires a fresh out dir (`recursive: false`), asserts packed `@en-reve/*` type and input resolution under `stage/node_modules/@en-reve/`, and forbids `/packages/*/src/` or `/@en-reve/elements/` in `esbuild` inputs `[prepare.mjs:preparedPackages]`
- Static server rejects path traversal outside `root + sep` with HTTP 404 `[server.mjs:file.startsWith]`
- Playwright enforces `forbidOnly: true`, `workers: 1`, `retries: 0`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `prepare.mjs` unpacks `@en-reve/{primitives,styles,tokens}` tarballs, runs `tsc` and `esbuild`, writes `{table,pagination,carousel}.css`, `packed.json`, `metafile.json`, `type-files.txt` `[prepare.mjs:build]`
- `recipes.ts` defines `consumer-table`, `consumer-pagination`, and `consumer-carousel` on `customElements` and attaches `ResizeObserver`/`requestAnimationFrame` in `ConsumerCarousel` `[recipes.ts:customElements.define]`
- `server.mjs` binds an HTTP listener on `127.0.0.1:4409` (or `EN_COLLECTION_STYLE_RECIPES_PORT`) `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
