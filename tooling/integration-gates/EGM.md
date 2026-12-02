# tooling/integration-gates

## Overview
Orchestration framework for smoke and exact-commit integration gates, providing stage catalog/selection, cooperative machine/browser resource locks, Playwright config wrapping, browser capability provenance, frozen archive verification, clean-checkout metadata reproduction, and portable evidence bundling.

## Interface
- `[run.mjs:parseArgs]` — Exported function `parseArgs(args)` parsing `--mode`, `--stage`, `--base`, `--commit`, `--output`, `--skip`, and `--list`.
- `[run.mjs:main]` — Exported async function `main(args = process.argv.slice(2))` CLI entry point for listing or running integration-gate stages.
- `[catalog.mjs:catalog]` — Exported function `catalog(root)` returning all integration-gate stage definitions.
- `[catalog.mjs:groups]` — Exported object mapping named groups (`virtualization`, `diagnostics`, `consumer`, `date-fixtures`, `metadata`, `release`, `theme`, `registry`, `delivery`) to stage IDs.
- `[catalog.mjs:selection]` — Exported function `selection(stages, {mode='smoke', changed=[], only=[]}={})` resolving required stages, dependency closure, and focused/full workflow filters.
- `[runner.mjs:hash]` — Exported function computing `sha256:<hex>` digest.
- `[runner.mjs:git]` — Exported function executing synchronous git commands in `root`.
- `[runner.mjs:atomic]` — Re-exported atomic JSON writer from `resources.mjs`.
- `[runner.mjs:acquireLock]` — Re-exported directory lock acquirer from `resources.mjs`.
- `[runner.mjs:filesBelow]` — Exported async function listing sorted `[relativePath, sha256]` entries under a directory.
- `[runner.mjs:sourcePath]` — Exported path predicate filtering files included in source identity.
- `[runner.mjs:source]` — Exported async function computing git status, commit, tree, and file hashes.
- `[runner.mjs:execute]` — Exported async function spawning a command and writing combined stdout/stderr to a log file.
- `[runner.mjs:playwrightSummary]` — Exported function summarizing Playwright JSON report stats and cases.
- `[runner.mjs:outcome]` — Exported function classifying command/browser results as `passed`, `failed`, or `unsupported`.
- `[runner.mjs:validateReceipt]` — Exported async function validating child stage JSON receipts against `equals`, `commitFields`, `positiveFields`, and `steps` rules.
- `[runner.mjs:aggregate]` — Exported function computing aggregate exit code across required stages.
- `[runner.mjs:runStages]` — Exported async function executing scheduled stages under cooperative locks and writing `receipt.json`.
- `[resources.mjs:atomic]` — Exported async function atomically writing formatted JSON via temp file and rename.
- `[resources.mjs:acquireLock]` — Exported async function acquiring a directory lock with `owner.json` and returning a release function.
- `[resources.mjs:resourcePaths]` — Exported function resolving `EN_GATE_BROWSER_LOCK` and `EN_GATE_MACHINE_LOCK` paths.
- `[resources.mjs:acquireResources]` — Exported async function acquiring or verifying inherited browser and machine locks.
- `[playwright.config.ts:default]` — Playwright config wrapper configured by `EN_GATE_CONFIG` and `EN_GATE_STAGE_OUTPUT`.
- `[bundle.mjs:inputArg]` — CLI script taking `<completed-run> <new-bundle-directory>` to export a portable evidence bundle.
- `[capabilities.mjs:EN_GATE_STAGE_OUTPUT]` — Script recording `elementScopeCapabilities` across Chromium, Firefox, and WebKit to `capabilities.json`.
- `[frozen.py:EN_GATE_STAGE_OUTPUT]` — Python script verifying SHA-256 seals and checksums of `showcases/performance/baselines/scoped-registry-*` archives and writing `frozen.json`.
- `[reproduce.mjs:args]` — CLI script taking `<exact commit> [new output directory]` (and optional `EN_GATE_OFFLINE=1`) to verify deterministic metadata generation across two clean sparse checkouts.

## Invariants
- `[run.mjs:parseArgs]` — Rejects unknown options, missing values, repeated single-value options, and modes outside `smoke`/`integration`.
- `[run.mjs:main]` — Disallows `--stage` in `integration` mode; requires `--commit <40-hex HEAD SHA>` and clean worktree for exact-commit/integration runs; rejects unknown `--skip` IDs; injects `'unknown'` when changed list is empty to prevent empty smoke runs.
- `[catalog.mjs:selection]` — Throws on unknown stage/group IDs, non-explicit workflow `testMatch`, unowned changed `apps/docs/tests/*.spec.ts` files, or missing baseline workflow smoke files.
- `[playwright.config.ts:output]` — Requires `EN_GATE_STAGE_OUTPUT`; enforces `reuseExistingServer: false`, `retries: 0`, `workers <= 3`, and `trace: 'retain-on-failure'`.
- `[resources.mjs:acquireResources]` — Acquires browser lock file (`wx`) before machine lock directory; rejects partial inherited contexts, owner mismatches, or dead owner PIDs; never steals locks.
- `[runner.mjs:runStages]` — Returns `exitCode` 75 when resource lock or execution ownership is unavailable; fails preflight on `exactCommit` mismatch or dirty worktree; validates `EN_GATE_DOCUMENT_SCROLL_PORT` in `1..65535`; strips external server URL env vars; marks zero executed browser cases as `unsupported`; fails `sourceStability` if commit or source `sha256` changes during the run.
- `[bundle.mjs:receipt]` — Rejects unfinished runs, absolute or `..`-escaping artifact paths, and artifacts whose SHA-256 changed; omits `tmp` paths.
- `[frozen.py:seals]` — Requires at least 15 `scoped-registry-*/seal.json` archives, matching `checksumsSha256`, path containment within each archive directory, and matching per-file SHA-256.
- `[reproduce.mjs:args]` — Requires a valid 40-char hex git commit; requires zero remotes, clean git status after generation, zero drift across repeated `npm run metadata` invocations, and identical hashes across `clean-a` and `different-checkout-b`.

## Side Effects
- `[resources.mjs:acquireResources]` — Creates/removes browser lock file and machine lock directory with `owner.json`; invokes `git rev-parse` and `process.kill(pid, 0)`.
- `[runner.mjs:runStages]` — Creates run and per-stage directories, spawns child processes, starts/stops local docs HTTP server and browser port leases, and writes logs, `node-events.jsonl`, and atomic `receipt.json`.
- `[run.mjs:main]` — Executes git commands, creates `artifacts/cache/integration-gates/<mode>-*` directories when `--output` is omitted, runs stages, prints status/JSON to stdout, and sets `process.exitCode`.
- `[bundle.mjs:copyFile]` — Creates the new bundle directory, copies `receipt.json` to `receipt.original.json`, copies verified non-tmp artifacts, writes updated `receipt.json`, and logs path to stdout.
- `[capabilities.mjs:server]` — Starts a Vite server on `127.0.0.1:0`, launches Chromium/Firefox/WebKit via Playwright, writes `capabilities.json` to `EN_GATE_STAGE_OUTPUT`, and sets `process.exitCode = 1` on error.
- `[frozen.py:out]` — Creates `EN_GATE_STAGE_OUTPUT`, writes `frozen.json`, and prints verification counts to stdout.
- `[reproduce.mjs:commands]` — Acquires resource locks and execution ownership, creates two sparse git checkouts under `artifacts/cache/integration-reproduction/run-*` (or provided output dir), runs `npm ci`, package builds, and `npm run metadata` twice per checkout, removes temporary source directories on pass, writes `receipt.json`, sets `process.exitCode`, and logs status.

## Verification
- Run: `npm run test:tooling`
