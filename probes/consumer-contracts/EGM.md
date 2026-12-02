# probes/consumer-contracts

## Overview
Packed-tarball consumer contract probe that packs `@en-reve/{elements,primitives,styles,tokens,ssr}`, type-checks public APIs, builds split esbuild ESM bundles, verifies SSR request isolation, and serves the site on port 4257 for Playwright tests.

## Interface
- Exports frozen `loaders` map and `mountCards`, `moveCard`, `optionalCard`, `mountOptional` helpers plus re-exports `createElementScope`, `elementScopeCapabilities`, `createDefinitionLoader`, `createElementActivation` `[recipes.ts:mountOptional]`
- Browser entry mounting `#optional` via `mountOptional`, exposing `window.consumer`, honoring `?global` and `?eager` params, and wiring `#activate`, `#cancel`, form reset, Escape, `focusin`, and `pagehide` `[entry.ts:activate]`
- SSR client entry parsing `#manifest` JSON, constructing `HydrationIsland` with dynamic `import('./ssr-module.js')`, wiring `#hydrate` and `pagehide`, and exposing `window.hydration` `{island, options, duplicate}` `[ssr-entry.ts:window.hydration]`
- SSR hydration module exporting `version` (`'consumer-v1'`), `definitions` (`[textFieldDefinition]`), `template(snapshot)`, and `ready(root, signal)` `[ssr-module.ts:template]`
- Static HTTP server serving `EN_CONSUMER_CONTRACTS_OUT/site` (default `artifacts/scoped-followup-consumer-contracts/site`) on `127.0.0.1:4257` `[server.mjs:createServer]`
- Preparation script packing tarballs, running `tsc` and `esbuild`, executing SSR `renderPages`, and emitting `index.html`, `ssr-shadow.html`, `ssr-global.html`, `metafile.json`, and `packed.json` `[prepare.mjs:renderPages]`
- Type-level public API contract checks for `element-scope`, `lazy-loader`, `lazy`, `activation`, `ssr/client`, and `ssr/scoped` `[public.types.ts:createElementScope]`
- Playwright config matching `contracts.spec.ts` across `chromium`, `firefox`, `webkit` at `http://127.0.0.1:4257` `[playwright.config.ts:defineConfig]`

## Invariants
- `prepare.mjs` throws if any bundle input resolves to workspace `/packages/*/src/` or broad/eager entries (`define/`, `catalog.js`, `index.js`, `lazy.js`) `[prepare.mjs:result]`
- `prepare.mjs` throws if `card`, `toast`, `text-field`, or `lit-element` leak into `entry.js`/`ssr.js` startup closures, requires `toast.js` in `toast-region` closure, and forbids unselected `calendar`/`command-palette` `[prepare.mjs:startup]`
- SSR request isolation asserts concurrent renders (`'Initial'` vs `'Other request'`) do not cross-contaminate HTML and leave `globalThis.customElements` without `en-text-field` `[prepare.mjs:renderPages]`
- `entry.ts` distinguishes BFCache `pagehide` (`event.persisted` cancels activation) from terminal navigation (disposes activation) `[entry.ts:pagehide]`
- `public.types.ts` asserts `@ts-expect-error` for `createElementScope` `registry: null`, `loader.ensure` `signal` option, and `island.cancel()` `[public.types.ts:island]`
- `server.mjs` enforces path containment within `root + sep` and sets `Cache-Control: no-store` `[server.mjs:startsWith]`

## Side Effects
- `prepare.mjs` packs npm tarballs into a temp stage, extracts them, symlinks root `node_modules`, runs `tsc` and `esbuild`, removes/recreates site directory, and writes HTML, `metafile.json`, and `packed.json` `[prepare.mjs:singlePackOutput]`
- `entry.ts` assigns `window.consumer`, mutates `#mode`/`#status` `textContent`, appends optional DOM into `#optional`, and attaches document/window/element event listeners `[entry.ts:window.consumer]`
- `ssr-entry.ts` assigns `window.hydration`, mutates `#mode` `textContent`, and attaches `click` and `pagehide` listeners `[ssr-entry.ts:window.hydration]`
- `server.mjs` binds an HTTP server on `127.0.0.1:4257` `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
