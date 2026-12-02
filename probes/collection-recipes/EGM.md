# probes/collection-recipes

## Overview
Packed SSR and browser probe consuming `@en-reve/{primitives,styles,tokens,elements,ssr}` tarballs to build and serve the SSR-rendered virtual-collection table demo and the element-free document-scroll demo.

## Interface
- `entry.ts` ordered browser bootstrap dynamically importing `@lit-labs/ssr-client/lit-element-hydrate-support.js` before `./table.js` `[entry.ts:import]`
- `table.ts` explicit `@en-reve/elements/define/*` imports (`table`, `button`, `icon`, `checkbox`, `select`, `text-field`, `pagination`) and `en-virtual-collection-demo` registration `[table.ts:customElements.define]`
- `render-pages.mjs` CLI accepting output directory (`process.argv[2]`) to SSR-render `table.html` `[render-pages.mjs:renderToString]`
- `prepare.mjs` reading `EN_COLLECTION_RECIPES_OUT` (default `artifacts/collection-recipes`) `[prepare.mjs:EN_COLLECTION_RECIPES_OUT]`
- Static HTTP server on `127.0.0.1:${EN_COLLECTION_RECIPES_PORT ?? 4398}` routing `/` and `/api-examples/virtual-collection.html` to `/table.html`, and `/apps/docs/document-scroll.html` to `/document.html` `[server.mjs:createServer]`
- Playwright config running `../../apps/docs/tests/virtual-collection.spec.ts` (1280x800) and `../document-scroll/scroll.spec.ts` (1280x800 and 390x844) across `chromium`, `firefox`, and `webkit` `[playwright.config.ts:defineConfig]`

## Invariants
- Hydration support module must evaluate before `table.js`/`LitElement` evaluation `[entry.ts:import]`
- `prepare.mjs` requires a fresh out dir (`recursive: false`), asserts packed `@en-reve/*` types/inputs only, forbids `/packages/*/src/` and `elements/dist/(index|catalog|lazy).js` barrel imports, asserts document entry closure excludes `/@en-reve/elements/`, and asserts exact `define/` set `['button.js','checkbox.js','icon.js','pagination.js','select.js','table.js','text-field.js']` `[prepare.mjs:definitions]`
- Static server rejects path traversal outside `root + sep` with HTTP 404 `[server.mjs:file.startsWith]`
- Playwright enforces `forbidOnly: true`, `workers: 1`, `retries: 0`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `prepare.mjs` unpacks 5 `@en-reve` tarballs, runs `tsc`, `esbuild` browser and Node builds, spawns `render-pages.mjs` to write `site/table.html`, rewrites `apps/docs/document-scroll.html` to `site/document.html`, and writes `metafile.json`, `packed.json`, `type-files.txt` `[prepare.mjs:preparedPackages]`
- `render-pages.mjs` installs SSR DOM shim via `@en-reve/ssr/install.js`, registers `en-virtual-collection-demo`, and writes `table.html` `[render-pages.mjs:writeFile]`
- `table.ts` registers 7 `@en-reve/elements` custom elements plus `en-virtual-collection-demo` on `customElements` `[table.ts:customElements.define]`
- `server.mjs` binds an HTTP listener on `127.0.0.1:4398` (or `EN_COLLECTION_RECIPES_PORT`) `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
