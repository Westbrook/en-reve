# Performance Results Reader (`showcases/performance-results`)

## Overview
Isolated static site and Playwright verification suite for rendering and browsing dated showcase performance reports with interactive `<en-data-table>` sorting and CSV export.

## Interface
- `[playwright.config.js:default]` — Default-exported Playwright config via `defineConfig(..., pipelineOutput(import.meta.url))` targeting `./tests` (`**/*.spec.js`) across `chromium`, `firefox`, and `webkit`; honors `EN_READER_ORIGIN` (default `http://127.0.0.1:4188`) and `EN_EXECUTION_OWN_SERVERS`.
- `[vite.config.js:default]` — Default-exported Vite config via `defineConfig` honoring `PERF_REPORT_BASE` (via `reportBase`) and `PERF_REPORT_OUTPUT` (default `'dist'`), with `isolation(...)` plugin.
- [./scripts/EGM.md](./scripts/EGM.md) — Report rendering, receipt validation, sort-coverage partitioning, and Playwright reader verification scripts.
- [./src/EGM.md](./src/EGM.md) — Client-side interactive table runtime, numeric/CSV utilities, and base-safe hash navigation.

## Invariants
- `[playwright.config.js:forbidOnly]` Enforces `forbidOnly: true`, `fullyParallel: false`, `workers: 2`, omits `webServer` when `EN_READER_ORIGIN` is set, and disables `reuseExistingServer` when `EN_EXECUTION_OWN_SERVERS === '1'`.
- `[vite.config.js:isolation]` Enforces showcase dependency isolation via `isolation(fileURLToPath(new URL('.', import.meta.url)))`.

## Side Effects
- `[playwright.config.js:webServer]` Configures Playwright to launch `npm run preview` at `http://127.0.0.1:4188` when `EN_READER_ORIGIN` is unset and write JSON test output to `artifacts/browser-tests.json` (with `pipelineOutput(import.meta.url)`).

## Verification
- Run: `npm test` (from `showcases/performance-results`)
