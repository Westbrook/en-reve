# Segmented Item

## Overview
Noninteractive rich label and metadata descriptor element (`en-segmented-item`) for a parent-owned `en-segmented-control` choice.

## Interface
- `[index.ts:EnSegmentedItem]` Re-exports `EnSegmentedItem`.
- `[element.ts:EnSegmentedItem]` Extends `SelectionItemElement`, tag `en-segmented-item`, rendering `<slot>${this.label || nothing}</slot>`.

## Invariants
- `[element.ts:EnSegmentedItem.styles]` Host uses `display: contents` and enforces `display: none !important` when `[hidden]` is present.
- `[element.ts:EnSegmentedItem.render]` Unused default slot falls back to `this.label || nothing`.

## Side Effects
- `[element.ts:HTMLElementTagNameMap]` Augments global `HTMLElementTagNameMap` with `'en-segmented-item'`.

## Verification
- Run: `npm run test:fast`
