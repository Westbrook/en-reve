# probes/breadcrumbs-ssr-adapter

## Overview
End-to-end SSR, hydration, incremental streaming, and minified-build probe for `@en-reve/ssr` `createBreadcrumbsSsrAdapter`, plus consumer TypeScript declaration check.

## Interface
- `start(options)` client initializer attaching `window.breadcrumbsProbe` harness (`state`, `clicks`, `host`, `settle`, `update`, `reorder`, `add`, `remove`, `disconnect`, `reconnect`) `[client.mjs:start]`
- `EnBreadcrumbsProbe` (`en-breadcrumbs-probe`, `setSSRPlan`), `EnBreadcrumbsProbeFrame` (`en-breadcrumbs-probe-frame`), `registerProbeElements(registry)`, `BREADCRUMBS_TAG`, `BREADCRUMBS_FRAME_TAG`, and re-exported `BREADCRUMBS_PLAN_ATTRIBUTE`/`BREADCRUMBS_SLOT_PREFIX` `[component.mjs:EnBreadcrumbsProbe]`
- `renderFixture(caseName, hidden)` request-local SSR renderer using `createBreadcrumbsSsrAdapter` and `renderToString` `[ssr-entry.mjs:renderFixture]`
- `StreamGates` class with `create(id)` and `release(id)` for per-navigation stream staging `[stream-gates.mjs:StreamGates]`
- `createFixtureState(options)`, `pathTemplate(state, handlers, id)`, and `fixtureTemplate(state, handlers)` `[template.mjs:fixtureTemplate]`
- `renderTypedConsumer()` checking `@en-reve/ssr` emitted declarations for `createBreadcrumbsSsrAdapter` and `BreadcrumbsSsrPlan` `[consumer.types.ts:renderTypedConsumer]`
- HTTP routes `/fixture` (query params `mode`, `case`, `hidden`, `stream`), `/release-stream?id=<id>`, `/built-fixture`, `/built-report`, `/built-assets/*`, and env vars `EN_BREADCRUMBS_ADAPTER_TEST_PORT`, `EN_BREADCRUMBS_ADAPTER_BUILD_DIR`, `EN_BREADCRUMBS_ADAPTER_PREPARE_ONLY`, `EN_BREADCRUMBS_ADAPTER_TEST_OUTPUT_DIR` `[server.mjs:server.middlewares]`
- Playwright config running `adapter.spec.ts` across `chromium`, `firefox`, and `webkit` after building `@en-reve/ssr` `[playwright.config.ts:defineConfig]`

## Invariants
- `registerProbeElements` throws `TypeError` on conflicting custom element definitions for the same tag `[component.mjs:registerProbeElements]`
- `StreamGates.create` enforces `/^[a-zA-Z0-9-]{1,128}$/` and rejects duplicate active stream IDs `[stream-gates.mjs:StreamGates.create]`
- Adapter `prepare` callback receives a read-only key sequence (`keys.push` rejected via `@ts-expect-error`) `[consumer.types.ts:renderTypedConsumer]`
- `server.mjs` rejects built asset paths outside `allowedRoot + sep` and throws if streaming fixture lacks anchor `#path-home` `[server.mjs:server.middlewares]`
- `client.mjs` throws if `#fixture` root element is missing `[client.mjs:initialize]`
- Playwright enforces `forbidOnly: true`, `fullyParallel: true`, `workers: 3`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `ssr-entry.mjs` registers probe custom elements at module evaluation time `[ssr-entry.mjs:registerProbeElements]`
- `server.mjs` imports `@en-reve/ssr/install.js` (installing SSR DOM shim), builds minified client and SSR bundles into `EN_BREADCRUMBS_ADAPTER_BUILD_DIR`, spawns child process `render-built.mjs` to write `markup.html`, writes `document.html` and `report.json`, exits early if `EN_BREADCRUMBS_ADAPTER_PREPARE_ONLY === '1'`, and otherwise starts Vite HTTP server `[server.mjs:prepareBuiltFixture]`
- `client.mjs` imports `@lit-labs/ssr-client/lit-element-hydrate-support.js`, registers probe elements, hydrates or renders `#fixture`, assigns `window.breadcrumbsProbe`, and sets `document.body.dataset.ready = 'true'` `[client.mjs:initialize]`

## Verification
- Run: `npm run test:probes`
