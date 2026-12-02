# Swatch

## Overview
Color-sample button (`en-swatch`) that renders a validated `--en-*` token or CSS color fill and dispatches a cancelable `en-action` event on activation.

## Interface
- `[index.ts:EnSwatch]` Re-exports `EnSwatch`.
- `[element.ts:EnSwatch]` Custom element (`en-swatch` in `HTMLElementTagNameMap`) extending `EnElement` with properties `token` (default `''`), `color` (default `''`), `label` (default `''`), `disabled` (Boolean, reflected, default `false`), `focus(options?)` method, slot `label`, CSS parts `control`, `sample`, `color`, `label`, and cancelable `en-action` event (`{ action: 'activate', data: undefined }`).
- `[model.ts:swatchColor]` Pure helper `(token: unknown, color: unknown) => string` returning an SSR-safe background color value or `''`.
- `[template.ts:SwatchView]` View interface (`color`, `label`, `disabled`, `onActivate`).
- `[template.ts:swatchTemplate]` Lit template rendering `<button class="en-control en-swatch__sample" part="control sample" type="button">` with `.en-swatch__color` (`part="color"`) and `.en-sr-only` (`part="label"`) wrapping `<slot name="label">`.

## Invariants
- `[model.ts:tokenName]` Non-empty `token` takes precedence over `color` in `[model.ts:swatchColor]` and is accepted only if it matches `/^--en-[A-Za-z0-9_-]+$/u` (otherwise yields `''`).
- `[model.ts:swatchColor]` Non-string `color` or any `color` matching `/[;{}\!]/u` is rejected as `''`; accepted colors are trimmed.
- `[element.ts:EnSwatch.onActivate]` Does not dispatch `en-action` when `disabled` is `true` or `event.defaultPrevented` is already `true`.

## Side Effects
- `[element.ts:EnSwatch.focus]` Calls `focus(options)` on the shadow-DOM `<button>`.
- `[element.ts:EnSwatch.onActivate]` Dispatches cancelable `en-action` via `dispatchAction`; calls `event.preventDefault()` on the click `MouseEvent` if `disabled` or if `en-action` is canceled.

## Verification
- Run: `npm run test:fast`
