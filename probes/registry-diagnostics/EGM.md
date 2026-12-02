# probes/registry-diagnostics

## Overview
Self-contained current-source qualification harness, pull-based registry diagnostic observer, build-proof bundler, resource-lock coordinator, HTTP fixture server, and multi-browser Playwright conformance and interaction runners for scoped custom element registries.

## Interface
- Re-exports `createRegistryDiagnostic`, `createElementScope`, `elementScopeCapabilities`, `createDefinitionLoader`, and `createElementActivation` `[api.ts:createRegistryDiagnostic]`
- Exports `createRegistryDiagnostic(input: DiagnosticInput)`, `Milestone`, and `DiagnosticInput` returning `{snapshot, observe, observeSync, dispose}` `[diagnostics.ts:createRegistryDiagnostic]`
- Exports `createElementScope` and `createElementActivation` without diagnostics for tree-shake exclusion proof `[disabled.ts:createElementScope]`
- Exports `buildFixture({root, output})` to bundle `api.ts`, `disabled.ts`, and `ui.ts` and emit `build-proof.json` `[build.mjs:buildFixture]`
- Exports `configuration(env, root)`, `claimOutput(config)`, `atomicJSON(path, value)`, `ownedRun(env)`, `newResult(path, value)`, and `assertMissing(path)` `[config.mjs:configuration]`
- Exports `acquireResources({browserPath, machinePath, parent})` for browser file locks and machine directory locks `[locks.mjs:acquireResources]`
- Exports `sourceIdentity(root)`, `execute(command, opts)`, and `qualify(env, deps)` plus CLI entry point for end-to-end qualification `[qualify.mjs:qualify]`
- Exports `startServer({output, port, runId})` serving allowlisted site files and `/diagnostic-run.json` on `127.0.0.1`, plus CLI entry point `[server.mjs:startServer]`
- Exports esbuild `{build, version}` loaded from `EN_DIAGNOSTICS_ESBUILD` or `showcases/performance/node_modules/esbuild` `[toolchain.mjs:build]`
- CLI runner scripts validating conformance across `chromium`/`firefox`/`webkit` and interactive UI flows `[check.mjs:ownedRun]` `[review-check.mjs:ownedRun]`
- Browser UI fixture exposing `window.diagnosticAPI` and binding `#load`, `#define`, `#activate`, `#resolve`, `#fail`, `#cancel`, `#snapshot`, `#dispose` controls `[ui.ts:diagnosticAPI]`

## Invariants
- Diagnostic input bounds enforce at most 16 roots, 64 instances, 128 tags, tag length `<= 96`, and custom-element hyphenated tag regex `[diagnostics.ts:createRegistryDiagnostic]`
- Observer retains scope, controller, roots, and instances via `WeakRef`, rejects unknown milestones or post-dispose operations, ignores stale sequence completions, and redacts arbitrary error details (mapping only `AbortError` to `canceled`) `[diagnostics.ts:observer]`
- Disabled bundle graph must never include `/diagnostics.ts` `[build.mjs:buildFixture]`
- `build.mjs` refuses direct CLI execution and requires orchestration via `qualify.mjs` `[build.mjs:process.argv]`
- `EN_DIAGNOSTICS_OUT` must be an absolute path outside the immutable `artifacts/scoped-followup-registry-diagnostics` boundary; `EN_DIAGNOSTICS_PORT` must be `0–65535`; `EN_DIAGNOSTICS_BROWSERS` must be non-empty unique values in `chromium`/`firefox`/`webkit`; `EN_DIAGNOSTICS_EXPECT_COMMIT` must be a 40-hex commit hash `[config.mjs:configuration]` `[config.mjs:claimOutput]`
- Stage scripts require matching `EN_DIAGNOSTICS_RUN_ID` against `.diagnostics-run.json`, `127.0.0.1` server URL, matching `/diagnostic-run.json` `runId`, and non-existing result files `[config.mjs:ownedRun]` `[check.mjs:EN_DIAGNOSTICS_URL]` `[review-check.mjs:EN_DIAGNOSTICS_URL]`
- Lock paths must be absolute; inherited locks must match parent owner `id`/`pid` and pass `process.kill(actual.pid, 0)`; stale locks are never stolen and removal verifies `owner.id` `[locks.mjs:acquireResources]`
- `qualify()` requires clean tracked git status, matching `EN_DIAGNOSTICS_EXPECT_COMMIT` when set, and unchanged source fingerprint before and after running `[qualify.mjs:qualify]`
- HTTP server only serves allowlisted filenames plus `/diagnostic-run.json` and returns 404 otherwise `[server.mjs:allowed]`

## Side Effects
- Creates output directory, `.diagnostics-run.json`, `site/` bundles, `*-metafile.json`, `build-proof.json`, and `site/index.html` using exclusive `wx` writes `[config.mjs:claimOutput]` `[build.mjs:buildFixture]`
- Creates and removes filesystem lock files and directories (`browser-run.lock`, `en-reve-integration-machine.lock/owner.json`) `[locks.mjs:acquire]`
- Spawns `git`, TypeScript compiler (`tsc`), `check.mjs`, and `review-check.mjs` child processes, overrides child `TMPDIR`/`TMP`/`TEMP` to `output/tmp`, and atomically writes `receipt.json` and stage logs `[qualify.mjs:qualify]` `[qualify.mjs:execute]`
- Launches Playwright browsers (`chromium`, `firefox`, `webkit`), writes `conformance.json`, `review-check.json`, and `<engine>-fixture.png` screenshots, and sets `process.exitCode` on failure `[check.mjs:newResult]` `[review-check.mjs:newResult]`
- Binds an HTTP server on `127.0.0.1` `[server.mjs:startServer]`
- Mutates `window.diagnosticAPI`, appends demo island DOM, attaches button click listeners, and toggles `#report`/`#comparison` when `?progress-report` is present `[ui.ts:diagnosticAPI]`

## Verification
- Run: `npm run test:probes`
