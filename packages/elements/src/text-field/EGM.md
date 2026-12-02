# Text Field

## Overview
Single-line native `<input>` form field (`en-text-field`) extending `EditableFieldElement` with optional adorned prefix/suffix/help-action framing and HTML input constraint attributes.

## Interface
- `[index.ts:EnTextField]` Re-exports `EnTextField`.
- `[element.ts:EnTextField]` Custom element (`en-text-field` in `HTMLElementTagNameMap`) extending `EditableFieldElement` adding properties `adorned` (Boolean, reflected, default `false`), `type` (`'text' | 'email' | 'password' | 'url' | 'tel'`, default `'text'`), `minLength` (Number, attribute `minlength`), `maxLength` (Number, attribute `maxlength`), `pattern` (String, default `''`), adorned slots `prefix`, `suffix`, `help-action`, and CSS parts `control`, `control-invalid`, `focus-frame`, `focus-frame-invalid` (in addition to inherited `EditableFieldElement` API).

## Invariants
- `[element.ts:EnTextField.renderControl]` Restricts native `<input type>` to `['text', 'email', 'password', 'url', 'tel']`, falling back to `'text'` otherwise; omits empty/undefined optional attributes (`placeholder`, `autocomplete`, `inputmode`, `minlength`, `maxlength`, `pattern`) via `nothing`; binds initial `value` attribute to `defaultControlValue` rather than live `.value`.
- `[element.ts:EnTextField.renderControlFrame]` Renders the `.en-adorned` frame with `prefix`, `suffix`, and `help-action` slots only when `this.adorned` is `true`; otherwise delegates to `super.renderControlFrame()`.

## Side Effects
- None

## Verification
- Run: `npm run test:fast`
