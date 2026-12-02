# probes/document-scroll

## Overview
Playwright configuration for document-scroll browser tests across desktop and mobile viewports using the `probes/rich-ranges/server.mjs` web server.

## Interface
- Playwright config matching `*.spec.ts` at `http://127.0.0.1:${EN_CAPABILITY_PORT ?? 4498}` across `chromium`, `firefox`, and `webkit` at `1280x800` and `390x844` viewports `[playwright.config.ts:defineConfig]`

## Invariants
- Enforces `workers: 1`, `timeout: 30000`, and `reuseExistingServer: false` against `/apps/docs/document-scroll.html` `[playwright.config.ts:reuseExistingServer]`

## Side Effects
- Launches `webServer` command `'node probes/rich-ranges/server.mjs'` and directs output to `../../artifacts/document-scroll` (overridable via `pipelineOutput`) `[playwright.config.ts:webServer]`

## Verification
- Run: `npm run test:probes`
