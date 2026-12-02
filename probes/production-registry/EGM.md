# probes/production-registry

## Overview
End-to-end reconstruction, build auditing, HTTPS/HTTP2 serving, browser timing/retention campaigning, functional verification, first-use diagnostic/profiling, statistical analysis, and immutable baseline freezing harness for Phases 0–3 of the production Vite SSR settings workflow, plus its cleanup and Phase 4 sub-suites.

## Interface
- `prepare.mjs` CLI accepts optional phase indices via `process.argv.slice(2)` (default `[0,1,2,3]`) to reconstruct production builds under `artifacts/scoped-registry-production-v1` `[prepare.mjs:phases]`
- `audit-builds.mjs` CLI audits Phases 0–3 builds, packages `source.tar.gz` and `site.tar.gz`, and writes `build-verification.json` `[audit-builds.mjs:walk]`
- `server.mjs` exports `serve(phase, port=0)` returning `{ server, url, close }` over HTTPS/HTTP2 with `allowHTTP1: true`; CLI accepts `[phase=3] [port=4205]` `[server.mjs:serve]`
- `browser-probe.mjs` exports `installProbe()` installing `window.__deliveryProbe` with `ready`, `resources`, `snapshot`, `remount`, `openSynthetic`, `close`, `startup`, `actionPromise`, `errors`, and `longTasks` `[browser-probe.mjs:installProbe]`
- `campaign.mjs` CLI accepts `--qualify`, `--phase0`, and `--run=<name>` to execute randomized timing and retention jobs `[campaign.mjs:qualify]`
- `verify-functional.mjs` CLI validates qualification parallel lazy-chunk loading, no-JS SSR across Chromium/Firefox/WebKit, and mobile touch first-use in Chromium/WebKit `[verify-functional.mjs:checks]`
- `analyze.mjs` CLI reads campaign manifest, summary, and `samples.jsonl` and writes paired-block bootstrap `comparison.json` `[analyze.mjs:comparison]`
- `freeze.mjs` CLI accepts `--verify` to validate the frozen baseline or freezes `artifacts/scoped-registry-production-v1` into `showcases/performance/baselines/scoped-registry-production-v1` `[freeze.mjs:verifyReference]`
- `diagnose-first-use.mjs`, `control-first-use-render.mjs`, and `profile-first-use.mjs` CLIs accept `--run=<name>` to run constrained Chromium diagnostic, render-suppression control, and CPU/trace profiling interventions via `window.__firstUse` `[diagnose-first-use.mjs:installDiagnostic]` `[control-first-use-render.mjs:installDiagnostic]` `[profile-first-use.mjs:installDiagnostic]`
- Subdirectory [cleanup](./cleanup/EGM.md): Phase 3 settings-workflow cleanup study build, serving, verification, campaign, analysis, and freezing harness
- Subdirectory [phase4](./phase4/EGM.md): Phase 4 focus-intent loading study build, serving, verification, campaign, analysis, and freezing harness
- Subdirectory [phase4-closeout](./phase4-closeout/EGM.md): Phase 4 closeout build-parity, dismissal-ordering trace, WebKit retry, and deterministic request-hold verification suite
- Subdirectory [phase4-followup](./phase4-followup/EGM.md): Phase 4 follow-up benchmark and verification suite comparing `intent`, `route`, and `eager` policies

## Invariants
- `prepare.mjs` and `audit-builds.mjs` verify every compiled `dist` file in `elements`, `primitives`, `styles`, `tokens`, and `ssr` matches the frozen baseline SHA-256, and `audit-builds.mjs` asserts identical `viteConfigSha256` and `dependencyLockSha256` matching root `package-lock.json` across all four phases `[prepare.mjs:libraryFilesVerified]` `[audit-builds.mjs:receipts]`
- `campaign.mjs` verifies all phase asset SHA-256 hashes before and after the run (`'Build mutated'`), uses exclusive creation flag `'wx'` for `started.json`, and asserts gzip encoding, HTTP/2 (`'h2'`) for all `.js` requests, `paletteDefined === (phase < 3)`, `ssrMarkerRemoved`, `focusInside`, and zero errors/failures `[campaign.mjs:receipts]` `[campaign.mjs:startup]`
- `analyze.mjs` asserts 500 passed rows matching `manifest.jobs` order and uniqueness, 30 timing samples per configuration, and 5 retention runs per phase with checkpoints `[0,10,50,100]` and `apps === 1` `[analyze.mjs:rows]` `[analyze.mjs:groups]`
- `freeze.mjs` refuses to overwrite an existing target or `.pending` directory, asserts `summary.passed === 500` (480 timing, 20 retention), verifies harness, protocol, and asset SHA-256 digests, forbids symlinks, and seals with `checksums.json`, `seal.json`, and `0o444` permissions `[freeze.mjs:target]` `[freeze.mjs:walk]`
- `verify-functional.mjs` asserts 20 passing qualification rows and that Phase 3 loads exactly 2 `command-palette-*.js` chunks on first use with `< 100ms` start gap and none at startup `[verify-functional.mjs:chunks]`
- `diagnose-first-use.mjs`, `control-first-use-render.mjs`, and `profile-first-use.mjs` verify frozen asset SHA-256 before and after runs and create `manifest.json` with flag `'wx'` `[diagnose-first-use.mjs:verifyAssets]` `[control-first-use-render.mjs:verifyAssets]` `[profile-first-use.mjs:verifyAssets]`
- `server.mjs` rejects any resolved path outside `root + '/'` `[server.mjs:serve]`

## Side Effects
- `prepare.mjs` extracts git archives, copies frozen workspace-build `dist` files, applies documented overlays/repairs, symlinks `node_modules`, runs metadata scripts and `apps/docs/scripts/build-ssr.mjs`, and writes `site/`, `receipt.json`, `metadata.json`, `build.log`, and source inventories `[prepare.mjs:archive]`
- `audit-builds.mjs` replaces `site/`, updates `receipt.json`, writes `source-final.json` and `build-verification.json`, and archives `source.tar.gz` and `site.tar.gz` via `tar` `[audit-builds.mjs:receipts]`
- `server.mjs` invokes `openssl` to generate a self-signed RSA-2048 X.509 certificate in `os.tmpdir()` and binds an HTTPS/HTTP2 server on `127.0.0.1` `[server.mjs:certificate]`
- `campaign.mjs`, `verify-functional.mjs`, `diagnose-first-use.mjs`, `control-first-use-render.mjs`, and `profile-first-use.mjs` acquire `exclusiveBrowserWork`, launch Playwright browsers with CDP emulation/GC/profiling/tracing, and write JSON, JSONL, `.cpuprofile`, and `.trace.json` artifacts `[campaign.mjs:exclusiveBrowserWork]` `[profile-first-use.mjs:Profiler.start]`
- `browser-probe.mjs` mutates `window.__deliveryProbe` and installs a `PerformanceObserver` and capture-phase `keydown` listener; diagnostic scripts monkey-patch `CustomElementRegistry.prototype.define` and `HTMLDialogElement.prototype.showModal` `[browser-probe.mjs:installProbe]` `[diagnose-first-use.mjs:installDiagnostic]`
- `analyze.mjs` writes `comparison.json`; `freeze.mjs` copies artifacts to `showcases/performance/baselines/scoped-registry-production-v1.pending`, sets files read-only (`0o444`), and renames to the final target `[analyze.mjs:writeFile]` `[freeze.mjs:rename]`

## Verification
- Run: `npm run test:probes`
