# Performance Results Scripts (`showcases/performance-results/scripts`)

## Overview
Build, rendering, receipt-validation, and Playwright browser-verification scripts for the standalone performance-results reader (`showcases/performance-results`).

## Interface
- `[acquisition-tables.mjs:validateAcquisitionTable]` — Validates nine-system acquisition table headers, row uniqueness, and date format.
- `[deployment.mjs:reportBase]` — Normalizes and validates the deployment base path (`reportBase(value = '/')`).
- `[reader-test-receipts.mjs:validateLegacyReaderTestReceipts]`, `[reader-test-receipts.mjs:validateReaderTestReceipts]` — Validates Playwright reader test receipts against build timestamps and coverage digests.
- `[render.mjs:PERF_REPORT_SOURCE]`, `[render.mjs:PERF_REPORT_BASE]` — CLI script rendering Markdown performance reports (default `plans/native-showcase-performance-results.md`) into HTML, JSON table/comparison payloads, and copied document assets.
- `[sort-coverage.mjs:tables]`, `[sort-coverage.mjs:partitionTables]`, `[sort-coverage.mjs:sortGroups]`, `[sort-coverage.mjs:sortTitle]`, `[sort-coverage.mjs:coverageFor]`, `[sort-coverage.mjs:coverageDigest]`, `[sort-coverage.mjs:sortFailures]` — Table sort-coverage partitioning, SHA-256 digesting, and monotonicity checking.
- `[verification-output.mjs:verificationOutput]`, `[verification-output.mjs:readerURL]` — Output directory creation honoring `EN_READER_VERIFY_OUTPUT` / `EN_TEST_PIPELINE_OUTPUT` and URL resolution honoring `EN_READER_ORIGIN` (default `http://127.0.0.1:4188`).
- `[verify-calendar-variants.mjs:output]`, `[verify-en-reve-main.mjs:output]`, `[verify-spectrum-gen2.mjs:output]` — Executable Playwright verifiers for calendar variants, En Reve main, and Spectrum WC Gen2 + Gen1 reader views.
- `[verify-view.mjs:EN_READER_TEST_RECEIPT]` — Executable Playwright screenshot and receipt verifier honoring `EN_READER_TEST_RECEIPT` (default `artifacts/browser-tests.json`).

## Invariants
- `[acquisition-tables.mjs:validateAcquisitionTable]` Acquisition tables must have `headers[0..2] === ['Implementation', 'Run ID', 'Date (UTC)']`, exactly 9 unique rows, exactly 1 `'Web Awesome'` row, uniform row lengths, non-empty implementation/run IDs, and date matching `'—'` or `/^\d{4}-\d{2}-\d{2}$/`.
- `[deployment.mjs:reportBase]` Base path must match `/^\/(?:[a-zA-Z0-9_-]+\/)*$/`.
- `[reader-test-receipts.mjs:checkReport]`, `[reader-test-receipts.mjs:cleanPass]` Receipts must have 0 global errors, 0 flaky, 0 skipped, finite `startTime >= buildMtimeMs`, finite `duration >= 0`, and single-attempt clean passes.
- `[reader-test-receipts.mjs:validateLegacyReaderTestReceipts]` Legacy receipts require 15 unique cases across chromium/firefox/webkit and permit a focused rerun only for a single firefox `groups.spec.js` numeric-sort `timedOut` failure.
- `[reader-test-receipts.mjs:validateReaderTestReceipts]` Partitioned receipts forbid focused reruns, require clean passes for all non-legacy cases and all `sortGroups` across chromium/firefox/webkit, and require `sort-coverage-sha256` annotations matching `coverageDigest(group)`.
- `[render.mjs:PERF_REPORT_SOURCE]`, `[render.mjs:resources]`, `[render.mjs:renderer.html]`, `[render.mjs:renderer.link]`, `[render.mjs:comparison]` Runs `dateReportTables({ check: true })` when `PERF_REPORT_SOURCE` is unset; local links must stay inside the repo with `.md`/`.json`/`.txt` extension; non-allowlisted raw HTML is escaped; disallowed link schemes are stripped; exactly one first-reference-comparison table is required.
- `[sort-coverage.mjs:sortFailures]` Enforces exact direction, 1 `aria-sort` marker, expected row count, missing values (`'—'` or `''`) last, finite numeric parsing, and monotonic ordering.
- `[verification-output.mjs:verificationOutput]` Creates output directories non-recursively when env overrides are set to refuse overwriting prior evidence.
- `[verify-calendar-variants.mjs:exclusiveBrowserWork]`, `[verify-en-reve-main.mjs:exclusiveBrowserWork]`, `[verify-spectrum-gen2.mjs:exclusiveBrowserWork]`, `[verify-view.mjs:validateAcquisitionTable]` Enforce minimum table counts, exact rendered values, bidirectional sorting with missing values last, no 390x844 overflow, sticky Implementation column within 2px, visible Progress Report link, and zero `pageerror` events across chromium/firefox/webkit.

## Side Effects
- `[render.mjs:writeFile]` Deletes and recreates `public/` and `public/documents/`, copies linked files and `public/results.md`, writes `src/comparison.json`, `src/tables.json`, `index.html`, and `public/source.json`, and logs to stdout.
- `[sort-coverage.mjs:tables]` Synchronously reads `../src/tables.json` at module load.
- `[verification-output.mjs:verificationOutput]` Creates output directories on disk via `mkdir`.
- `[verify-calendar-variants.mjs:exclusiveBrowserWork]`, `[verify-en-reve-main.mjs:exclusiveBrowserWork]`, `[verify-spectrum-gen2.mjs:exclusiveBrowserWork]`, `[verify-view.mjs:writeFile]` Acquire `exclusiveBrowserWork`, launch Playwright chromium/firefox/webkit against `readerURL`, capture PNG screenshots, write `verification.json`, and log JSON to stdout.

## Verification
- Run: `npm test` (from `showcases/performance-results`)
