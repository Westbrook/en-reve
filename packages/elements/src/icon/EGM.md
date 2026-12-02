# Icon

## Overview
Implements the `EnIcon` (`en-icon`) custom element rendering a fixed built-in set of 27 inline SVG icons with decorative-by-default accessibility semantics.

## Interface
- `[element.ts:EnIcon]` Class extending `EnElement` for tag `'en-icon'` (`HTMLElementTagNameMap['en-icon']`) with reactive properties: `name` (`IconName`, default `'info'`) and `label` (`string`, default `''`).
- `[index.ts:EnIcon]` Re-exports `EnIcon`.
- `[template.ts:icons]` Built-in map of 27 SVG templates: `bold`, `italic`, `underline`, `align-start`, `align-center`, `align-end`, `heading`, `paragraph`, `bullet-list`, `ordered-list`, `link`, `unlink`, `undo`, `redo`, `file`, `calendar`, `check`, `plus`, `close`, `chevron-left`, `chevron-right`, `chevron-down`, `arrow-right`, `search`, `info`, `warning`, `sparkles`.
- `[template.ts:IconName]` Key union type `keyof typeof icons`.
- `[template.ts:iconTemplate]` Pure Lit template function rendering `<svg part="base" viewBox="0 0 24 24">` for `(name, label)`.

## Invariants
- `[template.ts:iconTemplate]` Renders `aria-hidden="true"` without `role` or `aria-label` when `label` is empty (decorative), and `role="img"` with `aria-label` when `label` is non-empty; sets `data-logical` only when `name` is `'align-start'` or `'align-end'`; renders nothing inside `<svg>` for unknown names.

## Side Effects
- None

## Verification
- Run: `npm run test:fast`
