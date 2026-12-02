# probes/color-recipes

## Overview
Packed consumer probe exercising `@en-reve/styles` root, explicit, metadata, and color-family exports (Lit adapters and `?delivery=css` portable CSS) via `native-channel`, `native-wheel`, `native-plane`, `native-picker`, and `theme-inspector` elements.

## Interface
- Custom elements `native-channel`, `native-wheel`, `native-plane`, `native-picker`, `theme-inspector`, `?delivery=css` switch, and `window.styleExports` exposing `{root, explicit, metadata}` `[recipes.ts:window.styleExports]`
- `prepare.mjs` reading `EN_COLOR_RECIPES_OUT` (default `artifacts/color-recipes`) and emitting `site/{color-picker,color-plane,color-slider,color-wheel}.css`, `packed.json`, `metafile.json`, `type-files.txt` `[prepare.mjs:EN_COLOR_RECIPES_OUT]`
- Static HTTP server on `127.0.0.1:${EN_COLOR_RECIPES_PORT ?? 4412}` serving `EN_COLOR_RECIPES_OUT/site` with `Cache-Control: no-store` `[server.mjs:createServer]`
- Playwright config running `recipes.spec.ts` across `chromium`, `firefox`, and `webkit` `[playwright.config.ts:defineConfig]`

## Invariants
- `prepare.mjs` requires a fresh out dir (`recursive: false`), asserts packed `@en-reve/*` type and input resolution under `stage/node_modules/@en-reve/`, and forbids `/packages/*/src/` or `/@en-reve/elements/` in `esbuild` inputs `[prepare.mjs:preparedPackages]`
- `NativePicker` validates hex input against `/^#[0-9a-f]{6}$/i` and sets native `customValidity` on invalid input `[recipes.ts:NativePicker]`
- Static server rejects path traversal outside `root + sep` with HTTP 404 `[server.mjs:file.startsWith]`
- Playwright enforces `forbidOnly: true`, `workers: 1`, `retries: 0`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `prepare.mjs` unpacks `@en-reve/{primitives,styles,tokens}` tarballs, runs `tsc` and `esbuild`, writes color-family CSS bundles and manifests (`packed.json`, `metafile.json`, `type-files.txt`) `[prepare.mjs:build]`
- `recipes.ts` defines 5 custom elements on `customElements`, assigns `window.styleExports`, and `ThemeInspector` mutates inline CSS custom properties on `native-picker` when applied `[recipes.ts:customElements.define]`
- `server.mjs` binds an HTTP listener on `127.0.0.1:4412` (or `EN_COLOR_RECIPES_PORT`) `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
