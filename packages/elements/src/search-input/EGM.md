# Search Input

## Overview
Implements `EnSearchInput` (`<en-search-input>`), a concrete `EditableFieldElement` subclass rendering a native search input control, re-exported from `index.ts`.

## Interface
- `[element.ts:EnSearchInput]` Custom element class extending `EditableFieldElement` and augmenting `HTMLElementTagNameMap['en-search-input']`.
- `[index.ts:EnSearchInput]` Re-exports `EnSearchInput`.

## Invariants
- `[element.ts:EnSearchInput.renderControl]` Renders a native `<input id="control" type="search">` with `part` set to `'control control-invalid'` when `visibleError` is truthy or `'control'` otherwise, forwarding `name`, `defaultControlValue`, `placeholder`, `autocomplete`, `inputMode`, `isDisabled`, `readOnly`, `required`, `describedBy`, and `controlAriaInvalid`.

## Side Effects
- None

## Verification
- Run: `npm run test:fast`
