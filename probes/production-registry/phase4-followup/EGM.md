# probes/production-registry/phase4-followup

## Overview
Phase 4 follow-up production benchmark and verification harness comparing `intent`, `route`, and `eager` command-palette loading policies on the frozen Phase 4 settings workflow across Chromium, Firefox, and WebKit, covering build preparation, HTTP/2 TLS serving, browser probing and milestones, functional checks, capture verification, support-helper AST auditing, statistical analysis, and baseline freezing.

## Interface
- Exported browser init script attaching `window.__deliveryProbe` (`ready`, `resources`, `snapshot`, `remount`, `openSynthetic`, `close`, `startup`, `actionStart`, `actionPromise`, `errors`, `longTasks`) `[browser-probe.mjs:installProbe]`
- Exported browser init script attaching `window.__activationMilestones` (`attach`, `finish`, `detach`, `records`) for keydown/touch activation, `focusin`, and `aria-busy`/status feedback milestones `[milestones.mjs:installMilestones]`
- Exported async HTTP/2 TLS static server `serve(phase, port=0)` returning `{server, url, close}`; also executable as CLI taking `phase` (`process.argv[2]`) and `port` (`process.argv[3]`, default 4205) `[server.mjs:serve]`
- CLI script preparing `intent`, `route`, and `eager` policy sites from frozen Phase 4 artifacts; `--eager-only` restricts preparation to the `eager` policy `[prepare.mjs:--eager-only]`
- CLI benchmark runner supporting `--qualify` (1 block each, 21 jobs, default run `'qualification'`) vs full run (30 timing blocks + 5 retention blocks, 555 jobs, default run `'campaign'`) and `--run=` to override the output subdirectory `[campaign.mjs:--qualify]` `[campaign.mjs:--run=]`
- CLI baseline sealer; `--verify` checks the existing `showcases/performance/baselines/scoped-registry-phase-4-followup-v1` seal and checksums without writing `[freeze.mjs:--verify]`
- CLI script reading `artifacts/scoped-registry-phase-4-followup` campaign/qualification data and computing paired median bootstrap comparisons via `describe`/`pairedDifference` `[analyze.mjs:base]`
- CLI script auditing concurrent changes to `showcases/performance/src/delivery.mjs` via Acorn AST and checking isolation from `campaign.mjs` and `analysis.mjs` `[audit-support.mjs:deliveryMetrics]`
- CLI verification script checking qualification (21) and campaign (555) captures, receipts, support/workspace hashes, and `functional.json` `[verify-capture.py:evidence]`
- CLI Playwright functional suite executing 33 checks across `intent`, `route`, and `eager` policies in Chromium, Firefox, and WebKit `[verify-functional.mjs:checks]`

## Invariants
- Refuses to overwrite existing policy directories; verifies frozen Phase 4 `seal.json`, `checksums.json`, prior `receipt.json` assets, and `source.tar.gz` SHA-256; asserts only `apps/docs/src/workflow-pages/settings-entry.ts` changed and `viteConfigSha256`/`dependencyLockSha256` match the prior receipt `[prepare.mjs:Refuse overwrite]`
- Rejects path traversal (`!file.startsWith(root+'/')`), returns 204 for `/favicon.ico`, serves gzip when accepted for `.js`/`.css`/`.html`/`.json`/`.svg`, and sets `cache-control: no-cache` on `.html` vs `public,max-age=31536000,immutable` on other assets `[server.mjs:pathname]`
- Verifies all policy site asset SHA-256 hashes before and after acquisition; creates `started.json` with `{flag:'wx'}`; asserts `content-encoding: gzip`, `h2` protocol for `.js` resources, `startup.paletteDefined === (job.policy==='eager')`, `paletteCount===1`, `triggerCount===1`, `ssrMarkerRemoved`, and zero page errors/request failures `[campaign.mjs:verify]`
- For `input==='abandon'`, asserts palette stays closed and `defined === (job.policy==='eager')` after both 500ms unused wait and focus/blur + 500ms, with empty `#settings-command-status` and `aria-busy==='false'` `[campaign.mjs:abandon]`
- Asserts 555 campaign samples, `summary.failed===0`, exact job schedule match with `manifest.json`, 21 passing qualification samples, 30 samples per timing cell, and 5 retention runs per policy with checkpoints `[0,10,50,100]` and `apps===1` `[analyze.mjs:samples]`
- Asserts exact 21/555 sample counts, unique job keys matching manifest, zero errors/failures, eager first-use requests zero `.js` resources, retention checkpoints `[0,10,50,100]`, matching harness/protocol/asset/workspace/support SHA-256 hashes (allowing only audited `delivery.mjs`), and `functional.json` `passed==33` `[verify-capture.py:rows]`
- Uses Acorn AST to assert before/after `delivery.mjs` contain only one top-level `ExportNamedDeclaration` `FunctionDeclaration` named `deliveryMetrics`, neither `describe` nor `pairedDifference` in `analysis.mjs` calls `deliveryMetrics`, and `campaign.mjs` does not reference `delivery.mjs` or `deliveryMetrics` `[audit-support.mjs:deliveryMetrics]`
- Refuses overwrite of target or `.pending`; verifies 555 campaign passes, 33 functional passes, protocol/harness/support/receipt/asset SHA-256s, forbids symlinks (`!e.isSymbolicLink()`), and verifies seal/checksums before renaming `.pending` to target `[freeze.mjs:verify]`
- Asserts SSR DOM identity preservation (`root`, `input`, `dialog`, `beforeDefinition: true`), combobox focus and filtering, Escape focus restoration, abandoned-intent invariants, no-JS SSR rendering, and mobile touch focus (Chromium/WebKit) `[verify-functional.mjs:checks]`

## Side Effects
- Creates a temp directory under `tmpdir()` (`en-production-tls-`), invokes `openssl` to generate a self-signed RSA-2048 X.509 certificate, and binds an HTTP/2 TLS server on `127.0.0.1` `[server.mjs:certificate]`
- Extracts tarballs, runs `chmod -R u+w`, creates symlinks in stage `node_modules`, spawns `tsc --noEmit` and `apps/docs/scripts/build-ssr.mjs`, and writes logs, receipts, `source-final.json`, `source.tar.gz`, and `site.tar.gz` under `artifacts/scoped-registry-phase-4-followup/<policy>` `[prepare.mjs:execFileSync]`
- Acquires exclusive browser lock, starts HTTPS/HTTP2 servers, launches Chromium/Firefox/WebKit browsers, appends `samples.jsonl`, and writes `started.json`, `manifest.json`, `summary.json` (or `failure.json`) `[campaign.mjs:exclusiveBrowserWork]`
- Registers a `longtask` `PerformanceObserver`, `click`/`keydown` capture listeners, and assigns `window.__deliveryProbe` `[browser-probe.mjs:installProbe]`
- Registers `keydown`/`click`/`focusin` capture listeners, creates a `MutationObserver` on `attach()`, and assigns `window.__activationMilestones` `[milestones.mjs:installMilestones]`
- Writes `artifacts/scoped-registry-phase-4-followup/comparison.json` `[analyze.mjs:writeFile]`
- Writes `support-delivery-before.mjs`, `support-delivery-after.mjs`, and `support-audit.json` under `artifacts/scoped-registry-phase-4-followup` `[audit-support.mjs:writeFile]`
- Writes `artifacts/scoped-registry-phase-4-followup/capture-verification.json` `[verify-capture.py:capture-verification.json]`
- Acquires exclusive browser lock, launches browsers, and writes `artifacts/scoped-registry-phase-4-followup/functional.json` `[verify-functional.mjs:writeFile]`
- Copies artifacts, harness, support files, and policy archives into `.pending`, writes `previous-seal.json`, `baseline.json`, `checksums.json`, and `seal.json`, sets files to mode `0o444`, and renames `.pending` to `showcases/performance/baselines/scoped-registry-phase-4-followup-v1` `[freeze.mjs:rename]`

## Verification
- Run: `npm run test:probes`
