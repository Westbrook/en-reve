# probes/api-localization

## Overview
Type-level localization message contract checks (`EditorMessages`, `ColorMessages`, `ColorPickerMessages`) and Vite-backed Playwright harness on `127.0.0.1:4498`.

## Interface
- Type checks `messages`, `validationText`, `clearLabel`, and `description` properties across `EnTokenEditor`, `EnRichTextEditor`, `EnEditorToolbar`, `EnDatePicker`, `EnColorPicker`, `EnColorPlane`, `EnColorWheel`, and `EnValidationSummary` `[consumer.types.ts:EditorMessages]`
- Vite server on `127.0.0.1:4498` with `optimizeDeps.noDiscovery: true` and workspace source aliases for `@en-reve/{elements,primitives,styles}` `[server.mjs:createServer]`
- Playwright config running `*.spec.ts` across `chromium`, `firefox`, and `webkit` against `http://127.0.0.1:4498/probes/api-localization/fixture.html` `[playwright.config.ts:defineConfig]`

## Invariants
- Rejects misspelled editor command keys (`commands.bald`), non-string color channel messages (`channels.hue = 360`), and inverted label naming (`date.labelClear`) via `@ts-expect-error` `[consumer.types.ts:toolbar.messages]`
- Vite server enforces `strictPort: true` on port 4498 `[server.mjs:strictPort]`
- Playwright enforces `forbidOnly: true`, `fullyParallel: true`, `workers: 3`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- Starts a Vite HTTP server on `127.0.0.1:4498` `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
