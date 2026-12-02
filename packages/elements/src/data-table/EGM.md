# Data Table

## Overview
Implements the `en-data-table` records-and-columns facade (`EnDataTable`) over `en-table`, `en-pagination`, `en-checkbox`, `TableModel`, and `TableController`, supporting pagination, virtualization, local filtering, sorting, and multi-row selection via cancelable change transactions.

## Interface
- `[index.ts:EnDataTable]` Re-exported custom element class for `<en-data-table>`.
- `[index.ts:TableColumn]` Re-exported column definition type.
- `[index.ts:TableSort]` Re-exported sort descriptor type.
- `[index.ts:TableMode]` Re-exported table mode type.
- `[element.ts:DataTablePageChangeEvent]` Alias for `PageChangeEvent` (`en-page-change`).
- `[element.ts:DataTableSortEvent]` `ChangeEvent<TableSort | undefined, 'sort'>` (`en-sort`).
- `[element.ts:DataTableSelectionChangeEvent]` `ChangeEvent<readonly string[], 'checkbox'>` (`en-selection-change`).
- `[element.ts:DataTableEventMap]` Event map for `en-page-change`, `en-sort`, and `en-selection-change`.
- `[element.ts:EnDataTable]` Generic class `EnDataTable<T = {id: string}>` extending `EnElement<DataTableEventMap>` with properties `items`, `columns`, `getKey`, `rowLabel`, `filter`, `selectedKeys`, `sort`, `page`, `pageSize` (`page-size`), `mode`, `selection`, `label`, `caption`, `emptyLabel` (`empty-label`), `selectionLabel` (`selection-label`), `selectionColumnLabel` (`selection-column-label`), `stickySelection` (`sticky-selection`), `pageLabel` (`page-label`), `sortLabel`, `sticky`, `disabled`; getter `scrollElement`; methods `scrollToKey(key, options?)`, `invalidateMeasurements()`, `pin(key)`, `unpin(key)`.

## Invariants
- `[element.ts:EnDataTable.model]` `getKey(item)` must return a valid nonblank collection key (`isCollectionKey(key)`) or a `TypeError` is thrown.
- `[element.ts:EnDataTable.selectedKeys]` Setter throws `TypeError` if input is not an array or contains any key failing `isCollectionKey`, and stores a deduplicated `Object.freeze`d array.
- `[element.ts:EnDataTable.sort]` Setter throws `TypeError` unless `value` is undefined or has `direction` in `['ascending', 'descending']` and string `column`, and freezes the stored object.
- `[element.ts:EnDataTable.page]` Setter throws `TypeError` if `value` is not finite, and clamps to `Math.max(1, Math.floor(value))`.
- `[element.ts:EnDataTable.willUpdate]` Public `page` is 1-based while `TableModel.page` is 0-based (`this.model.setPage(this.presented.page - 1)` and `page: this.model.page + 1`).
- `[element.ts:EnDataTable.write]` Author property writes increment `authorRevision` and synchronously update both `state` and `presented`.
- `[element.ts:EnDataTable.propose]` No-op when `disabled`; stages/rolls back `state` via `dispatchChange` keyed by `authorRevision` and `canCommit: () => !this.disabled`.
- `[element.ts:EnDataTable.choose]` Generated row checkbox `en-change` events are stopped and prevented locally before proposing the full keyed `selectedKeys` array.
- `[element.ts:EnDataTable.render]` Generated `en-pagination` `en-change` events are stopped and prevented locally before proposing `en-page-change`.

## Side Effects
- `[element.ts:EnDataTable.controller]` Focuses the table viewport with `{ preventScroll: true }` via `onFocusedItemRemoved` when a focused item is removed.
- `[element.ts:EnDataTable.propose]` Dispatches cancelable `en-selection-change`, `en-sort`, and `en-page-change` custom events via `dispatchChange`.
- `[element.ts:EnDataTable.choose]` Calls `event.stopPropagation()` and `event.preventDefault()` on nested `en-checkbox` `en-change` events.
- `[element.ts:EnDataTable.render]` Calls `event.stopPropagation()` and `event.preventDefault()` on nested `en-pagination` `en-change` events.
- `[element.ts:EnDataTable.scrollToKey]` Delegates scrolling to `TableController.scrollToKey` and updates `this.page` in paginated mode when found.
- `[element.ts:EnDataTable.invalidateMeasurements]` Delegates measurement invalidation to `TableController.invalidateMeasurements`.
- `[element.ts:EnDataTable.pin]` Delegates counted row pinning to `TableController.pin` (and `unpin` to `TableController.unpin`).

## Verification
- Run: `npm run test:fast`
