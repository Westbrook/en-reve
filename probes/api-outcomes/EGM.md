# probes/api-outcomes

## Overview
Type-level verification of synchronous `ChangeOutcome` return types, readonly editor state/event payloads, and Vite-backed Playwright harness on `127.0.0.1:4495`.

## Interface
- Type checks `EnTokenEditor`, `EnRichTextEditor`, `EnEditorToolbar`, `EnCarousel` (`requestGoToKey`/`goToKey`), `EnActivityFeed` (`requestGoToPage`/`goToPage`), `EnAccordionItem`/`EnNavigation`/`EnNavigationGroup` (`requestOpen`), `ChangeOutcome`, `snapshotEditorData`, and `EditorActionEvent` `[consumer.types.ts:ChangeOutcome]`
- Vite server on `127.0.0.1:4495` with `optimizeDeps.noDiscovery: true` and workspace source aliases for `@en-reve/{elements,primitives,styles}` `[server.mjs:createServer]`
- Playwright config running `*.spec.ts` across `chromium`, `firefox`, and `webkit` against `http://127.0.0.1:4495/probes/api-outcomes/fixture.html` `[playwright.config.ts:defineConfig]`

## Invariants
- `editor.composing`, `editor.draftValue`, and `EditorActionEvent.detail.data` object records are readonly and reject mutation via `@ts-expect-error` `[consumer.types.ts:editor.composing]`
- Vite server enforces `strictPort: true` on port 4495 `[server.mjs:strictPort]`
- Playwright enforces `forbidOnly: true`, `fullyParallel: true`, `workers: 3`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- Starts a Vite HTTP server on `127.0.0.1:4495` `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
