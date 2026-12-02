# Date Input

## Overview
Implements the `en-date-input` custom element (`EnDateInput`), a thin subclass of `EditableFieldElement` rendering a native `<input type="date">` with `min`, `max`, and `step` properties.

## Interface
- `[index.ts:EnDateInput]` Re-exported custom element class for `<en-date-input>`.
- `[element.ts:EnDateInput]` Class extending `EditableFieldElement` adding properties `min: string` (default `''`), `max: string` (default `''`), and `step: number` (default `1`), and implementing `renderControl()`.

## Invariants
- `[element.ts:EnDateInput.constructor]` Defaults `min` to `''`, `max` to `''`, and `step` to `1`.
- `[element.ts:EnDateInput.renderControl]` Binds initial `value=${this.defaultControlValue}` (leaving live value ownership to `EditableFieldElement`'s `EditingController`) and omits `min`, `max`, and `autocomplete` attributes when empty (`|| nothing`).

## Side Effects
- None

## Verification
- Run: `npm run test:fast`
