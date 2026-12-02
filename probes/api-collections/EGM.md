# probes/api-collections

## Overview
Type-only consumer contract verification for collection component properties, modes, and events across `EnTree`, `EnTreeItem`, `EnCarousel`, `EnActivityFeed`, and `EnDataTable`.

## Interface
- Type checks `EnTree` (`items`, `multiple`, `selectedKeys`, `expandedKeys`, `selectedKey`, `value`, `en-change`/`TreeChangeEvent`, `virtualize`), `EnTreeItem` (`key`), `EnCarousel` (`items`, `readingMode`), `EnActivityFeed` (`mode`), and `EnDataTable` (`mode`, `getKey`) `[consumer.types.ts:TreeChangeEvent]`

## Invariants
- `EnTree.virtualize` remains a Boolean capability and rejects `'paginated'` via `@ts-expect-error` `[consumer.types.ts:tree.virtualize]`
- `EnCarousel.readingMode` is distinct from collection delivery modes and rejects `'paginated'` via `@ts-expect-error` `[consumer.types.ts:carousel.readingMode]`

## Side Effects
- None

## Verification
- Run: `npm run test:probes`
