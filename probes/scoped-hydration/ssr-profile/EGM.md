# probes/scoped-hydration/ssr-profile

## Overview
Server-only SSR cost-attribution investigation comparing warm `renderToString`, the unchanged `createScopedRenderer` API, an instrumented fresh worker, and an instrumented prewarmed single-use worker prototype using frozen Phase 5 extracted packages, with statistical analysis, supplemental report generation, verification, and baseline freezing.

## Interface
- CLI wrapper requiring `--run=<a-z0-9->` and optional `--qualify`, staging a temp directory symlinked to Phase 5 `node_modules` and invoking `driver.mjs` under `exclusiveBrowserWork` `[run.mjs:--run=]`
- CLI worker benchmark driver accepting `--out=<path>` and `--qualify`, running 10 isolation/statefulness qualification checks plus 5 warmup and 30 randomized blocks across 4 policies (`warm`, `isolated-api`, `fresh-profiled`, `prewarmed-single-use`) `[driver.mjs:--out=]`
- Worker-thread script accepting `{module, version, prewarm, snapshot}`, timing sequential setup/render stages (`installMs`, `registrationImportMs`, `ssrImportMs`, `applicationImportMs`, `definitionsMs`, `templateMs`, `renderMs`), and posting `ready`, `result`, or `error` messages `[worker.mjs:workerData]`
- Exported fixture module (`version='stateful'`, `definitions=[]`, `template({message})`) with a module-scoped `invocations` counter to verify fresh realm per request `[stateful.mjs:template]`
- CLI script verifying the frozen Phase 5 baseline seal/checksums and byte-for-byte parity of all 5 extracted `.tgz` packages and `island.mjs` in the Phase 5 stage directory `[verify-packages.py:packages]`
- CLI script computing paired median bootstrap intervals (5,000 draws, seed 90122) against `isolated-api` and writing `comparison.json` `[analyze.mjs:policies]`
- CLI script augmenting `comparison-74c12d755954.html` with `#ssr-followup`, `#ssr-latency`, and `#ssr-stages` tables into a new hashed HTML report (`tables: 7`) `[report.mjs:table]`
- CLI Playwright script verifying the 7-table SSR investigation report across Chromium, Firefox, and WebKit `[verify-report.mjs:checks]`
- CLI script sealing SSR investigation evidence and fixture copies into `showcases/performance/baselines/scoped-registry-phase-5-ssr-investigation-v1` `[freeze.py:dest]`

## Invariants
- Rejects missing or non-`^[a-z0-9-]+$` `--run` names and creates output directory with `{recursive:false}` to prevent overwriting prior runs `[run.mjs:--run=]`
- Validates `entry.version === workerData.version`, `typeof entry.template === 'function'`, and `Array.isArray(entry.definitions)`; closes `parentPort` after a single render so workers are never reused `[worker.mjs:Invalid module contract]`
- Asserts every rendered HTML output matches warm `renderToString` SHA-256 byte-for-byte; asserts 6 conflicting same-tag (`one`/`two`) checks and 4 `stateful.mjs` checks (showing `Invocation 1` and never `Invocation 2`); asserts parent `customElements.get('test-scoped-message') === undefined`; enforces 30,000ms worker timeout and terminates workers in `finally` `[driver.mjs:check]`
- Verifies frozen Phase 5 `seal.json` and every `checksums.sha256` entry, asserts 5 packages extracted with every file byte-identical to its `.tgz` archive member, and asserts `island.mjs` matches frozen harness bytes `[verify-packages.py:actual]`
- Asserts 30 samples per policy covering blocks `0..29`, every sample has `bytes===169496`, `sha256===data.output.sha256`, and `requestMs > 0` `[analyze.mjs:arms]`
- Asserts 7 `en-table` widgets, `#report-return` visibility toggled by `?progress-report`, sorting on `#timing` and `#ssr-latency` (4 rows), filtering, `/negative/i` notes on 5 tables, `/excluding.*123.24 ms/` text in `#ssr-followup`, mobile `scrollWidth <= innerWidth+1`, and zero `pageerror`s `[verify-report.mjs:en-table]`
- Refuses to overwrite existing freeze; asserts 120 samples, 10 qualification checks, 3 passing report verification checks, report SHA-256 match, unchanged original Phase 5 freeze checksums, and re-verifies all newly sealed checksums `[freeze.py:dest]`

## Side Effects
- Creates output dir under `artifacts/scoped-registry-phase-5-ssr-investigation/<run>` and temp dir `phase5-ssr-profile-*`, symlinks `node_modules`, copies scripts/fixtures, writes `receipt.json`, acquires `exclusiveBrowserWork` lock, and spawns `driver.mjs` `[run.mjs:mkdtemp]`
- Installs global SSR shim in driver process, registers `island.mjs` definitions, spawns and terminates Node `Worker` threads, and writes samples JSON to `--out` `[driver.mjs:Worker]`
- Imports `@en-reve/ssr/install.js` and application module inside the worker thread, registers custom elements in worker `customElements`, posts messages to `parentPort`, and closes `parentPort` `[worker.mjs:registerDefinitions]`
- Increments module-level `invocations` counter on each `template` call `[stateful.mjs:invocations]`
- Writes `artifacts/scoped-registry-phase-5-ssr-investigation/comparison.json` `[analyze.mjs:writeFile]`
- Writes hashed HTML report with `{flag:'wx'}` to `artifacts/scoped-registry-production-v1/page/` and `artifacts/scoped-registry-phase-5-ssr-investigation/`, plus `report.json` `[report.mjs:writeFile]`
- Acquires browser lock, launches Chromium/Firefox/WebKit, saves desktop/mobile PNG screenshots, and writes `artifacts/scoped-registry-phase-5-ssr-investigation/report-verification.json` `[verify-report.mjs:exclusiveBrowserWork]`
- Creates `showcases/performance/baselines/scoped-registry-phase-5-ssr-investigation-v1`, copies campaign/harness/fixture/plan files, and writes `checksums.sha256`, `seal.json`, and `artifacts/scoped-registry-phase-5-ssr-investigation/verification.json` `[freeze.py:copytree]`

## Verification
- Run: `npm run test:probes`
