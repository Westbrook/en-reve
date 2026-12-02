# probes/activation-registry

## Overview
Packed scoped-registry activation probe, consumer TypeScript contract check, and Chromium timing/retention campaign measuring `group`, `dormant`, and fallback policies across minimal `en-activation-probe` boundaries.

## Interface
- `serve(port = 4210)` exported HTTP server serving `index.html` and `fixture.js` from `EN_ACTIVATION_OUT` `[server.mjs:serve]`
- `window.fixture` exposing `{add, state, entries, api, load, activate, cancel, dispose, remove, hold, release, fail, scopeCapabilities}` and URL query params `?global` and `?policy=group|dormant` `[fixture.ts:window.fixture]`
- Campaign CLI supporting `--qualify` flag and env vars `EN_ACTIVATION_CAMPAIGN_OUT` and `EN_ACTIVATION_OUT` `[campaign.mjs:--qualify]`
- Type-level consumer check for `createElementActivation`, `ElementActivationState`, `createElementScope`, and `elementLoaders` `[consumer.types.ts:createElementActivation]`
- Playwright config running `activation.spec.ts` across `chromium`, `firefox`, and `webkit` against `http://127.0.0.1:4210` `[playwright.config.ts:defineConfig]`

## Invariants
- HTTP server allowlists only `index.html` and `fixture.js`, returning 404 for all other paths `[server.mjs:serve]`
- Campaign enforces exclusive creation of `started.json` (`flag: 'wx'`), requires native dormant support for non-fallback policies, asserts `constructed === job.count`, zero upgrades in non-selected boundaries, `imports === 1`, zero `pageerror` events, and unchanged SHA-256 hashes of tracked source/bundle files after completion `[campaign.mjs:exclusiveBrowserWork]`
- Playwright enforces `forbidOnly: true`, `fullyParallel: false`, `workers: 1`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `prepare.mjs` unpacks `@en-reve/{elements,primitives,styles,tokens}` tarballs into a temp staging dir, symlinks other `node_modules`, bundles `fixture.ts` via `esbuild`, and writes `fixture.js`, `metafile.json`, `receipt.json`, and `index.html` to `EN_ACTIVATION_OUT` `[prepare.mjs:preparedPackages]`
- `campaign.mjs` acquires `exclusiveBrowserWork` lock, launches Chromium per job, invokes CDP `HeapProfiler.collectGarbage`/`Runtime.getHeapUsage`/`Memory.getDOMCounters` for retention jobs, and writes `started.json`, `manifest.json`, `samples.jsonl`, `failure.json` (on error), and `summary.json` `[campaign.mjs:exclusiveBrowserWork]`
- `server.mjs` binds `127.0.0.1:4210` and registers `SIGINT`/`SIGTERM` shutdown handlers when executed directly `[server.mjs:serve]`
- `fixture.ts` appends island roots into `#islands` and assigns `window.fixture` `[fixture.ts:add]`

## Verification
- Run: `npm run test:probes`
