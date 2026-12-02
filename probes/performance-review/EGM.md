# probes/performance-review

## Overview
Local Chromium diagnostic probe measuring `dist/` asset sizes (raw/gzip9/brotli11), declarative shadow DOM style deduplication, gated or ungated SSR-to-hydration timings, theme switches, code-disclosure highlighting, and idle observer/longtask behavior, accompanied by a CLI summarizer.

## Interface
- Env vars `EN_REVE_PERF_OUTPUT` (default `probes/performance-review/evidence`), `EN_REVE_PERF_URL` (default `http://127.0.0.1:4196/`), `EN_REVE_PERF_LABEL` (default `'candidate'`), `EN_REVE_PERF_CPU_RATE` (default `1`), `EN_REVE_PERF_GATED` (`true` unless `'false'`), and `EN_REVE_PERF_ALL_DISCLOSURES` (`true` when `'true'`) `[measure.mjs:cpuRate]` `[measure.mjs:gated]` `[measure.mjs:allDisclosures]`
- Exported `navigationBodyCapture(session, page, expectedBytes)` returning `{ policy, read(response) }` for CDP `Network.getResponseBody` capture `[response-body.mjs:navigationBodyCapture]`
- CLI `node summarize.mjs <report.json...>` reads report paths from `process.argv.slice(2)` and outputs compact JSON summaries to stdout `[summarize.mjs:process.argv]`

## Invariants
- `EN_REVE_PERF_CPU_RATE` must be finite and `>= 1` `[measure.mjs:cpuRate]`
- `navigationBodyCapture` requires a safe positive integer `expectedBytes` with `maxTotalBufferSize <= 0x7fffffff`, requires the page's main navigation response, and expects exactly one matching Document response `[response-body.mjs:navigationBodyCapture]`
- Served document bytes SHA-256 must match `dist/index.html` (`report.assets[0].sha256`), and `buildChangedDuringProbe` records if `dist/index.html` changes during the run `[measure.mjs:htmlSha256]` `[measure.mjs:buildChangedDuringProbe]`

## Side Effects
- Launches headless Chromium for 3 samples, injects `window.__enPerf` init script wrapping `globalThis.ResizeObserver` and registering `PerformanceObserver`/`MutationObserver`/click hooks, optionally sets CDP `Emulation.setCPUThrottlingRate`, and writes `<output>/<label>.json` `[measure.mjs:chromium]`
- Enables CDP `Network.enable` with expanded buffer limits and fetches document bodies via `Network.getResponseBody` `[response-body.mjs:navigationBodyCapture]`
- `summarize.mjs` reads report files and writes formatted JSON to stdout `[summarize.mjs:readFile]`

## Verification
- Run: `npm run test:probes`
