# probes/production-registry/cleanup

## Overview
Build preparation, HTTP/2 TLS server, activation milestone instrumentation, Playwright functional verification, paired timing/retention campaign, analysis, and immutable baseline freezing for the Phase 3 settings-workflow cleanup study.

## Interface
- `installMilestones()` installing `window.__activationMilestones` (`{attach, finish, detach, records}`) `[milestones.mjs:installMilestones]`
- `serve(phase, port = 0)` returning `{server, url, close}` plus CLI entrypoint `node server.mjs [phase] [port]` `[server.mjs:serve]`
- `campaign.mjs` CLI flags `--qualify` and `--run=<name>` `[campaign.mjs:--qualify]` `[campaign.mjs:--run=]`
- `freeze.mjs` CLI flag `--verify` `[freeze.mjs:--verify]`
- Standalone CLI scripts `prepare.mjs`, `verify-functional.mjs`, and `analyze.mjs` `[prepare.mjs:inventory]` `[verify-functional.mjs:server]` `[analyze.mjs:timing]`

## Invariants
- `prepare.mjs` refuses to overwrite `candidate/source`, overlays only `apps/docs/src/workflows/settings/index.ts` and `template.ts` onto archived Phase 3 source, requires `tsc` and `build-ssr.mjs` exit 0, verifies all 5 package `dist/` trees match original SHA-256 digests, and asserts matching `viteConfigSha256` and `dependencyLockSha256` `[prepare.mjs:receipt]`
- `campaign.mjs` creates `started.json` with `{flag: 'wx'}`, verifies control/candidate asset SHA-256 digests before and after execution, and enforces `paletteDefined === false`, `paletteCount === 1`, `triggerCount === 1`, `ssrMarkerRemoved`, `content-encoding === 'gzip'`, HTTP/2 (`'h2'`) for all `.js` requests, non-null input focus milestones, `action.focusInside`, and zero errors/failures `[campaign.mjs:receipts]`
- `analyze.mjs` asserts 250 unique samples matching `manifest.jobs` in order, 30 timing samples per arm/browser/profile, and 5 retention runs per arm with checkpoints `[0, 10, 50, 100]` and `apps === 1` `[analyze.mjs:samples]`
- `freeze.mjs` refuses to overwrite target or pending, asserts 250 passed samples (240 timing, 10 retention), verifies harness, protocol, overlay, and control/candidate asset SHA-256 digests, forbids symlinks in frozen directory, and verifies seal via `verifyReference` `[freeze.mjs:walk]`
- `verify-functional.mjs` asserts 0 `en-workflows-app` `performUpdate` calls and preserved `shadowRoot`/input/dialog identity on first open, typed filtering (`'opacity'` -> `'Restore saved opacity'`), Escape focus restoration, no-JS SSR presence, and mobile touch on Chromium/WebKit `[verify-functional.mjs:identity]`
- `server.mjs` rejects resolved file paths outside `root + '/'` `[server.mjs:serve]`

## Side Effects
- `prepare.mjs` extracts `source.tar.gz`, symlinks `node_modules`, runs `tsc` and `build-ssr.mjs`, and writes logs, receipts, source/site tarballs, and `site/` under `artifacts/scoped-registry-phase-3-cleanup/candidate` `[prepare.mjs:build]`
- `server.mjs` spawns `openssl` to generate a self-signed RSA 2048 TLS certificate in `tmpdir()` and binds an HTTP/2 server on `127.0.0.1` `[server.mjs:certificate]`
- `campaign.mjs` launches Chromium, Firefox, and WebKit under `exclusiveBrowserWork`, configures CDP CPU/network throttling and GC/heap/DOM counters, and writes `started.json`, `manifest.json`, `samples.jsonl`, and `summary.json` (or `failure.json`) `[campaign.mjs:exclusiveBrowserWork]`
- `analyze.mjs` writes `artifacts/scoped-registry-phase-3-cleanup/comparison.json` `[analyze.mjs:writeFile]`
- `verify-functional.mjs` writes `artifacts/scoped-registry-phase-3-cleanup/production-functional.json` `[verify-functional.mjs:writeFile]`
- `freeze.mjs` copies artifacts, harness, rejected runs, tests, and sources into `showcases/performance/baselines/scoped-registry-phase-3-cleanup-v1.pending`, tars control source, writes `checksums.json`/`seal.json`/`baseline.json`, chmods files to `0o444`, and renames pending to target `[freeze.mjs:rename]`

## Verification
- Run: `npm run test:probes`
