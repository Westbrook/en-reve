# probes/lazy-registry

## Overview
Packed-package lazy vs. eager custom-element registration probe for the settings workflow and optional `en-command-palette`, including CSR/SSR runtime fixtures, Phase 3/cleanup/Phase 4 Playwright configs, a 3-browser timing/retention campaign runner, a first-use preload diagnostic, and a built-docs verification script.

## Interface
- Exports the 12 essential `ElementDefinition`s (`button`, `checkbox`, `toast-region`, `slider`, `menu`, `menu-item`, `toolbar`, `tree`, `tree-item`, `tooltip`, `select`, `segmented-control`) `[essential.ts:essential]`
- Exports `start(factory, optional)` mounting/hydrating the settings workflow with query flags (`?mode`, `?root`, `?manual-hold`, `?hold`, `?fail`, `?intent`, `?fail-intent`, `?human-review`, `?progress-report`) and exposing `window.fixture` (`startup`, `scope`, `loader`, `root`, `attempts`, `palette`, `open`, `cycle`, `dispose`, `reset`, `releaseLoad`, `rerender`, `state`) `[runtime.ts:start]`
- App entry points calling `start` with eager `[commandPaletteDefinition]` or lazy `createDefinitionLoader` for `'en-command-palette'` `[eager.ts:start]` `[lazy.ts:start]`
- Hydration entry wrappers loading `@lit-labs/ssr-client/lit-element-hydrate-support.js` before dynamically importing `./eager.js` or `./lazy.js` `[eager-boot.ts:import]` `[lazy-boot.ts:import]`
- Exposes `window.library` (`{createElementLoader, createElementScope, elementLoaders}`) `[library.ts:library]`
- Exports SSR-rendered HTML string `markup` for the settings workflow with essential definitions `[ssr.ts:markup]`
- TypeScript consumer contract check for `createElementLoader`, `createDefinitionLoader`, `DefinitionLoadError`, `DefinitionLoader`, and `DefinitionLoaders` `[consumer.types.ts:createElementLoader]`
- Exports `serve(port=4201)` (also runnable directly as CLI) serving `EN_LAZY_OUT` (default `artifacts/scoped-registry-phase-3/packed`) on `127.0.0.1` `[server.mjs:serve]`
- CLI staging/build script producing packed eager/lazy CSR/SSR HTML & JS bundles, library fixture, metafiles, and `receipt.json` `[prepare.mjs:EN_LAZY_OUT]`
- CLI campaign runner configured by `--qualify`, `EN_LAZY_CAMPAIGN_OUT`, and `EN_LAZY_OUT` executing randomized paired timing and 100-cycle retention jobs across `chromium`, `firefox`, and `webkit` `[campaign.mjs:--qualify]`
- Supplemental constrained-Chromium diagnostic script comparing cold, parallel-at-click, and prefetched first-use arms `[diagnose-first-use.mjs:exclusiveBrowserWork]`
- 3-browser Playwright check verifying built docs `/workflows/settings.html` load-only preparation and first keyboard activation `[docs-check.mjs:EN_DOCS_ORIGIN]`
- Playwright configs for Phase 3 (`*.spec.ts`), cleanup, and Phase 4 (`lazy.spec.ts`, `intent.spec.ts`) `[playwright.config.ts:default]` `[cleanup.config.ts:default]` `[phase4.config.ts:default]`

## Invariants
- Fails if `command-palette` appears in `startup.lazy.inputs`, if `startup.eager.inputs` omits `command-palette`, or if forbidden eager registration entries (`elements/dist/(define/|catalog.js|index.js)`) appear in `browser.metafile.inputs` `[prepare.mjs:startup]`
- Throws `'SSR must remain inert'` if `requestUpdate` is invoked during SSR rendering `[ssr.ts:requestUpdate]`
- Enforces via `@ts-expect-error` that a target registry argument to `createElementLoader` is mandatory `[consumer.types.ts:createElementLoader]`
- Rejects paths outside `root + '/'` with HTTP 404 and serves with `cache-control: no-store` `[server.mjs:startsWith]`
- Writes `started.json` with flag `'wx'` to prevent clobbering an existing run; enforces `startup.paletteDefined === (job.arm === 'eager')`, finite numeric metrics, zero `disposedUpdates`, zero `pageerror`s, and unchanged packed fixture SHA-256 hashes after capture `[campaign.mjs:started.json]`
- Verifies sealed Phase 3 packed fixture SHA-256 hashes before and after execution, and asserts `!result.definedBeforeClick` and zero page errors `[diagnose-first-use.mjs:verify]`
- Asserts `en-command-palette` is undefined at startup and after load-only route-entry preparation, registers upon first Enter on `'Search commands'`, reuses prepared `/command-palette-` bytes, and logs zero `pageerror`s across `chromium`, `firefox`, and `webkit` `[docs-check.mjs:assert]`
- Enforce `forbidOnly: true`, `workers: 1`, `hasTouch: true`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]` `[cleanup.config.ts:forbidOnly]` `[phase4.config.ts:forbidOnly]`

## Side Effects
- Packs and extracts `@en-reve` tarballs into `mkdtemp`, symlinks `node_modules`, runs `tsc` and `esbuild`, dynamically imports `ssr.mjs`, and writes HTML/JS/metafile/receipt files to `out` `[prepare.mjs:preparedPackages]`
- Acquires exclusive browser lock, starts local HTTP server, runs `git rev-parse HEAD`, launches fresh browsers with CDP CPU/network throttling and `HeapProfiler`/`Memory` counters, and writes `started.json`, `manifest.json`, `samples.jsonl`, `summary.json` (or `failure.json`) to `out` `[campaign.mjs:exclusiveBrowserWork]`
- Acquires exclusive browser lock, serves on port 4204, launches throttled Chromium, injects `<link rel="modulepreload">` tags in parallel-at-click arm, and writes `artifacts/scoped-registry-phase-3/first-use-diagnostic/results.json` `[diagnose-first-use.mjs:exclusiveBrowserWork]`
- Starts static docs server (unless `EN_DOCS_ORIGIN` is set), launches Chromium/Firefox/WebKit, and writes `docs-browser.json` to the evidence directory `[docs-check.mjs:startDocsServer]`
- Appends `<style>` and workflow host to document, registers definitions in scope, mutates `window.fixture`, and optionally appends a `?human-review` companion section (and `http://127.0.0.1:4177` link for `?progress-report`) `[runtime.ts:start]`
- Installs `@en-reve/ssr/install.js` DOM shim at module load, registers essential definitions on global `customElements`, renders markup, and disposes the workflow `[ssr.ts:registerDefinitions]`
- Mutates `window` by assigning `window.library` `[library.ts:library]`
- Starts an HTTP listener on `127.0.0.1:${port}` `[server.mjs:serve]`

## Verification
- Run: `npm run test:probes`
