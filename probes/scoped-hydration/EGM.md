# probes/scoped-hydration

## Overview
SSR rendering, chunk-splitting, streaming HTTP server, and Playwright browser probe for scoped and global hydration islands, along with its Phase 5 production, SSR profiling, form review, manual follow-up, and closeout suites.

## Interface
- Browser boot module creating hydration islands from `#manifests` JSON and URL params (`hold`, `fail`, `scoped-template`, `light-template`) and exposing `window.fixture` `[boot.mjs:fixture]`
- Preparation CLI script reading `EN_SCOPED_HYDRATION_OUT` (default `artifacts/scoped-registry-phase-5/site`) to pre-render HTML islands and bundle `boot.mjs` `[prepare.mjs:createScopedRenderer]`
- HTTP server on `127.0.0.1:4225` serving site assets plus delayed chunked `/stream.html` route `[server.mjs:createServer]`
- Default Playwright config running `hydration.spec.ts` across `chromium`, `firefox`, and `webkit` against `http://127.0.0.1:4225` `[playwright.config.ts:defineConfig]`
- Subdirectory [closeout](./closeout/EGM.md): Phase 5 closeout pipeline for building, testing, analyzing, reporting, freezing, and verifying git commit scope
- Subdirectory [form-review](./form-review/EGM.md): Manual and automated form-hydration review fixture for `en-text-field` islands
- Subdirectory [manual-followup](./manual-followup/EGM.md): Diagnostic manual-review overlay and Playwright verification harness for history restoration and `?opening=settle`
- Subdirectory [production](./production/EGM.md): Full Phase 5 scoped SSR and progressive hydration production benchmark suite
- Subdirectory [ssr-profile](./ssr-profile/EGM.md): Server-only SSR cost-attribution investigation comparing warm and worker-isolated renderers

## Invariants
- Scoped renderer is always disposed in a `finally` block after rendering HTML fixtures `[prepare.mjs:dispose]`
- HTTP server rejects paths outside `root/` and sets `Cache-Control: no-store` `[server.mjs:createServer]`
- Playwright runs with `forbidOnly: true`, `workers: 1`, `timeout: 20000`, and `reuseExistingServer: false` `[playwright.config.ts:defineConfig]`

## Side Effects
- Renders shadow/global/template (single and dual) and form-shadow/form-global HTML files, bundles `boot.mjs` with esbuild splitting, and writes `metafile.json` `[prepare.mjs:renderIslandMarkup]`
- Replaces host elements when `?light-template` is set, attaches shadow roots when scoped, and assigns `window.fixture` `[boot.mjs:fixture]`
- Binds an HTTP server on `127.0.0.1:4225` and delays the tail of `/stream.html` by 1000ms `[server.mjs:createServer]`

## Verification
- Run: `npm run test:probes`
