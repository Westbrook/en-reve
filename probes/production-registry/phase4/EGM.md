# probes/production-registry/phase4

## Overview
Build preparation, HTTP/2 TLS server, Playwright functional verification (including focus-intent loading without upgrade), paired immediate/focus500 timing and retention campaign, combined campaign plus containment analysis, and baseline freezing for Phase 4.

## Interface
- `serve(phase, port = 0)` returning `{server, url, close}` plus CLI entrypoint `node server.mjs [phase] [port]` `[server.mjs:serve]`
- `campaign.mjs` CLI flags `--qualify` and `--run=<name>` `[campaign.mjs:--qualify]` `[campaign.mjs:--run=]`
- `freeze.mjs` CLI flag `--verify` `[freeze.mjs:--verify]`
- Standalone CLI scripts `prepare.mjs`, `verify-functional.mjs`, and `analyze.mjs` `[prepare.mjs:inventory]` `[verify-functional.mjs:server]` `[analyze.mjs:timing]`

## Invariants
- `prepare.mjs` refuses to overwrite `candidate/source`, overlays 4 settings files (`settings/index.ts`, `settings/template.ts`, `settings-entry.ts`, `settings.ts`) onto Phase 3 cleanup source, verifies all 5 package `dist/` trees match Phase 3 cleanup SHA-256 digests, and asserts matching `viteConfigSha256` and `dependencyLockSha256` `[prepare.mjs:receipt]`
- `campaign.mjs` enforces `started.json` `{flag: 'wx'}`, pre/post asset SHA-256 verification, startup/gzip/HTTP2 invariants, and asserts `customElements.get('en-command-palette')` remains falsy after `focus500` intent delay `[campaign.mjs:intentElapsedMs]`
- `verify-functional.mjs` checks all cleanup functional invariants plus intent-load-without-upgrade: focusing the trigger increases `jsRequests` while `customElements.get('en-command-palette')` stays `false`, `#settings-command-status` stays empty, and `aria-busy` stays `'false'` `[verify-functional.mjs:intent]`
- `analyze.mjs` asserts 490 unique campaign samples matching `manifest.jobs` (30 per arm/browser/profile/intent across `immediate`/`focus500`, 5 retention runs per arm) and 195 containment samples (30 timing per policy/count, 5 retention per policy with `boundaries === 0`) `[analyze.mjs:mechanism]`
- `freeze.mjs` refuses overwrite, asserts 490 campaign + 195 containment passed samples, verifies harness, containment, protocol, overlay, `support-source-audit`, `source-snapshot` SHA-256 hashes and packed `.tgz` sha512 integrity, verifies previous baseline seals, forbids symlinks, and seals with `checksums.json` + `seal.json` `[freeze.mjs:walk]`
- `server.mjs` rejects resolved file paths outside `root + '/'` `[server.mjs:serve]`

## Side Effects
- `prepare.mjs` unpacks Phase 3 cleanup `source.tar.gz`, symlinks `node_modules`, runs `tsc` and `build-ssr.mjs`, and writes candidate build outputs, logs, receipts, and tarballs under `artifacts/scoped-registry-phase-4/candidate` `[prepare.mjs:build]`
- `server.mjs` invokes `openssl` to create a self-signed TLS certificate in `tmpdir()` and serves control (Phase 3 cleanup) or candidate (Phase 4) over HTTP/2 on `127.0.0.1` `[server.mjs:certificate]`
- `campaign.mjs` launches Chromium, Firefox, and WebKit under `exclusiveBrowserWork` with CDP throttling/memory queries and writes `started.json`, `manifest.json`, `samples.jsonl`, and `summary.json` (or `failure.json`) `[campaign.mjs:exclusiveBrowserWork]`
- `analyze.mjs` writes `artifacts/scoped-registry-phase-4/comparison.json` `[analyze.mjs:writeFile]`
- `verify-functional.mjs` writes `artifacts/scoped-registry-phase-4/production-functional.json` `[verify-functional.mjs:writeFile]`
- `freeze.mjs` copies artifacts, packed `.tgz` packages, harness, and sources into `showcases/performance/baselines/scoped-registry-phase-4-v1.pending`, writes `previous-seals.json`, `baseline.json`, `checksums.json`, and `seal.json`, chmods all files to `0o444`, and renames pending to target `[freeze.mjs:rename]`

## Verification
- Run: `npm run test:probes`
