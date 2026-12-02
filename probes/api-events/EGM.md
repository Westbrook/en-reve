# probes/api-events

## Overview
Type-level event listener contract verification and Vite-backed Playwright harness for `events.spec.ts` on `127.0.0.1:4491`.

## Interface
- Type checks typed `addEventListener`/`removeEventListener` overloads and event types (`PageChangeEvent`, `ActivityLoadRequestEvent`, `ActivityLoadDetail`, `ActivityLoadStateChangeEvent`, `TreeChangeEvent`, `TreeLoadStateChangeEvent`, `DataTableSortEvent`, `OverlayChangeEvent`, `DisclosureChangeEvent`, `TokenEditorChangeEvent`, `RichTextEditorChangeEvent`, `EditorInputEvent`) `[consumer.types.ts:Consumer]`
- Vite dev server bound to `127.0.0.1:4491` `[server.mjs:createServer]`
- Playwright config running `events.spec.ts` across `chromium`, `firefox`, and `webkit` with `reducedMotion: 'reduce'` at `http://127.0.0.1:4491` `[playwright.config.ts:defineConfig]`

## Invariants
- `PageChangeEvent.detail.proposed` is numeric and rejects string assignment via `@ts-expect-error` `[consumer.types.ts:onPage]`
- `ActivityLoadRequestEvent.respondWith` requires an `ActivityPage` and rejects `Promise<string>` via `@ts-expect-error` `[consumer.types.ts:onLoad]`
- Mismatched listener bindings (`en-page-change` with `onLoad`, tree `en-change` with `onPage`) are rejected via `@ts-expect-error` `[consumer.types.ts:consumer.onLoad]`
- Vite server enforces `strictPort: true` on port 4491 `[server.mjs:strictPort]`
- Playwright enforces `forbidOnly: true`, `fullyParallel: true`, `workers: 3`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- Starts a Vite HTTP server on `127.0.0.1:4491` `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
