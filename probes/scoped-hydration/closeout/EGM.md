# probes/scoped-hydration/closeout

## Overview
Phase 5 closeout pipeline for building, cleanly testing, analyzing, reporting, freezing, and verifying git commit scope for the final once-per-island two-animation-frame readiness policy against frozen Phase 5 runtime packages and frozen Phase 4 eager assets.

## Interface
- CLI script building `prepared` and `cold` Vite bundles against frozen Phase 5 `.tgz` archives and copying frozen `eager` assets into `artifacts/scoped-registry-phase-5-closeout/production` `[prepare.py:stage]`
- CLI script exporting `HEAD` via `git archive`, overlaying Phase 5 `packages/ssr` sources, and running workspace builds and `@en-reve/ssr` tests in a clean temp checkout `[prepare-checkout.py:stage]`
- CLI script checking that current `packages/ssr/` runtime/test files and `package-lock.json` dependencies match qualified Phase 5 hashes `[check-runtime.py:checked]`
- CLI script rewriting and importing `probes/scoped-hydration/production/analyze.mjs` against `artifacts/scoped-registry-phase-5-closeout/production` and annotating `comparison.json` with historical server provenance `[analyze.mjs:analyze-capture.mjs]`
- CLI script generating a hashed closeout comparison HTML report (`comparison-<12hex>.html`) augmenting `comparison-656962fdc81a.html` with `#final-findings`, `#final-timing`, and `#final-retention` sections (9 tables total) `[report.mjs:table]`
- CLI script verifying 540 timing + 15 retention closeout samples, harness/asset/package/stage source hashes, and unchanged Phase 4 eager baseline `[verify-capture.mjs:manifest]`
- CLI Playwright script verifying frame-held first-hydration readiness, immediate reactivation, focus/Escape handling, and disposal-during-readiness `AbortError` across Chromium, Firefox, and WebKit `[verify-readiness.mjs:checks]`
- CLI Playwright script verifying the closeout report's 9 sortable `en-table` widgets, filtering, direction notes, mobile overflow, and `?progress-report` return link across Chromium, Firefox, and WebKit `[verify-report.mjs:checks]`
- CLI script sealing closeout evidence into `showcases/performance/baselines/scoped-registry-phase-5-closeout-v1` `[freeze.py:dest]`
- CLI script generating explicit Phase 5 staging manifests (`commit-paths.txt` and `commit-paths.nul`) `[commit-scope.py:paths]`
- CLI script verifying git staged index matches `commit-paths.txt`, working tree bytes, and all three frozen baseline seals/checksums `[verify-index.py:staged]`

## Invariants
- Refuses to overwrite existing `prepared/site`; preserves `index.html` and `rendered.json` identically from the original Phase 5 stage `[prepare.py:prepared/site]`
- Asserts every non-README `packages/ssr/` file matches SHA-256 recorded in `artifacts/scoped-registry-phase-5/verification.json` and `package-lock.json` dependencies match `packages/ssr/package.json` `[check-runtime.py:sha256]`
- Asserts `summary.failed===0`, `timing===540`, `retention===15`, 555 unique exact job keys, all `status==='ok'` with empty errors/failures, matching harness/asset/package/stage source SHA-256s, and eager receipt assets deeply equal frozen Phase 5-v1 reference `[verify-capture.mjs:samples]`
- Asserts island remains hydrating until 2 animation frames flush before becoming ready; reactivation resolves immediately even with frames held; `dispose()` while frames are held rejects activation with `AbortError`, sets state to `disposed`, and leaves `en-command-palette.open` `false` `[verify-readiness.mjs:readinessFrames]`
- Asserts 9 `en-table` elements, `#report-return` visibility conditioned on `?progress-report`, ascending/descending sort order on `#timing`, `#ssr-latency`, and `#final-timing`, row filtering, `/negative/i` direction notes on 7 tables, mobile `scrollWidth <= innerWidth+1`, and zero `pageerror`s `[verify-report.mjs:en-table]`
- Asserts destination freeze does not exist, `capture-verification.json` passed, report SHA-256 matches `report.json`, `report-verification.json` has 3 browser checks, and earlier freezes (`scoped-registry-phase-5-v1`, `scoped-registry-phase-5-ssr-investigation-v1`) match their seals and `checksums.sha256` `[freeze.py:dest]`
- Asserts every enumerated file exists and the git staging index is empty before writing staging manifests `[commit-scope.py:git diff]`
- Asserts staged git index file list equals `commit-paths.txt`, staged bytes equal working tree bytes for every file, and all three frozen baseline archives verify against staged `seal.json` and `checksums.sha256` `[verify-index.py:staged]`

## Side Effects
- Creates temp dir `phase5-closeout-*`, extracts frozen `.tgz` packages, runs Vite builds, writes `stage.txt`, `build.log`, `receipt.json`, `source.json`, and copies `eager` under `artifacts/scoped-registry-phase-5-closeout/production` `[prepare.py:mkdtemp]`
- Creates temp dir `phase5-commit-check-*`, extracts `git archive HEAD`, copies Phase 5 SSR files, runs `npm run build` for 5 workspace packages and `npm test -w @en-reve/ssr`, and writes `checkout.txt` and `clean-build-tests.log` `[prepare-checkout.py:mkdtemp]`
- Writes generated `analyze-capture.mjs` and updates `comparison.json` under `artifacts/scoped-registry-phase-5-closeout/production` `[analyze.mjs:writeFile]`
- Writes hashed HTML report with `{flag:'wx'}` to `artifacts/scoped-registry-production-v1/page/` and `artifacts/scoped-registry-phase-5-closeout/production/`, plus `report.json` `[report.mjs:writeFile]`
- Writes `artifacts/scoped-registry-phase-5-closeout/production/capture-verification.json` `[verify-capture.mjs:writeFile]`
- Acquires browser lock, starts HTTPS server, launches Chromium/Firefox/WebKit, monkey-patches `window.requestAnimationFrame`/`cancelAnimationFrame` in page, and writes `artifacts/scoped-registry-phase-5-closeout/readiness-browser.json` `[verify-readiness.mjs:exclusiveBrowserWork]`
- Acquires browser lock, launches Chromium/Firefox/WebKit, saves desktop/mobile PNG screenshots, and writes `artifacts/scoped-registry-phase-5-closeout/report-verification.json` `[verify-report.mjs:exclusiveBrowserWork]`
- Creates `showcases/performance/baselines/scoped-registry-phase-5-closeout-v1`, copies campaign/logs/harness/sources/manual artifacts, and writes `checksums.sha256`, `seal.json`, and `artifacts/scoped-registry-phase-5-closeout/freeze.json` `[freeze.py:copytree]`
- Writes `commit-paths.txt` and `commit-paths.nul` under `artifacts/scoped-registry-phase-5-closeout` `[commit-scope.py:commit-paths.txt]`

## Verification
- Run: `npm run test:probes`
