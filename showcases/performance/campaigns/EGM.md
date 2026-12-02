# Performance Campaigns (`showcases/performance/campaigns`)

## Overview
Campaign lifecycle orchestration, environment diagnostics, certificate generation, current-source/DOM-census stages, run verification, reporting, and portable content-addressed bundle transfer for isolated performance campaigns.

## Interface
- `[certificate.mjs:certificate]` — Generates a self-signed TLS keypair (`key.pem`, `cert.pem`) under `.cache/`.
- `[config.mjs:lab]`, `[config.mjs:repo]`, `[config.mjs:safeId]`, `[config.mjs:validate]`, `[config.mjs:context]`, `[config.mjs:plan]`, `[config.mjs:calendarContext]` — Campaign configuration schema validation, path/context resolution, stage planning, and `EN_PERF_CAMPAIGN` loading.
- `[current.mjs:ctx]` — Executable stage script building and snapshotting current En Reve sources for `kind === 'current'` campaigns.
- `[doctor.mjs:doctor]` — Environment readiness check for pinned Node/npm, OpenSSL, Playwright, browser binaries, inventory, and TLS certificates.
- `[dom.mjs:ctx]` — Executable connected-DOM census stage script for `kind === 'current'` campaigns.
- `[execute.mjs:execute]`, `[execute.mjs:node]` — Subprocess execution helpers with optional exclusive log capture.
- `[report.mjs:sampleImplementation]`, `[report.mjs:verifyRun]`, `[report.mjs:campaignReport]` — Run manifest/sample verification and campaign `tables.json` + `results.md` generation.
- `[run.mjs:captureSource]`, `[run.mjs:runCampaign]` — Git source capture and full campaign orchestration.
- `[setup.mjs:setup]` — Cold-start setup runner installing dependencies, Playwright browsers, builds, inventory, and functional qualification.
- `[transfer.mjs:portablePath]`, `[transfer.mjs:sourceIncluded]`, `[transfer.mjs:createBundle]`, `[transfer.mjs:verifyBundle]`, `[transfer.mjs:restoreBundle]`, `[transfer.mjs:transfer]` — Portable gzipped content-addressed evidence/source bundle creation, verification, and restoration.

## Invariants
- `[config.mjs:safeId]` Requires `/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}$/`.
- `[config.mjs:validate]` Rejects unknown fields; enforces `schemaVersion === 1`, `kind` in `native`/`calendar`/`current`, unique allowed systems/profiles/caches/suites, nonnegative safe-integer seed, sample counts in `1..10000`, fixed matrix for `calendar`, `safeId` `referenceCampaign` only for `calendar`, valid `suiteOptions` (non-calendar only; strictly increasing checkpoints `0..10000` for `memory`), and `en-reve` inclusion for `current`.
- `[current.mjs:entries]`, `[current.mjs:writeFile]` Requires `config.kind === 'current'`, registered `current-en-reve` build, non-colliding `<id>-current` variant ID, and exclusive writes (`flag: 'wx'`) for `builds.json` and `consumer-inputs.json`.
- `[doctor.mjs:doctor]` Verifies pinned Node (`.node-version`), pinned npm (`package.json#packageManager`), OpenSSL, `@playwright/test` version match, Playwright browser executables, `.cache/inventory.json`, and unexpired `.cache/cert.pem` + `.cache/key.pem`.
- `[dom.mjs:collectorControl]`, `[dom.mjs:writeFile]` Requires `config.kind === 'current'`, verifies served asset SHA-256s, passes an in-browser synthetic `collectorControl` check (`total.nodes===20`, `date.nodes===3`, `shadowRoots===1`, `baseParts===1`, detached template excluded), asserts `cardCount === 16`, and writes `dom.json` with `flag: 'wx'`.
- `[execute.mjs:execute]` Opens log files with `flag: 'wx'` and rejects on non-zero exit code or signal.
- `[report.mjs:verifyRun]`, `[report.mjs:campaignReport]` Enforces `manifest.jobs` array, unique known sample IDs, identity field agreement, status in `ok`/`failed`, required `startedAt` (`finishedAt` unless `lighthouse`), `safeId` on campaign/run IDs, and `state.id === ctx.id`.
- `[run.mjs:runCampaign]`, `[setup.mjs:setup]` Refuse pre-existing directory/run/variant/inventory collisions and write manifests/receipts with `flag: 'wx'`.
- `[transfer.mjs:portablePath]`, `[transfer.mjs:sourceIncluded]`, `[transfer.mjs:createBundle]`, `[transfer.mjs:verifyBundle]`, `[transfer.mjs:transfer]` Reject unsafe paths, symlinks, non-regular files, and `--output` inside repo; verify `manifest.sha256`, `schemaVersion === 1`, exact byte lengths/SHA-256s, and concurrent source-edit detection.

## Side Effects
- `[certificate.mjs:certificate]` Runs `openssl req -x509` in a temporary `.cache/` directory, moves `key.pem`/`cert.pem` into `.cache/`, and removes the scratch directory.
- `[config.mjs:validate]`, `[config.mjs:calendarContext]` Synchronously reads `registry/systems.json`, `profiles/profiles.json`, and `EN_PERF_CAMPAIGN`.
- `[current.mjs:node]` Runs `experiments/build-current.mjs`, copies variant assets to `.cache/variants/<id>-current`, updates `reports/en-reve-experiments.json`, and writes campaign build snapshots.
- `[doctor.mjs:doctor]` Spawns `npm --version`, `openssl version`, and `openssl x509`.
- `[dom.mjs:exclusiveBrowserWork]` Acquires `exclusiveBrowserWork`, starts local HTTPS servers, launches Chromium for 3 repeats per implementation, and writes `dom.json`.
- `[execute.mjs:execute]` Spawns child processes and streams stdout/stderr to terminal and optional log file.
- `[report.mjs:campaignReport]` Writes `tables.json` and `results.md` and logs to stdout.
- `[run.mjs:captureSource]`, `[run.mjs:runCampaign]` Runs `git rev-parse`/`git status --porcelain`, creates campaign directories, executes planned stages, runs `src/cli.mjs bundles`, updates `state.json`, and calls `campaignReport`.
- `[setup.mjs:setup]` Runs `npm ci`, installs Playwright browsers, builds showcases, runs `prepare`, runs functional qualification, and writes setup receipts.
- `[transfer.mjs:createBundle]`, `[transfer.mjs:restoreBundle]`, `[transfer.mjs:transfer]` Runs git inspection, creates/verifies/restores gzipped content-addressed bundles, applies `chmod`, and writes `PERFORMANCE-TRANSFER.json`.

## Verification
- Run: `npm test` (from `showcases/performance`)
