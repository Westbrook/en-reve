# Textarea

## Overview
Multiline native `<textarea>` form field (`en-textarea`) extending `EditableFieldElement` with `rows`, `minLength`, and `maxLength` support.

## Interface
- `[index.ts:EnTextarea]` Re-exports `EnTextarea`.
- `[element.ts:EnTextarea]` Custom element (`en-textarea` in `HTMLElementTagNameMap`) extending `EditableFieldElement` adding properties `rows` (Number, default `3`), `minLength` (Number, attribute `minlength`), `maxLength` (Number, attribute `maxlength`), and CSS parts `control` and `control-invalid` (in addition to inherited `EditableFieldElement` API).

## Invariants
- `[element.ts:EnTextarea.renderControl]` Omits empty/undefined optional attributes (`placeholder`, `autocomplete`, `inputmode`, `minlength`, `maxlength`) via `nothing` and avoids binding live `.value` on `<textarea>`.

## Side Effects
- None

## Verification
- Run: `npm run test:fast`
