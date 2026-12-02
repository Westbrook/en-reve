# probes/tree-recipes

## Overview
Packed-consumer probe composing tree data, selection, lazy branch loading, drag-and-drop/keyboard reordering, and both Lit and portable CSS delivery without `@en-reve/elements`.

## Interface
- Defines `consumer-tree` (`ConsumerTree`) custom element with `configure()`, `finish()`, `move()`, `rows`, `available`, `pendingRequests`, and `loadChildren` `[recipes.ts:ConsumerTree]`
- Preparation CLI script accepting `EN_TREE_RECIPES_OUT` (default `artifacts/tree-recipes`) to pack, typecheck, bundle `recipes.ts`, and emit portable `site/tree.css` `[prepare.mjs:preparedPackages]`
- Static HTTP server configured by `EN_TREE_RECIPES_OUT` and `EN_TREE_RECIPES_PORT` (default `4407`) serving `.js`, `.css`, `.svg`, `.txt`, and `.html` `[server.mjs:createServer]`
- Default Playwright config running `recipes.spec.ts` across `chromium`, `firefox`, and `webkit` `[playwright.config.ts:defineConfig]`

## Invariants
- Output directory must not already exist (`mkdir` with `recursive: false`) `[prepare.mjs:mkdir]`
- All `@en-reve` TypeScript declarations and esbuild inputs must resolve inside `stage/node_modules/@en-reve/` and never include `packages/*/src/` or `@en-reve/elements/` `[prepare.mjs:ownTypes]`
- `ConsumerTree` aborts in-flight branch requests on reconfigure, collapse, reload, or disconnect, and ignores aborted or superseded load completions `[recipes.ts:ConsumerTree]`
- Tree moves dispatch cancelable `before-tree-move` `CustomEvent` and abort state mutation if `defaultPrevented` `[recipes.ts:ConsumerTree]`
- Static server blocks path traversal outside `root/site` and sets `Cache-Control: no-store` `[server.mjs:createServer]`
- Playwright runs with `workers: 1`, `retries: 0`, `forbidOnly: true`, and `reuseExistingServer: false` `[playwright.config.ts:defineConfig]`

## Side Effects
- Extracts packed `@en-reve/{primitives,styles,tokens}` tarballs, symlinks third-party `node_modules`, runs `tsc`, bundles `recipes.ts`, concatenates packed foundations/buttons/tree CSS into `site/tree.css`, and writes `type-files.txt`, `metafile.json`, and `packed.json` `[prepare.mjs:preparedPackages]`
- Registers `consumer-tree` custom element, awaits `updateComplete` (and stylesheet load when `?delivery=css`), and sets `document.body.dataset.ready = 'true'` `[recipes.ts:ConsumerTree]`
- Binds an HTTP server on `127.0.0.1` `[server.mjs:createServer]`

## Verification
- Run: `npm run test:probes`
