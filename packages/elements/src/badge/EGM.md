# Badge

## Overview
Implements `EnBadge` (`en-badge`), a compact noninteractive inline status label with semantic variant styling and prefix/label/default slots.

## Interface
- `[index.ts:EnBadge]` Re-exports `EnBadge`.
- `[element.ts:EnBadge]` Custom element class (`en-badge`, extends `EnElement`) with reflected property `variant` (`'neutral' | 'accent' | 'success' | 'warning' | 'danger'`, default `'neutral'`).
- `[element.ts:HTMLElementTagNameMap]` Declares global tag mapping `'en-badge': EnBadge`.
- `[template.ts:badgeTemplate]` Renders `<span class="en-badge" part="base" data-variant=...>` with prefix, label, and fallback default slots.

## Invariants
- None

## Side Effects
- None

## Verification
- Run: `npm run test:fast`
