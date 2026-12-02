# Spinner

## Overview
Inline indeterminate activity indicator element (`en-spinner`) with an optional accessible status label.

## Interface
- `[index.ts:EnSpinner]` Re-exports `EnSpinner`.
- `[element.ts:EnSpinner]` Extends `EnElement`, tag `en-spinner`, with `label: string` property (default `''`).
- `[template.ts:spinnerTemplate]` Renders a wrapper `<span>` with conditional `role="status"` / `aria-label` and inner `<span class="en-spinner" part="base" aria-hidden="true"></span>`.

## Invariants
- `[template.ts:spinnerTemplate]` `role="status"` and `aria-label` are set only when `label` is truthy; the inner `.en-spinner` span is always `aria-hidden="true"`.

## Side Effects
- `[element.ts:HTMLElementTagNameMap]` Augments global `HTMLElementTagNameMap` with `'en-spinner'`.

## Verification
- Run: `npm run test:fast`
