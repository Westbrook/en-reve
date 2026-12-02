# Number Field

## Overview
Implements the `en-number-field` custom element (`EnNumberField`), extending `EditableFieldElement` with a native `<input type="number">` and keyboard-operable decrement/increment stepper buttons.

## Interface
- `[element.ts:EnNumberField]` Custom element class (`HTMLElementTagNameMap['en-number-field']`) extending `EditableFieldElement` with properties `min`, `max`, `step` (default `1`), `decrementLabel` (`decrement-label`, default `'Decrease value'`), and `incrementLabel` (`increment-label`, default `'Increase value'`).
- `[element.ts:EnNumberField.renderControl]` Exposes slots `decrement-label` and `increment-label` (plus inherited field slots), CSS parts `stepper`, `focus-frame`, `stepper-invalid`, `decrement`, `increment`, `control`, `control-invalid`, and `data-invalid` on the stepper container.
- `[index.ts:EnNumberField]` Re-exports `EnNumberField`.

## Invariants
- `[element.ts:EnNumberField.stepValue]` Aborts stepping if `!control || isDisabled || readOnly || model.isComposing.get()`.
- `[element.ts:EnNumberField.stepValue]` Evaluates native `stepDown()`/`stepUp()` on a shallow clone (`control.cloneNode()`) before calling `requestValue(candidate.value, direction < 0 ? 'decrement' : 'increment')` so the live input draft is not mutated prior to cancelable acceptance.
- `[element.ts:EnNumberField.renderControl]` Disables decrement when `isDisabled || readOnly || (numeric !== undefined && min !== undefined && numeric <= min)` and disables increment when `isDisabled || readOnly || (numeric !== undefined && max !== undefined && numeric >= max)`.
- `[element.ts:EnNumberField.renderControlFrame]` Returns `renderControl()` directly so the compound stepper acts as the single focus/paint frame.

## Side Effects
- `[element.ts:EnNumberField.stepValue]` Clones the native input element (`control.cloneNode()`) and invokes inherited `requestValue(...)`, which dispatches a cancelable `'en-change'` event.

## Verification
- Run: `npm run test:fast`
