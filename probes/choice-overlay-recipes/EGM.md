# probes/choice-overlay-recipes

## Overview
Packed consumer probe composing `@en-reve/primitives` (`createSelectionModel`, `RovingFocusController`, `dispatchChange`) and `@en-reve/styles` into `recipe-choices`, `recipe-combo`, `recipe-commands`, and `recipe-overlay` without `@en-reve/elements`.

## Interface
- Custom elements `recipe-choices` (`RecipeChoices`), `recipe-combo` (`RecipeCombo`), `recipe-commands` (`RecipeCommands`), and `recipe-overlay` (`RecipeOverlay`) with `?delivery=css` mode and cancelable `recipe-change`, `before-command`, and `before-close` events `[recipes.ts:RecipeChoices]`
- `prepare.mjs` reading `EN_CHOICE_OVERLAY_RECIPES_OUT` (default `artifacts/choice-overlay-recipes`) and emitting `site/{choices,commands,combo,overlays}.css`, `packed.json`, `metafile.json`, `type-files.txt` `[prepare.mjs:EN_CHOICE_OVERLAY_RECIPES_OUT]`
- Static HTTP server on `127.0.0.1:${EN_CHOICE_OVERLAY_RECIPES_PORT ?? 4410}` serving `EN_CHOICE_OVERLAY_RECIPES_OUT/site` with `Cache-Control: no-store` `[server.mjs:createServer]`
- Playwright config running `recipes.spec.ts` across `chromium`, `firefox`, and `webkit` `[playwright.config.ts:defineConfig]`

## Invariants
- `prepare.mjs` requires a fresh non-existing out directory (`mkdir` `recursive: false`), asserts packed `@en-reve/*` type and input resolution under `stage/node_modules/@en-reve/`, and forbids `/packages/*/src/` or `/@en-reve/elements/` in `esbuild` inputs `[prepare.mjs:preparedPackages]`
- Static server rejects path traversal outside `root + sep` with HTTP 404 `[server.mjs:file.startsWith]`
- Playwright enforces `forbidOnly: true`, `workers: 1`, `retries: 0`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `prepare.mjs` unpacks `@en-reve/{primitives,styles,tokens}` tarballs, runs `tsc` and `esbuild`, writes per-family CSS bundles and manifests (`packed.json`, `metafile.json`, `type-files.txt`) `[prepare.mjs:build]`
- `recipes.ts` defines four custom elements on `customElements` and registers window `resize`/`scroll` listeners and `ResizeObserver` instances on connect `[recipes.ts:customElements.define]`
- `server.mjs` binds an HTTP listener on `127.0.0.1:4410` (or `EN_CHOICE_OVERLAY_RECIPES_PORT`) `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
