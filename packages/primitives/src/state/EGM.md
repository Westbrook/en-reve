# Primitives State

## Overview
Pure, renderer-independent state models and geometry/validation helpers built on `signal-polyfill` Signals and `EventTarget`, covering value, disclosure, draft/IME, selection, numeric interval, action overflow, query validation, windowed/paginated/all table state, Fenwick-tree virtualized collections, and immutable text/token documents with bounded undo/redo history.

## Interface
- `[collection.ts:CollectionMode]` / `[collection.ts:isCollectionKey]` / `[collection.ts:collectionGetKey]` Collection delivery mode union (`'all' | 'paginated' | 'virtual'`), nonblank key guard, and key-extractor resolver.
- `[value.ts:createValueModel]` `ValueSnapshot`, `ValueModel`, `ValueOptions`, and `createValueModel` factory backed by `Signal.State` and `Signal.Computed`.
- `[disclosure.ts:createDisclosureModel]` `DisclosureSnapshot`, `DisclosureModel`, and `createDisclosureModel` wrapping `createValueModel`.
- `[draft.ts:createDraftModel]` `DraftSnapshot`, `DraftModel`, and `createDraftModel` managing value, draft, composition, and deferred writes.
- `[interval.ts:normalizeInterval]` `Interval`, `IntervalLimits`, `intervalLimits`, `snapIntervalNumber`, `normalizeInterval`, and `moveInterval`.
- `[overflow.ts:visibleActionCount]` Computes largest prefix of item widths fitting available width with conditional disclosure reservation.
- `[query.ts:validateQuery]` `QueryOperator`, `QueryClause`, `Query`, `QueryField`, `queryOperators`, `copyQuery`, and `validateQuery`.
- `[selection.ts:createSelectionModel]` `SelectionKey`, `SelectionSnapshot`, `SelectionModel`, and `createSelectionModel`.
- `[table.ts:TableModel]` `TableMode`, `TableSort`, `TableColumnDefinition`, `TableModelOptions`, and `TableModel` managing columns, sorting, filtering, pagination, and inner `VirtualCollection`.
- `[token-document.ts:EditorDocument]` `Run`, `DocumentValue`, `Selection`, and `EditorDocument` (`EventTarget` subclass) managing immutable runs, grapheme-snapped selection, and bounded undo/redo history.
- `[virtual-collection.ts:VirtualCollection]` `VirtualCollectionOptions`, `VirtualEntry`, and `VirtualCollection` with Fenwick-tree prefix geometry, viewport/overscan windowing, measurements, and pinning.

## Invariants
- `[collection.ts:collectionGetKey]` / `[collection.ts:isCollectionKey]` Throws `TypeError` if neither `getKey` nor `key` is a function (`getKey` takes precedence); keys must be strings with `key.trim().length > 0` without trimming stored keys.
- `[value.ts:createValueModel]` Snapshots are `Object.freeze`'d; `revision` increments only when `!equals(previous.value, next)`.
- `[draft.ts:createDraftModel]` While `isComposing` is true, `setValue()` defers draft reconciliation (`deferredAuthorWrite: true`) and `acceptDraft()` returns `false`; `endComposition()` reconciles draft to value if deferred; `dirty` always equals `value !== draft`.
- `[interval.ts:intervalLimits]` / `[interval.ts:normalizeInterval]` / `[interval.ts:moveInterval]` Enforces finite step-grid bounds with `min <= low <= high <= max` and `high - low >= minGap`.
- `[query.ts:validateQuery]` Rejects duplicate/missing clause IDs, unknown fields, unsupported operators, blank values, non-finite values for `'number'` fields, and numeric-only operators on non-`'number'` fields.
- `[selection.ts:createSelectionModel]` Deduplicates keys via `Set`, freezes the array, and throws `RangeError` when `multiple` is `false` and more than one unique key is given.
- `[table.ts:TableModel]` Requires non-empty unique columns, positive integer `pageSize`, valid `TableMode`, unique string record keys, valid sort column/direction, finite `page`, and non-negative integer `headerRows`/`footerRows`; `setColumns()` rolls back on error; sorting is stable via original index tie-breaker.
- `[token-document.ts:documentValue]` / `[token-document.ts:EditorDocument]` Validates run kinds/token IDs, omits empty text runs, merges adjacent text runs, snaps finite selection offsets to `Intl.Segmenter` grapheme or whole-token boundaries, returns `'stale'` on revision mismatch, and caps past/future history stacks at 100 entries.
- `[virtual-collection.ts:VirtualCollection]` Validates positive finite `estimateSize`/measurements, non-negative `overscan`/`initialCount`/viewport metrics, valid indices, and unique string item keys; invalid `setItems()` leaves prior state unchanged; removed keys are pruned from measurements and pins.

## Side Effects
- `[value.ts:createValueModel]` / `[disclosure.ts:createDisclosureModel]` / `[draft.ts:createDraftModel]` / `[selection.ts:createSelectionModel]` Mutate internal `Signal.State` on transitions.
- `[table.ts:TableModel]` / `[virtual-collection.ts:VirtualCollection]` Mutate `revision` `Signal.State`, internal collections, Fenwick geometry tree, viewport offset, and cached entries.
- `[token-document.ts:EditorDocument]` Dispatches synchronous cancelable `change` events on `this` (`EventTarget`) via `dispatchChange()`, mutating internal state, revision counters, and undo/redo stacks.

## Verification
- Run: `npm test -w @en-reve/primitives`
