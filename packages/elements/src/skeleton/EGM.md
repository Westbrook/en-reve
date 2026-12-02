# Skeleton

## Overview
Decorative loading placeholder element (`en-skeleton`) with configurable `shape`.

## Interface
- `[index.ts:EnSkeleton]` Re-exports `EnSkeleton`.
- `[element.ts:EnSkeleton]` Extends `EnElement`, tag `en-skeleton`, with reflected `shape: 'text' | 'circle' | 'rectangle'` property (default `'text'`).
- `[template.ts:skeletonTemplate]` Renders `<span class="en-skeleton" part="base" data-shape=${shape} aria-hidden="true"></span>`.

## Invariants
- `[element.ts:EnSkeleton.constructor]` / `[template.ts:skeletonTemplate]` Default `shape` is `'text'` and the rendered placeholder span is always `aria-hidden="true"`.

## Side Effects
- `[element.ts:HTMLElementTagNameMap]` Augments global `HTMLElementTagNameMap` with `'en-skeleton'`.

## Verification
- Run: `npm run test:fast`
