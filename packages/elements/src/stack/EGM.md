# Stack

## Overview
Logical-direction flex layout container (`en-stack`) that reflects layout properties into data attributes on a shadow-DOM wrapper.

## Interface
- `[index.ts:EnStack]` Re-exports `EnStack`.
- `[element.ts:EnStack]` Custom element (`en-stack` in `HTMLElementTagNameMap`) extending `EnElement` with reflected properties `direction` (`'vertical' | 'horizontal'`, default `'vertical'`), `gap` (`'small' | 'medium' | 'large'`, default `'medium'`), `align` (`'start' | 'center' | 'end' | 'stretch'`, default `'stretch'`), `justify` (`'start' | 'center' | 'end' | 'between'`, default `'start'`), `wrap` (Boolean, default `false`), default slot, and CSS part `base`.
- `[template.ts:StackView]` View interface (`direction`, `gap`, `align`, `justify`, `wrap`).
- `[template.ts:stackTemplate]` Lit template rendering `<div class="en-stack" part="base" data-direction data-gap data-align data-justify ?data-wrap><slot></slot></div>`.

## Invariants
- None

## Side Effects
- None

## Verification
- Run: `npm run test:fast`
