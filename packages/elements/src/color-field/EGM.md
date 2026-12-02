# Color Field

## Overview
Implements `EnColorField`, a form-associated wrapper around `<input type="color">` for 6-digit sRGB hex values, paired with `ColorPickerController` to bind an external same-root trigger element via the `for` attribute.

## Interface
- `[index.ts:EnColorField]` Re-exports `EnColorField` from `./element.js`.
- `[element.ts:EnColorField]` Custom element extending `FormFieldElement` (`@tagname en-color-field`) with reflected `for` property, overridden `value` getter/setter, `showPicker()`, protected `reconcile()` and `renderControl()`, and `HTMLElementTagNameMap['en-color-field']` declaration.
- `[picker-controller.ts:PickerHost]` Type alias `HTMLElement & ReactiveControllerHost & { for: string }`.
- `[picker-controller.ts:PickerOptions]` Configuration interface `{ disabled: () => boolean; activate: () => void }`.
- `[picker-controller.ts:ColorPickerController]` Lit `ReactiveController` observing `host.for` via `observeIdReference` and invoking `options.activate()` on valid trigger clicks.

## Invariants
- `[element.ts:normalizeColor]` Trims and validates against `/^#[\da-f]{6}$/i`, lowercasing valid 6-digit hex strings and coercing all invalid values to `'#000000'`; `[element.ts:EnColorField.constructor]` initializes default value to `'#000000'`.
- `[element.ts:EnColorField.showPicker]` No-ops if host or control is disconnected, `isDisabled`, `control.disabled`, or `requestingPicker` is true; guards re-entrancy with `requestingPicker` reset in `finally`; falls back to `control.focus(); control.click()` if `control.showPicker` is absent or throws.
- `[picker-controller.ts:ColorPickerController.#bind]` Only binds elements in the XHTML namespace (`http://www.w3.org/1999/xhtml`) whose `localName` is `'button'`, `'en-button'`, or `'en-swatch'` while host is connected.
- `[picker-controller.ts:ColorPickerController.#click]` Re-verifies `!event.defaultPrevented`, host/trigger connectivity, `host.for === #id`, `root === #root`, and `root.getElementById(#id) === trigger`; always calls `event.preventDefault()` before disabled checks so bound native buttons do not submit even when disabled; skips activation if `trigger.disabled`, `trigger.loading`, `trigger.matches(':disabled, [aria-disabled="true"]')`, or `options.disabled()`.
- `[picker-controller.ts:ColorPickerController.#observe]` Immediately releases the observer if host disconnects or `root`/`for` changes during subscription setup.

## Side Effects
- `[element.ts:EnColorField.showPicker]` Calls `this.syncForm()`, invokes native `control.showPicker()`, or calls `control.focus()` and `control.click()`.
- `[element.ts:EnColorField.editing]` Registers `EditingController` and `ColorPickerController` on the host; `onCommit` invokes `requestValue(normalizeColor(value), reason)` which dispatches `en-change`.
- `[picker-controller.ts:ColorPickerController.#observe]` Subscribes to ID-reference mutations via `observeIdReference()` and tears down on `hostDisconnected()`.
- `[picker-controller.ts:ColorPickerController.#bind]` Adds and removes `'click'` event listeners on the resolved external trigger element.
- `[picker-controller.ts:ColorPickerController.#click]` Calls `event.preventDefault()` on bound trigger click events.

## Verification
- Run: `npm run test:fast`
