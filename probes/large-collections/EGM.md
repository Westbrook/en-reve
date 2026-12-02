# probes/large-collections

## Overview
TypeScript consumer type-contract probe exercising the public APIs of `EnActivityFeed` and `EnCarousel` and their selective entrypoint type exports.

## Interface
- Type-level consumer verification of `EnActivityFeed` (`items`, `renderItem`, `mode`, `bufferItems`, `showUpdates`, `scrollToKey`, `pageSize`, `goToPage`, `en-load`/`ActivityLoadDetail`/`ActivityPage`, `requestOlder`, `cancelLoad`) and `EnCarousel` (`items`, `renderItem`, `navigation`, `readingMode`, `pageSize`, `goToKey`, `currentKey`) `[consumer.types.ts:EnActivityFeed]`

## Invariants
- None

## Side Effects
- Instantiates `new EnActivityFeed()` and `new EnCarousel()` at module top level, mutates properties, attaches an `en-load` listener, and invokes methods such as `requestOlder()` and `cancelLoad()` if executed at runtime `[consumer.types.ts:feed]`

## Verification
- Run: `npm run test:probes`
