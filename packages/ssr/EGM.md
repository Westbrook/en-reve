# SSR Package

## Overview
Root package for `@en-reve/ssr`, housing its Playwright browser test configuration (`playwright.config.ts`) and its server rendering, buffered DSD projection, worker-isolated scoped SSR, and client hydration runtime under `./src/`.

## Interface
- `[playwright.config.ts:defineConfig]` Default-exported Playwright config merged with `pipelineOutput(import.meta.url)` (`[playwright.config.ts:pipelineOutput]`).
- `[playwright.config.ts:EN_SSR_TEST_PORT]` / `[playwright.config.ts:reporter]` / `[playwright.config.ts:projects]` / `[playwright.config.ts:use]` Reads `EN_SSR_TEST_PORT` (default `4192`) and `EN_SSR_TEST_OUTPUT_DIR` (default `./results/`), configuring `testDir: './tests/browser'`, `list` + `json` reporters, `chromium`/`firefox`/`webkit` projects, `baseURL: http://127.0.0.1:${port}`, and `trace: 'retain-on-failure'`.
- Subdirectories:
  - `src`: [./src/EGM.md](./src/EGM.md) - SSR renderers, per-response DSD adapters, scoped worker renderer, and client hydration island runtime.

## Invariants
- `[playwright.config.ts:forbidOnly]` / `[playwright.config.ts:fullyParallel]` / `[playwright.config.ts:reuseExistingServer]` Enforces `forbidOnly: true`, `fullyParallel: true`, and `webServer.reuseExistingServer: false`.
- `[playwright.config.ts:webServer]` Resolves `webServer.cwd` to the repository root (`new URL('../..', import.meta.url).pathname`) to run `node packages/ssr/tests/server.mjs`.

## Side Effects
- `[playwright.config.ts:webServer]` Launches `node packages/ssr/tests/server.mjs` from the repository root serving `http://127.0.0.1:${port}`.
- `[playwright.config.ts:outputDir]` Writes test artifacts/traces and `playwright.json` to `outputRoot` (or `pipelineOutput` overrides).

## Verification
- Run: `npm test -w @en-reve/ssr`
