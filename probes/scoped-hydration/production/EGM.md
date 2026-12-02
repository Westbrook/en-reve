# probes/scoped-hydration/production

## Overview
Full Phase 5 scoped SSR and progressive hydration production benchmark suite comparing sealed Phase 4 `eager` against Phase 5 `prepared` and `cold` command-palette islands across build/pack preparation, SSR rendering, browser campaigns, retention diagnostics, server-cost microbenchmarks, functional tests, statistical analysis, HTML report generation, verification, and baseline freezing.

## Interface
- Exported island contract: `version='1'`, `definitions=[commandPaletteDefinition]`, `template(snapshot)`, and `ready(root, signal)` delegating to `settleBeforeFocus` `[island.mjs:template]`
- Exported abort-aware, disconnect-aware two-`requestAnimationFrame` settling helper `settleBeforeFocus(root, signal)` `[settle-before-focus.mjs:settleBeforeFocus]`
- Exported Phase 4 eager recipe `create({root, template, snapshot, scope})` and re-exported `createElementScope` `[phase4.mjs:create]`
- Exported Phase 5 `createHydrationIsland` wrapper `create(options)` supporting `?delay` (1500ms) and `?fail` (first attempt error) query params, plus re-exported `createElementScope` `[phase5.mjs:create]`
- Browser entry script exposing `window.study` (`policy`, `records`, `errors`, `shellReady`, `snapshot`, `action`, `open`, `close`, `settle`, `cycle`) parameterized by build-time `__POLICY__` `[boot.mjs:study]`
- Exported HTTP/2 TLS server `serve(phase, port=0, base=...)` (also CLI entry defaulting to `'prepared'`, port 4230) `[server.mjs:serve]`
- Standalone HTTP server on `127.0.0.1:4231` serving `PHASE5_REVIEW_ROOT` (default `artifacts/scoped-registry-phase-5-closeout/production/cold/site`) with `private, no-cache` `[manual.mjs:PHASE5_REVIEW_ROOT]`
- CLI script SSR-rendering the two-island 50-command page into `index.html` and `rendered.json` `[render.mjs:renderToString]`
- CLI script exporting parent commit `5cab32d9311cb1a730fa9741e3334d03f7fc442a`, overlaying Phase 5 SSR files, building/packing 5 `@en-reve/*` packages, rendering SSR HTML, and Vite-building `eager`, `prepared`, and `cold` sites `[prepare.py:phase4]`
- CLI flags `--qualify`, `--run=<name>`, and env `PHASE5_CAPTURE_ROOT` driving the 555-job (or 21-job qualification) Playwright timing + retention campaign `[campaign.mjs:--qualify]`
- CLI script testing `delayed-chunk`, `failed-chunk`, and `no-js` scenarios across Chromium, Firefox, and WebKit `[functional.mjs:PHASE5_CAPTURE_ROOT]`
- CLI supplementary diagnostic running 3x100-cycle Chromium retention checks with immediate, +1s, and +5s GC checkpoints `[retention-settlement.mjs:runs]`
- CLI flags `--isolated` and `--out=<path>` benchmarking 30 serial SSR renders after 5 warmups for `createScopedRenderer` vs warm `renderToString` `[server-cost.mjs:--isolated]`
- CLI script (optional `process.argv[2]` run name, default `campaign-v1`) computing paired median bootstrap comparisons (2,000 resamples, seed 42) into `comparison.json` `[analyze.mjs:run]`
- CLI script generating standalone hashed HTML report (`comparison-<12hex>.html`) with bundled client JS and CSS `[report.mjs:table]`
- CLI script (optional `process.argv[2]` run name, default `campaign-v2`) verifying 540 timing + 15 retention samples, harness/asset/package/overlay hashes, and identical non-SSR packages `[verify-capture.mjs:run]`
- CLI script verifying the generated report's 5 sortable `en-table` widgets across Chromium, Firefox, and WebKit `[verify-report.mjs:checks]`
- CLI script (optional `sys.argv[1]`, default `campaign-v2`) sealing Phase 5 artifacts, packed tarballs, and parent source archive into `showcases/performance/baselines/scoped-registry-phase-5-v1` `[freeze.py:run]`

## Invariants
- Rejects with `DOMException('Modal readiness canceled', 'AbortError')` and cancels pending frame/abort listener if `signal?.aborted`, `!root.isConnected`, `root.ownerDocument !== document`, or `!view` `[settle-before-focus.mjs:unavailable]`
- Throws `'Command input did not receive focus'` if palette input does not match `:focus` within 60 animation frames; always resets `aria-busy` to `'false'` in `finally` `[boot.mjs:open]`
- Adds temporary `defer-hydration` and `data-en-hydration-release` attributes to custom elements before `importNode`/`hydrate` and removes them only after `scope.register` and `scope.upgrade` `[phase4.mjs:defer-hydration]`
- Verifies asset SHA-256s before and after campaign; creates `started.json` with `{flag:'wx'}`; asserts `content-encoding: gzip`, `h2` protocol, focus inside palette, Escape focus restoration, second island isolation (`isolated === (job.policy==='eager'?1:0)`), and zero errors/failures `[campaign.mjs:verify]`
- Throws if rendered HTML lacks `'en-command-palette'` or `'Settings commands'`; discards 5 warmup renders before recording 30 samples `[server-cost.mjs:Missing rendered palette]`
- Asserts `summary.failed===0`, `timing===540`, `retention===15`, 30 samples per timing cell, 5 retention runs per policy, and 30 server-cost samples per phase `[analyze.mjs:summary]`
- Asserts 555 unique exact jobs, retention checkpoints `[0,10,50,100]`, matching harness/asset/package/overlay hashes, and identical SHA-256 across `eager` and `prepared` for `elements`, `primitives`, `styles`, and `tokens` tarballs `[verify-capture.mjs:samples]`
- Asserts 5 `en-table` elements, sorting, filtering, `/negative/i` direction notes on 4 tables, mobile `scrollWidth <= innerWidth+1`, `?progress-report` return-link toggling, and zero `pageerror`s `[verify-report.mjs:en-table]`
- Asserts destination directory does not exist, `timing==540`, `retention==15`, `failed==0`, and all asset/package/overlay SHA-256s match receipts before sealing `[freeze.py:dest]`

## Side Effects
- Creates temp dir `phase5-production-*`, runs `git archive`, `npm run build`, `npm pack` (using `/private/tmp/phase5-npm-cache`), `node render.mjs`, and Vite builds; writes `stage.txt`, `source.json`, `build.log`, `.tgz` archives, site builds, and `receipt.json` under `artifacts/scoped-registry-phase-5/production` `[prepare.py:mkdtemp]`
- Installs SSR DOM shim (`@en-reve/ssr/install.js`), registers definitions into global `customElements`, and writes `index.html` and `rendered.json` `[render.mjs:writeFile]`
- Generates self-signed TLS cert via `openssl` in `tmpdir()` and binds HTTP/2 TLS server on `127.0.0.1` `[server.mjs:certificate]`
- Binds HTTP server on `127.0.0.1:4231` `[manual.mjs:createServer]`
- Installs `longtask` and `layout-shift` `PerformanceObserver`s, attaches click listeners, starts eager/prepared island activation/loading, appends `?progress-report` link, and assigns `window.study` `[boot.mjs:window.study]`
- Acquires browser lock, starts 3 HTTPS servers, launches Chromium/Firefox/WebKit, appends `samples.jsonl`, and writes `started.json`, `manifest.json`, `summary.json` (or `failure.json`/`failure.png`) `[campaign.mjs:exclusiveBrowserWork]`
- Acquires browser lock, intercepts `**/island-*.js` routes, launches browsers, and writes `<base>/functional.json` `[functional.mjs:exclusiveBrowserWork]`
- Acquires browser lock, launches Chromium with CDP GC calls, and writes `artifacts/scoped-registry-phase-5/production/retention-settlement.json` `[retention-settlement.mjs:exclusiveBrowserWork]`
- Spawns worker renderer (when `--isolated`) or installs global SSR shim, and writes JSON samples to `--out` `[server-cost.mjs:writeFile]`
- Writes `artifacts/scoped-registry-phase-5/production/comparison.json` `[analyze.mjs:writeFile]`
- Copies `client.js`, runs `esbuild`, and writes hashed HTML report (`{flag:'wx'}` in `artifacts/scoped-registry-production-v1/page/` and copy in `base`) plus `report.json` `[report.mjs:writeFile]`
- Writes `artifacts/scoped-registry-phase-5/production/capture-verification.json` `[verify-capture.mjs:writeFile]`
- Acquires browser lock, launches browsers, saves PNG screenshots, and writes `artifacts/scoped-registry-phase-5/production/report-verification.json` `[verify-report.mjs:exclusiveBrowserWork]`
- Copies campaign artifacts, packed packages, harness, sources, runs `git archive` for `phase4-authored-source.tar.gz`, and writes `checksums.sha256` and `seal.json` in `showcases/performance/baselines/scoped-registry-phase-5-v1` `[freeze.py:copytree]`

## Verification
- Run: `npm run test:probes`
