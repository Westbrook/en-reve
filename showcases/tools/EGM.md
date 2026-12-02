# Showcase Tooling (`showcases/tools`)

## Overview
Build, isolated dependency installation, Vite dependency-isolation enforcement, static serving, Playwright smoke/secondary/inspection suites, and verification-receipt generation for the nine isolated comparison showcases.

## Interface
- `[build.mjs:projects]` — Exported array of 9 showcase project names; CLI script honoring `SHOWCASE_FILTER`.
- `[inspect.mjs:SHOWCASE_ARTIFACTS]` — CLI script honoring `SHOWCASE_ARTIFACTS` (default `'../artifacts/'`) and `SHOWCASE_FILTER` to capture desktop inspection metadata and screenshots.
- `[install.mjs:SHOWCASE_FILTER]` — CLI script honoring `SHOWCASE_FILTER` to install dependencies for the 9 showcase projects plus `'tools'`.
- `[isolation-plugin.mjs:isolation]` — Exported Vite/Rollup plugin factory `isolation(projectRoot)` returning plugin `'showcase-dependency-isolation'` with `generateBundle()`.
- `[qualify.mjs:--systems]` — Standalone CLI driver requiring `--systems`, `--artifacts`, and `--receipt` options.
- `[record-verification.mjs:SHOWCASE_RECEIPT]` — CLI script honoring `SHOWCASE_ARTIFACTS`, `SHOWCASE_FILTER`, and `SHOWCASE_RECEIPT` (default `'verification.json'`) to emit a verification receipt.
- `[secondary.mjs:SHOWCASE_ARTIFACTS]` — CLI script honoring `SHOWCASE_ARTIFACTS` and `SHOWCASE_FILTER` to run secondary Playwright checks against ports 4510..4518.
- `[serve.py:PROJECTS]` — Executable Python script reading `showcases/performance/registry/systems.json` and serving each project's `dist/` on `127.0.0.1` ports `4510+index`.
- `[smoke.mjs:SHOWCASE_ARTIFACTS]` — CLI script honoring `SHOWCASE_ARTIFACTS` and `SHOWCASE_FILTER` to run Playwright smoke checks against ports 4510..4518.

## Invariants
- `[isolation-plugin.mjs:isolation]` Every bundled filesystem module resolved via `realpathSync` must reside under `projectRoot` or `../shared`; otherwise throws an `Error`.
- `[qualify.mjs:args]` Requires `--systems`, `--artifacts`, and `--receipt`; runs under `exclusiveBrowserWork` lock and throws if any child suite exits non-zero.
- `[record-verification.mjs:SHOWCASE_FILTER]` Throws if `SHOWCASE_FILTER` is set without `SHOWCASE_RECEIPT`, if any selected project fails smoke/secondary checks, has page/console errors, lacks `visual.cards === 16`, has `visual.overflow`, has a `build.lockfileSha256` mismatch with `package-lock.json`, or if zero projects are qualified.
- `[serve.py:directory]` Exits with `SystemExit` if any project's `dist` directory does not exist.
- `[smoke.mjs:checks]` Asserts 16 `.showcase-card` elements, 0 `.site-header,.showcase-theme,#scope-gaps`, interactive controls/dialogs/reset isolation, `scrollWidth <= 390` at 390x844 viewport, and `.progress-return` link to `http://127.0.0.1:4177` only when `?progress-report` is present.
- `[secondary.mjs:checks]` Asserts activity period update (`'600'`), teammate invitation (`'Ada Lovelace'`), study popover visibility, and 2-column `.showcase-grid` at 900x1000 viewport.

## Side Effects
- `[build.mjs:spawnSync]` Spawns `npm run build` synchronously in each selected showcase directory and calls `process.exit` on non-zero status.
- `[install.mjs:spawnSync]` Spawns `npm ci --workspaces=false --no-audit --no-fund` synchronously in each selected directory and calls `process.exit` on non-zero status.
- `[isolation-plugin.mjs:generateBundle]` Reads `package.json` and `package-lock.json` and emits `build-metadata.json` into the bundle.
- `[inspect.mjs:writeFile]`, `[secondary.mjs:writeFile]`, `[smoke.mjs:writeFile]`, `[record-verification.mjs:writeFile]` Launch headless Chromium, navigate to `http://127.0.0.1:(4510+i)`, create artifact directories, write PNG screenshots and JSON receipts (`inspection.json`, `secondary.json`, `smoke.json`, `verification.json`), log JSON to stdout, and set `process.exitCode = 1` on failures.
- `[qualify.mjs:spawn]` Acquires `exclusiveBrowserWork` lock and spawns `smoke.mjs`, `secondary.mjs`, `inspect.mjs`, and `record-verification.mjs` sequentially.
- `[serve.py:ThreadingHTTPServer]` Binds HTTP servers on `127.0.0.1:4510+index` in daemon threads, prints URLs to stdout, and blocks on `signal.pause()`.

## Verification
- Run: `npm test` (from `showcases/tools`)
