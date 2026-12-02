# probes/reusable-layers

## Overview
Packed-consumer probe verifying lower-layer `@en-reve/{primitives,styles,tokens}` composition without `@en-reve/elements` across TypeScript declarations, esbuild bundling, and cross-browser Playwright tests.

## Interface
- Default Playwright config registering 6 projects (`chromium`/`firefox`/`webkit` × `-core` and `-recipes`) on `EN_REUSABLE_LAYERS_PORT` (default `4398`) `[playwright.config.ts:defineConfig]`
- Exports `LayerRecipe` `LitElement` class registered as `consumer-layer-recipe` composing disclosure, selection, signal controller, templates, and style sheets `[recipes.ts:LayerRecipe]`
- Preparation CLI script accepting `EN_REUSABLE_LAYERS_OUT` (default `artifacts/reusable-layers`) to pack, typecheck, and bundle consumer fixtures `[prepare.mjs:preparedPackages]`
- Static HTTP fixture server configured by `EN_REUSABLE_LAYERS_OUT` and `EN_REUSABLE_LAYERS_PORT` (default `4398`) `[server.mjs:createServer]`

## Invariants
- Output directory must not already exist (`mkdir` with `recursive: false`) `[prepare.mjs:mkdir]`
- All `@en-reve` TypeScript declaration files and esbuild bundle inputs must resolve inside `stage/node_modules/@en-reve/` and never reference `packages/*/src/` or `@en-reve/elements/` `[prepare.mjs:ownTypes]`
- Playwright runs with `workers: 1`, `retries: 0`, `forbidOnly: true`, and `reuseExistingServer: false` `[playwright.config.ts:defineConfig]`
- Static server rejects path traversal outside `root/site` and sets `Cache-Control: no-store` `[server.mjs:createServer]`

## Side Effects
- Extracts packed tarballs via `tar`, symlinks non-`@en-reve` `node_modules`, runs `tsc`, bundles `core.ts` and `recipes.ts` via `esbuild`, and writes `type-files.txt`, `metafile.json`, `packed.json`, and site HTML/JS assets `[prepare.mjs:preparedPackages]`
- Registers custom element `consumer-layer-recipe` and sets `document.body.dataset.ready = 'true'` after `updateComplete` `[recipes.ts:LayerRecipe]`
- Binds an HTTP server on `127.0.0.1` `[server.mjs:createServer]`

## Verification
- Run: `npm run test:probes`
