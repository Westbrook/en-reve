# Primitives Package

## Overview
Root package for `@en-reve/primitives`, housing its Playwright browser test configuration (`playwright.config.ts`) and its renderer-independent state, interaction, and template modules under `./src/`.

## Interface
- `[playwright.config.ts:defineConfig]` Default-exported Playwright config merged with `pipelineOutput(import.meta.url)` (`[playwright.config.ts:pipelineOutput]`).
- `[playwright.config.ts:testDir]` / `[playwright.config.ts:projects]` / `[playwright.config.ts:use]` Configures `testDir: './tests/browser'`, `testMatch: '*.spec.ts'`, `outputDir: './test-results/browser'`, `reporter: 'list'`, projects `chromium`/`firefox`/`webkit`, `baseURL: 'http://127.0.0.1:4182'`, and `trace: 'retain-on-failure'`.
- Subdirectories:
  - `src`: [./src/EGM.md](./src/EGM.md) - Primitives source tree (`interactions`, `state`, `templates`).

## Invariants
- `[playwright.config.ts:forbidOnly]` / `[playwright.config.ts:fullyParallel]` / `[playwright.config.ts:reuseExistingServer]` Enforces `forbidOnly: true`, `fullyParallel: true`, and `webServer.reuseExistingServer: false` for isolated parallel browser test runs.

## Side Effects
- `[playwright.config.ts:webServer]` Launches `node tests/browser/server.mjs` in `packages/primitives` serving `http://127.0.0.1:4182`.
- `[playwright.config.ts:outputDir]` Writes test outputs and failure traces to `./test-results/browser` (or `pipelineOutput` override).

## Verification
- Run: `npm test -w @en-reve/primitives`
