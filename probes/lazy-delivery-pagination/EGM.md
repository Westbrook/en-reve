# probes/lazy-delivery-pagination

## Overview
Packed-package correctness, scoped/global custom-element registration, and SSR hydration probe for `en-pagination`, validating TypeScript consumer contracts, deferred native chooser construction, DOM/slot identity preservation across CSR and SSR hydration, and Playwright cross-browser execution.

## Interface
- Compile-time consumer type check exercising `EnPagination`, `paginationDefinition`, `createElementScope`, and `PaginationChangeEvent` (`detail.proposed`, `detail.previous`, `detail.reason`) `[consumer.types.ts:EnPagination]`
- Browser CSR fixture exposing `window.paginationFixture` (`{entries, scopes, requested, boundary, ready, state}`) configured via `?global` and `?boundary=ordinary|shared|nested|shadow` `[fixture.ts:paginationFixture]`
- Shared SSR/client island module exporting `version` (`'pagination-1'`), `definitions` (`[paginationDefinition]`), `PaginationSnapshot`, `template(snapshot)`, and `ready(root)` `[ssr-module.ts:template]`
- Browser SSR hydration bootstrap exposing `window.ssrPaginationFixture` (`{mode, snapshot, root, pagination, initial, counts, island, nativeScopes, hydrate, inspect}`) plus opt-in `?human-review` and `?progress-report` companion UI `[ssr-boot.ts:ssrPaginationFixture]`
- CLI staging/build script reading `EN_LAZY_DELIVERY_PAGINATION_OUT` and producing packed CSR/SSR bundles, metafiles, `index.html`, `tokens.css`, `ssr-*.html`, `fallback-page-4.html`, `ssr-pagination-contract.json`, and `receipt.json` `[prepare.mjs:EN_LAZY_DELIVERY_PAGINATION_OUT]`
- CLI renderer (`node ssr-render.mjs <output-directory>`) generating `ssr-global-eager.html`, `ssr-shadow-eager.html`, `fallback-page-4.html`, and `ssr-pagination-contract.json` `[ssr-render.mjs:process.argv]`
- Static HTTP server serving `EN_LAZY_DELIVERY_PAGINATION_OUT` (default `artifacts/lazy-delivery-pagination/packed`) on `127.0.0.1` (default port `4263` via `EN_LAZY_DELIVERY_PAGINATION_PORT`) `[server.mjs:EN_LAZY_DELIVERY_PAGINATION_PORT]`
- Playwright test configuration running `*.spec.ts` across `chromium`, `firefox`, and `webkit` against `server.mjs` `[playwright.config.ts:default]`

## Invariants
- Fails if the target output directory already exists (including an empty directory) by calling `mkdir(out)` without `recursive` `[prepare.mjs:mkdir]`
- Fails if `ssr-boot.ts` statically evaluates `lit-element` or `@en-reve/elements/dist/pagination` before hydration support `[prepare.mjs:initialInputs]`
- Enforces that all `@en-reve/` inputs come from extracted tarballs in `stage/node_modules/@en-reve/`, no workspace `packages/(elements|primitives|styles|tokens|ssr)/(src|dist)/` inputs leak, and `@en-reve/elements/dist/pagination/element.js` is present `[prepare.mjs:libraryInputs]`
- Asserts rendered SSR HTML has tags `['en-pagination']`, `<nav aria-label="Asset pages">`, `aria-current="page"`, `'Page 3 of 12'`, previous/next slots, and exactly one `<input>`, one `part="jump"`, and one `popover="auto"` `[ssr-render.mjs:assert]`
- Blocks path traversal outside `root + '/'` with HTTP 404 and sets `cache-control: no-store` `[server.mjs:startsWith]`
- Checks scoped `globalLeak`, `constructorOwned`, `nativeOnly`, `beforetoggle` opening counts, and DOM/slot identity (`sameShadow`, `samePanel`, `samePages`, `sameAuthored`, `sameSlots`, `slotsAssigned`) `[fixture.ts:state]`
- Checks SSR-to-hydrated node identity (`sameHost`, `sameShadow`, `sameNavigation`, `samePanel`, `samePrevious`, `sameNext`, `samePreviousSlot`, `sameNextSlot`, `samePreviousContent`, `sameNextContent`, `sameNumbered`, `sameSSRInput`) and `expectedRegistryMode` `[ssr-boot.ts:inspect]`
- Enforces `forbidOnly: true`, `fullyParallel: false`, `workers: 1`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- Creates a temp staging directory (`mkdtemp`), packs and extracts `@en-reve` tarballs via `tar`, symlinks `node_modules`, runs `tsc --strict --noEmit` and `esbuild`, spawns `ssr-render.mjs`, copies `tokens.css`, writes HTML/metafile/receipt artifacts to `out`, and logs JSON to stdout `[prepare.mjs:preparedPackages]`
- Writes `ssr-global-eager.html`, `ssr-shadow-eager.html`, `fallback-page-4.html`, and `ssr-pagination-contract.json` to disk, disposes the scoped renderer, and logs to stdout `[ssr-render.mjs:writeFile]`
- Binds an HTTP server to `127.0.0.1:${port}` serving files from disk `[server.mjs:createServer]`
- Appends sections and `<en-pagination>` hosts to `#pagers`, registers definitions in scopes, attaches event listeners, and mutates `window.paginationFixture` `[fixture.ts:paginationFixture]`
- Initializes a hydration island, mutates `window.ssrPaginationFixture`, and when `?human-review` is present appends a diagnostic `<section>` (and optional `http://127.0.0.1:4177` link for `?progress-report`) to `document.body` `[ssr-boot.ts:ssrPaginationFixture]`

## Verification
- Run: `npm run test:probes`
