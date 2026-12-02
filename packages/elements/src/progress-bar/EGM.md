# Progress Bar

## Overview
Implements the `en-progress-bar` custom element (`EnProgressBar`), rendering a native `<progress>` element with normalized bounds in either linear `bar` or decorative SVG `circle` presentation.

## Interface
- `[element.ts:EnProgressBar]` Custom element class (`HTMLElementTagNameMap['en-progress-bar']`) extending `EnElement` with properties `value: number | undefined`, `shape: 'bar' | 'circle'` (reflected, default `'bar'`), `max: number` (default `100`), and `label: string` (default `''`), exposing CSS parts `track` and `circle`.
- `[template.ts:ProgressBarView]` View interface `{ value: number | undefined; max: number; label: string }`.
- `[template.ts:progressBarTemplate]` Lit template rendering `<progress class="en-progress" part="track">`.
- `[index.ts:EnProgressBar]` Re-exports `EnProgressBar`.

## Invariants
- `[element.ts:EnProgressBar.render]` Normalizes non-finite or non-positive `max` values to `100`.
- `[element.ts:EnProgressBar.render]` Treats `undefined` or non-finite `value` as indeterminate (`undefined`), and clamps finite `value` to `[0, max]`.
- `[template.ts:progressBarTemplate]` Omits the `value` attribute when `view.value` is `undefined` and omits `aria-label` when `view.label` is empty.

## Side Effects
- None

## Verification
- Run: `npm run test:fast`
