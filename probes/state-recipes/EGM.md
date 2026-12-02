# probes/state-recipes

## Overview
Packed-consumer probe composing query, collection, interval, overflow, draft, `EditingController`, and lazy registration primitives without `@en-reve/elements`.

## Interface
- Exports `definition: ElementDefinition` for `consumer-lazy-panel` with `consumer-panel-status` dependency `[lazy-panel.ts:definition]`
- Exports `ElementDefinition` type, defines `consumer-filter`, `consumer-range`, and `consumer-overflow` custom elements, and exposes `window.consumerDiagnostics` `[recipes.ts:consumerDiagnostics]`
- Preparation CLI script accepting `EN_STATE_RECIPES_OUT` (default `artifacts/state-recipes`) to pack, typecheck, and bundle `recipes.ts` `[prepare.mjs:preparedPackages]`
- Static HTTP server configured by `EN_STATE_RECIPES_OUT` and `EN_STATE_RECIPES_PORT` (default `4403`) `[server.mjs:createServer]`
- Default Playwright config running `recipes.spec.ts` across `chromium`, `firefox`, and `webkit` `[playwright.config.ts:defineConfig]`

## Invariants
- Output directory must not already exist (`mkdir` with `recursive: false`) `[prepare.mjs:mkdir]`
- All `@en-reve` TypeScript declarations and esbuild inputs must resolve inside `stage/node_modules/@en-reve/` and never include `packages/*/src/` or `@en-reve/elements/` `[prepare.mjs:ownTypes]`
- `ConsumerFilter.setItems` requires unique nonblank collection keys and `ConsumerFilter.query` setter validates against fields before updating `[recipes.ts:ConsumerFilter]`
- Static server blocks path traversal outside `root/site` and sets `Cache-Control: no-store` `[server.mjs:createServer]`
- Playwright runs with `workers: 1`, `retries: 0`, `forbidOnly: true`, and `reuseExistingServer: false` `[playwright.config.ts:defineConfig]`

## Side Effects
- Extracts packed `@en-reve/{primitives,styles,tokens}` tarballs, symlinks third-party `node_modules`, runs `tsc`, bundles `recipes.ts` with esbuild splitting, copies `recipes.html` to `site/index.html`, and writes `type-files.txt`, `metafile.json`, and `packed.json` `[prepare.mjs:preparedPackages]`
- Registers `consumer-filter`, `consumer-range`, and `consumer-overflow` custom elements, attaches `ResizeObserver` and click listeners (`#prepare`, `#ensure`, `#retry`), assigns `window.consumerDiagnostics`, and sets `document.body.dataset.ready = 'true'` `[recipes.ts:ConsumerOverflow]`
- `LazyPanel` appends `<consumer-panel-status role='status'>` on first `connectedCallback` and sets `dataset.ready` and `dataset.childRegistered` `[lazy-panel.ts:LazyPanel]`
- Binds an HTTP server on `127.0.0.1` `[server.mjs:createServer]`

## Verification
- Run: `npm run test:probes`
