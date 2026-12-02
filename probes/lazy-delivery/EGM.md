# probes/lazy-delivery

## Overview
Packed-tarball lazy delivery and SSR delivery-identity agreement probe covering import-graph isolation (`inert`, `selective`, `full`, `eager`, `shell`), deferred date-picker and dormant command-palette browser fixtures, streamed/buffered SSR hydration with mismatch injection, and Playwright verification on port 4261.

## Interface
- Graph-probe entrypoints re-exporting `deliveryCatalog`/`createDeliveryProfile`/`prepareDelivery` `[inert.ts:deliveryCatalog]`, `datePickerSingleDeferredProfile` `[selective.ts:datePickerSingleDeferredProfile]`, `selectDeliveryProfile` `[full.ts:selectDeliveryProfile]`, `datePickerDefinition` `[eager.ts:datePickerDefinition]`, and `datePickerShellDefinition` `[shell.ts:datePickerShellDefinition]`
- Browser delivery fixture exposing `window.deliveryFixture` (`setupDates`, `dateState`, `fields`, `mixed`, `prepareDates`, `openDate`, `closeDate`, `addCommand`, `commandState`, `entries`, `prepareCommands`, `activate`, `cancel`, `dispose`, `hold`, `release`, `holdReadiness`, `releaseReadiness`, `fail`) `[fixture.ts:deliveryFixture]`
- SSR hydration module exporting `version` (`'form'`), `delivery` (`{schemaVersion: 1, id: 'fixture/ssr', version: '1'}`), `definitions` (`[textFieldDefinition]`), `template(snapshot)`, and `ready(root)` `[ssr-module.ts:delivery]`
- SSR client bootstrap reading `#ssr-manifest`, instrumenting `ElementScope`, creating `HydrationIsland` with mismatch/mutation/hold query params, and exposing `window.ssrFixture` `[ssr-boot.ts:ssrFixture]`
- Node SSR renderer script generating `ssr-global.html`, `ssr-shadow.html`, `ssr-template.html`, mismatch modules, and `ssr-contract.json` `[ssr-render.mjs:createScopedRenderer]`
- Preparation script packing `@en-reve/{elements,primitives,styles,tokens,ssr}`, running `tsc` on `consumer.types.ts` and `node --test` on `contract.test.mjs`, building graph and browser bundles, invoking `ssr-render.mjs`, and writing `index.html`, metafiles, and `receipt.json` `[prepare.mjs:inspect]`
- HTTP server on `127.0.0.1:${EN_LAZY_DELIVERY_PORT ?? 4261}` serving static files plus `/stream-ssr-(global|shadow).html` two-chunk streaming and `POST /__fixture/stream-release` `[server.mjs:streamSSR]`
- Type-level checks for delivery profiles, `DeliveryIdentity`, `prepareDelivery`, `HydrationManifest`, and `ScopedRenderEntry` `[consumer.types.ts:selectDeliveryProfile]`
- Playwright config matching `*.spec.ts` across `chromium`, `firefox`, `webkit` on port 4261 `[playwright.config.ts:defineConfig]`

## Invariants
- `prepare.mjs` creates output directory without `recursive: true`, asserts `@en-reve` inputs stay inside `stage/node_modules/@en-reve/` with no workspace `/packages/*/src|dist/`, forbids component code in `inert`/`selective`/`full` startups, forbids profile bindings in `inert`, forbids full catalog/manifest in `selective`, forbids calendar code in `shell` startup, and requires calendar code in `eager` startup `[prepare.mjs:componentInput]`
- `ssr-render.mjs` asserts renderer snapshots delivery identity and request data against post-call mutation, verifies global/shadow/template manifests preserve exact delivery identity, and asserts all 8 entry/module mismatch variants (missing, id, version, schema) reject before `definitions` getter or `template()` are touched `[ssr-render.mjs:alteredIdentity]`
- `server.mjs` validates stream tokens (`/^[A-Za-z0-9_-]{1,120}$/`), rejects duplicate tokens with 409, enforces `POST` on `/__fixture/stream-release` (405 otherwise), enforces 60s stream release deadline, enforces path containment within `root + '/'`, and sets `cache-control: no-store` `[server.mjs:streamSSR]`
- `consumer.types.ts` asserts `@ts-expect-error` for non-allowlisted profile IDs, `schemaVersion: 2`, mutating `selective.initialProperties`, and omitting `registry` in `createDefinitionLoader` `[consumer.types.ts:unsupported]`
- `playwright.config.ts` enforces `forbidOnly: true`, `fullyParallel: false`, `workers: 1`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `prepare.mjs` packs/extracts tarballs in a temp stage, symlinks `node_modules`, runs `tsc`, `node --test`, `esbuild`, and `ssr-render.mjs`, and writes metafiles, bundles, `index.html`, and `receipt.json` `[prepare.mjs:preparedPackages]`
- `ssr-render.mjs` writes `ssr-global.html`, `ssr-shadow.html`, `ssr-template.html`, 8 `ssr-mismatch-*.mjs` files, and `ssr-contract.json` to `process.argv[2]` `[ssr-render.mjs:writeFile]`
- `fixture.ts` creates `ElementScope` instances and assigns `window.deliveryFixture` `[fixture.ts:deliveryFixture]`
- `ssr-boot.ts` attaches shadow root when template+scoped, constructs `HydrationIsland`, optionally mutates manifest/snapshot for test modes, and assigns `window.ssrFixture` `[ssr-boot.ts:ssrFixture]`
- `server.mjs` binds an HTTP server on `127.0.0.1:${EN_LAZY_DELIVERY_PORT ?? 4261}` and manages in-memory active stream handles and timers `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
