# probes/helper-recipes

## Overview
Packed-tarball consumer probe exercising `@en-reve/primitives` helpers (`StaticStylesController`, `recoverOptionalSlotPresence`, `beginScrollIntoView`, `normalizeScrollOptions`) with application-owned Lit SSR and client hydration.

## Interface
- Exports `ReadingCard` `LitElement`, `register()`, and `fixtureTemplate()` rendering four `reading-card` instances with `data-en-optional-slots` `[components.ts:ReadingCard]`
- Exports `start()` (hydrates `#cards` and sets `documentElement.dataset.hydrated='true'`), `recover(serialized, names)`, and `createScrollCase(rtl, slotted)`, plus `window.helperAPI` and `window.scrollCase` `[client.ts:start]`
- SSR renderer script with `AppRenderer` (`LitElementRenderer` subclass) annotating shadow `<style>` tags with `STATIC_STYLES_ATTRIBUTE`/`STATIC_STYLES_VERSION` and emitting `index.html` exposing `window.loadHelpers` and `window.hydrateHelpers` `[render.mjs:AppRenderer]`
- Preparation script packing `@en-reve/primitives`, type-checking `components.ts` and `client.ts`, bundling `client.js` and `components-server.mjs`, executing `render.mjs`, and writing `metafile.json`, `type-files.txt`, and `packed.json` `[prepare.mjs:preparedPackages]`
- Static HTTP server serving `EN_HELPER_RECIPES_OUT/site` (default `artifacts/helper-recipes/site`) on `127.0.0.1:${EN_HELPER_RECIPES_PORT ?? 4413}` `[server.mjs:createServer]`
- Playwright config matching `recipes.spec.ts` across `chromium`, `firefox`, `webkit` on port 4413 `[playwright.config.ts:defineConfig]`

## Invariants
- `prepare.mjs` creates output directory with `recursive: false` so existing run outputs are never overwritten `[prepare.mjs:mkdir]`
- `prepare.mjs` asserts all `@en-reve` declarations and bundle inputs resolve via `realpath` inside `stage/node_modules/@en-reve/` and forbids workspace `/packages/*/src/` or `/@en-reve/elements/` `[prepare.mjs:ownTypes]`
- `ReadingCard` recovers optional slot presence in `willUpdate` before first update and removes `OPTIONAL_SLOT_PRESENCE_ATTRIBUTE` in `firstUpdated` `[components.ts:willUpdate]`
- `server.mjs` enforces path containment within `root + sep` and sets `Cache-Control: no-store` `[server.mjs:startsWith]`
- `playwright.config.ts` enforces `forbidOnly: true`, `workers: 1`, `retries: 0`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `prepare.mjs` extracts `@en-reve/primitives`, symlinks `node_modules`, runs `tsc`, `esbuild`, and `render.mjs`, and writes `type-files.txt`, `client.js`, `components-server.mjs`, `index.html`, `metafile.json`, and `packed.json` `[prepare.mjs:writeFile]`
- `render.mjs` installs `@lit-labs/ssr` global DOM shim, registers `reading-card`, and writes rendered HTML to `process.argv[2]` `[render.mjs:writeFile]`
- `client.ts` imports Lit SSR hydrate support, assigns `window.helperAPI`, and when invoked registers `reading-card`, hydrates `#cards`, sets `documentElement.dataset.hydrated`, or appends `#scroll-composition` and assigns `window.scrollCase` `[client.ts:window]`
- `server.mjs` binds an HTTP server on `127.0.0.1:${EN_HELPER_RECIPES_PORT ?? 4413}` `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
