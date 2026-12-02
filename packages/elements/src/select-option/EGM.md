# Select Option

## Overview
Non-rendering declarative metadata descriptor element (`en-select-option`) for a parent-owned `en-select` option.

## Interface
- `[index.ts:EnSelectOption]` Re-exports `EnSelectOption`.
- `[element.ts:EnSelectOption]` Extends `SelectionItemElement`, tag `en-select-option`, rendering `nothing`.

## Invariants
- `[element.ts:EnSelectOption.render]` Always returns `nothing`; the descriptor owns no rendered shadow content.

## Side Effects
- `[element.ts:HTMLElementTagNameMap]` Augments global `HTMLElementTagNameMap` with `'en-select-option'`.

## Verification
- Run: `npm run test:fast`
