# probes/context-protocol

## Overview
Context protocol type-contract checks and SSR/hydration probe for `en-tree`/`en-tree-item` served via a Vite dev server on port 47849 with Playwright testing.

## Interface
- Exports `treeTemplate()` returning Lit `html` for a reorderable `en-tree` with two `en-tree-item` children `[tree-template.mjs:treeTemplate]`
- Exports `start()` hydrating `treeTemplate()` into `main` after `registerAll()` and awaiting 4 `updateComplete` passes `[tree-hydrate.mjs:start]`
- Vite dev server on `127.0.0.1:47849` serving `/context-tree` SSR HTML (exposing `window.hydrateFixture`) and workspace files with `@en-reve/{elements,primitives,styles}` `src` aliases `[server.mjs:createServer]`
- Type-level checks for `ContextProvider`, `richEditorCommandContext`, `editorMessagesContext`, `colorMessagesContext`, `createTooltipWarmupGroup`, `tooltipWarmupContext`, `registerDefinition`, and `collectDefinitions` `[consumer.types.ts:ContextProvider]`
- Playwright config matching `*.spec.ts` across `chromium`, `firefox`, `webkit` at `http://127.0.0.1:47849` with `reducedMotion: 'reduce'` `[playwright.config.ts:defineConfig]`

## Invariants
- `consumer.types.ts` asserts `@ts-expect-error` when providing a non-editor capability to `richEditorCommandContext` or a string group ID to `tooltipWarmupContext` `[consumer.types.ts:provider]`
- `server.mjs` enforces `strictPort: true` on `127.0.0.1:47849` and disables Vite dependency discovery (`noDiscovery: true`) `[server.mjs:strictPort]`
- `playwright.config.ts` enforces `forbidOnly: true`, `workers: 3`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `server.mjs` installs global SSR DOM shim (`@en-reve/ssr/install.js`), calls `registerAll()`, and listens on `127.0.0.1:47849` `[server.mjs:registerAll]`
- `tree-hydrate.mjs` imports `@lit-labs/ssr-client/lit-element-hydrate-support.js`, calls `registerAll()`, and hydrates `document.querySelector('main')` `[tree-hydrate.mjs:hydrate]`

## Verification
- Run: `npm run test:probes`
