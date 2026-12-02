# probes/rich-ranges

## Overview
Type-contract and Playwright browser probe for rich document ranges, decorations, replacements, and editor extensions served via Vite.

## Interface
- Compile-time consumer type contract exercising `decodeRichDocument`, `richDocumentFromRuns`, `richDocumentText`, `EnRichTextEditor` range methods, `TokenOptions`, and `EditorExtension` `[consumer.types.ts:EnRichTextEditor]`
- Default Playwright config on `EN_CAPABILITY_PORT` (default `4498`) targeting `chromium`, `firefox`, and `webkit` `[playwright.config.ts:defineConfig]`
- Vite dev server configured by `EN_CAPABILITY_PORT` (default `4498`), `EN_CAPABILITY_CACHE`, and `EN_CAPABILITY_BUILT` `[server.mjs:createServer]`

## Invariants
- Type-level assertions enforce `RichRange.coordinate` rejects `'pixels'` and decoded `document.doc.type` is readonly via `@ts-expect-error` `[consumer.types.ts:RichRange]`
- Vite server disables dependency discovery (`optimizeDeps: {noDiscovery: true, include: []}`), binds `127.0.0.1` with `strictPort: true`, and restricts `fs.allow` to `process.cwd()` `[server.mjs:createServer]`
- Playwright runs with `forbidOnly: true`, `workers: 1`, `timeout: 20000`, and `reuseExistingServer: false` `[playwright.config.ts:defineConfig]`

## Side Effects
- Starts a Vite HTTP server on `127.0.0.1` aliasing `@en-reve/{elements,primitives,styles}/*.js` to `dist/*.js` or `src/*.ts` `[server.mjs:createServer]`

## Verification
- Run: `npm run test:probes`
