# tooling/theme-proof

## Overview
Orchestrator running the full theme regression suite (optional build, customization check, Node unit tests, candidate contrast, property/scope browser probes, and six Playwright suites) with per-step logs and wall-clock results.

## Interface
- `[regression.mjs:--skip-build]` — Optional CLI flag skipping `npm run build` (any other argument throws `'Usage: npm run test:theme -- [--skip-build]'`).
- `[regression.mjs:EN_THEME_TEST_OUTPUT_DIR]` — Env var selecting output directory (defaults to `node_modules/.cache/theme-regression`); also reads `EN_WORKFLOW_TEST_PORT` (defaults to `'4596'`).

## Invariants
- `[regression.mjs:args]` — Rejects any CLI argument other than `--skip-build`.
- `[regression.mjs:run]` — Fails fast and throws an error naming the failed step and log file if any subprocess exits with a non-zero code or signal.

## Side Effects
- `[regression.mjs:run]` — Creates output directory, spawns child processes (`npm run build`, `tooling/customization/verify.mjs --check`, `node --test --test-concurrency=3` across token/tooling/theme-proof/catalogue tests, `tooling/theme-candidates/originals/verify.mjs`, `property-browser/probe.mjs`, `scope-browser/probe.mjs`, and 6 Playwright configs: `theme-cascade`, `state-paint`, `api-contracts`, `composition`, `theme-regression`, `theme-refresh`) with per-step output env vars, streams output to stdout, writes `<id>.log` and `results.json` after each step, and reads `docs/playwright.json` to print final stats.

## Verification
- Run: `npm run test:tooling`
