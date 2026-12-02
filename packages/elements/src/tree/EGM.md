# Tree

## Overview
Implements the `en-tree` custom element (`EnTree`) supporting both authored slotted `en-tree-item` hierarchies and immutable data-driven hierarchies with optional virtualization, lazy branch loading, and pointer/keyboard/programmatic reordering.

## Interface
- `[index.ts:EnTree]` Re-exports `EnTree` and all public types from `element.ts` (`TreeSnapshot`, `TreeSelectionSnapshot`, `TreeDataItem`, `NormalizedTreeDataItem`, `TreeLoadChildren`, `TreeLoadContext`, `TreeBranchState`, `TreeMove`, `TreeMovePosition`, `TreeChangeEvent`, `TreeLoadStateChangeEvent`, `TreeReorderEvent`, `TreeEventMap`).
- `[element.ts:EnTree]` Custom element `en-tree` extending `EnElement<TreeEventMap>` with reactive properties `selectedKey` (`selected-key`), `selectedKeys`, `expandedKeys`, `multiple` (reflected), `label`, `items`, `virtualize` (reflected), `reorderable` (reflected), `loadChildren`, and deprecated aliases `value` (reflected), `values`, `expanded`.
- `[element.ts:EnTree.getBranchState]` Returns immutable `TreeBranchState` for a branch key via `TreeLazyController.state`.
- `[element.ts:EnTree.loadBranch]` Loads, retries, or refreshes an expanded visible data branch via `TreeLazyController.load`, returning `Promise<boolean>`.
- `[element.ts:EnTree.moveItems]` Proposes a structural move `(keys, target, position)` via `TreeMoveController.move`, returning `boolean`.
- `[element.ts:EnTree.openMove]` Opens accessible destination/position move controls for supplied keys (defaulting to `this.values`).
- `[element.ts:EnTree.scrollToKey]` Reveals an expanded-visible data key via `TreeDataController.scrollToKey`, returning `boolean`.
- `[element.ts:EnTree.focus]` Focuses the current visible entry (data or slotted mode) or falls back to `[role="tree"]`.
- `[element.ts:TreeEventMap]` Declares `'en-change'` (`TreeChangeEvent`), `'en-load-state-change'` (`TreeLoadStateChangeEvent`), deprecated `'en-load'` (`TreeLoadStateChangeEvent`), and `'en-reorder'` (`TreeReorderEvent`).
- `[data-controller.ts:TreeDataController]` Reactive controller owning data-mode row derivation, `VirtualCollection` / `VirtualCollectionController`, roving focus (`current`, `focusCurrent`, `focusKey`), `scrollToKey`, click/keyboard navigation, and typeahead.
- `[data-template.ts:treeDataTemplate]` Lit template rendering data-mode viewport, native `role="treeitem"`/`role="group"` hierarchy with `data-en-virtual-gap` spacers, branch status/loading indicators, drag handles, and `role="alert"` error banner.
- `[interaction-controller.ts:TreeInteractionController]` Reactive controller and `TreeItemOwner` managing authored slotted `en-tree-item` discovery, validation, presentation sync, focus recovery, and keyboard/pointer interaction (`invalidate`, `refresh`, `focusCurrent`).
- `[lazy-controller.ts:TreeLazyController]` Reactive controller owning per-branch async loading lifecycle (`message`, `state`, `load`, `cancel`, `reset`).
- `[move-controller.ts:TreeMoveController]` Reactive controller handling programmatic, pointer drag-and-drop, and keyboard (`Alt+M`) reordering (`open`, `move`, `render`).
- `[template.ts:treeTemplate]` Lit template rendering slotted-mode `role="tree"` container with default `<slot>` and `role="alert"` error banner.

## Invariants
- `[element.ts:EnTree.loadChildren]` Throws `TypeError` if assigned a defined non-function value.
- `[element.ts:EnTree.attributeChangedCallback]` Ignores `value` attribute updates when the canonical `selected-key` attribute is present.
- `[element.ts:EnTree.authorWrite]` Explicit author property writes (`value`, `values`, `expanded`, `multiple`) advance `revision` and update `model`/`presented` silently without firing `en-change`.
- `[element.ts:EnTree.items]` Normalizes assigned arrays via `normalizeTreeData` and resets lazy state without advancing `revision`, so pending `en-change` proposals invalidate via `canCommit`.
- `[element.ts:EnTree.values]` Single-selection mode (`multiple === false`) retains only the first selected key on `values` writes or when `multiple` is toggled off (`[element.ts:EnTree.multiple]`).
- `[element.ts:EnTree.connectedCallback]` SSR snapshot/data recovery runs once (guarded by `recovered`) and preserves pre-upgrade author writes (`valueWritten`, `expandedWritten`, `multipleWritten`, `itemsWritten`).
- `[element.ts:EnTree.propose]` Transactional selection/expansion proposals use synchronous cancelable `dispatchChange` with `stage`, `rollback`, `canCommit`, `commit`, and `getRevision`.
- `[data-controller.ts:TreeDataController.refresh]` Mixing `items` with authored non-`<template>` child elements sets `error` and disables data-mode interaction (`[data-controller.ts:TreeDataController.allowed]`) and virtualization (`[data-controller.ts:TreeDataController.constructor]`).
- `[data-controller.ts:TreeDataController.propose]` Disallows proposing on disabled rows (except `'all'`), expanding non-branches, or re-selecting the already selected key in single-select mode; `canCommit` verifies connection, identical `items` reference, matching item identity, non-disabled state, no error, and visible host.
- `[data-controller.ts:TreeDataController.setCurrent]` Pins the active `current` key in `VirtualCollectionController` and unpins the previous key; if `current` disappears on refresh, falls back to nearest visible ancestor, next/previous sibling, selected key, or first row (`[data-controller.ts:TreeDataController.refresh]`).
- `[data-template.ts:treeDataTemplate]` Virtualized rendering retains full ancestor chains for all windowed rows to preserve native `role="treeitem"`/`role="group"` ownership; only `view.current` receives `tabindex="0"`.
- `[interaction-controller.ts:TreeInteractionController.collect]` Throws `TypeError` on non-whitespace root text, wrong `slot` on `en-tree-item`, non-`en-tree-item` slotted children (ignoring `<template>`), `hidden="until-found"`, item-owned `selected`/`expanded`/`checked` attributes, or interactive descendants in `label`/`prefix`/`suffix` slots.
- `[interaction-controller.ts:TreeInteractionController.refresh]` On structural error, clears `visible`/`presentations` and applies `emptyTreeItemPresentation` to previously owned items while retaining ownership until repaired.
- `[interaction-controller.ts:TreeInteractionController.allowedEvent]` Blocks interaction when disabled, `defaultPrevented`, not `ready`, in `error`, host unavailable (`hidden`/`inert`/`aria-hidden="true"`), or event originates inside a nested interactive element that is not `[role="treeitem"]`.
- `[interaction-controller.ts:TreeInteractionController.canRecover]` Reclaims displaced focus only when the host is connected, document has focus, shadow root matches, and active element is empty or still within the displaced item/shadow chain.
- `[lazy-controller.ts:TreeLazyController.load]` Rejects load requests (returning `false`) when no loader exists, item is missing/disabled/non-branch, host is disconnected, branch is not expanded/visible, or a request for that key is already active; ignores stale/aborted completions.
- `[lazy-controller.ts:TreeLazyController.emit]` Freezes emitted `TreeBranchState` objects and only dispatches deprecated `'en-load'` if an `'en-load-state-change'` listener did not synchronously replace/cancel the branch state.
- `[move-controller.ts:TreeMoveController.move]` Aborts default mutation if `en-reorder` is canceled, host becomes non-reorderable/disconnected/unavailable, `host.items` reference changes, or authored DOM hierarchy/node identity changes during the event.
- `[move-controller.ts:TreeMoveController.down]` Pointer drag requires `reorderable`, primary left button (`button === 0`, `isPrimary !== false`), non-disabled item, dedicated `[data-tree-drag]` grip for non-mouse pointers, and a 6px movement threshold (`[move-controller.ts:TreeMoveController.pointermove]`).
- `[move-controller.ts:TreeMoveController.point]` Branches split drop zones at `<0.25` (`before`), `>0.75` (`after`), middle (`inside`), leaves at `<0.5` (`before`) / `after`, with `±4px` vertical hysteresis on an active insertion gap.

## Side Effects
- `[element.ts:EnTree.firstUpdated]` Removes `TREE_SNAPSHOT_ATTRIBUTE` and `TREE_DATA_ATTRIBUTE` from the host element.
- `[element.ts:EnTree.propose]` Dispatches cancelable `'en-change'` via `dispatchChange` and triggers reactive updates and controller refreshes on commit.
- `[element.ts:EnTree.constructor]` Lazy commit callback mutates `dataItems` with normalized replacement children, refreshes `TreeDataController`, and requests host update.
- `[element.ts:EnTree.focus]` Moves DOM focus to the current row/item or `[role="tree"]` (also `[element.ts:EnTree.focusKey]`).
- `[data-controller.ts:TreeDataController.hostConnected]` Attaches `keydown`, `click`, `focusin` listeners and a `{ childList: true }` `MutationObserver` to host; cleans them up in `[data-controller.ts:TreeDataController.hostDisconnected]`.
- `[data-controller.ts:TreeDataController.scrollToKey]` Scrolls viewport via `VirtualCollectionController.scrollToKey` or `beginScrollIntoView`; `[data-controller.ts:TreeDataController.focusCurrent]` and `[data-controller.ts:TreeDataController.focusKey]` call DOM `.focus()`.
- `[interaction-controller.ts:TreeInteractionController.hostConnected]` Attaches `click`, `keydown`, `focusin`, `focusout` listeners (managed by `AbortController`) and a subtree/attribute `MutationObserver` on host; aborts, disconnects, and calls `releaseTreeOwner` on all items in `[interaction-controller.ts:TreeInteractionController.hostDisconnected]`.
- `[interaction-controller.ts:TreeInteractionController.invalidate]` Schedules microtasks for `refresh()` (and focus-loss reconciliation in `[interaction-controller.ts:TreeInteractionController.focusout]`).
- `[interaction-controller.ts:TreeInteractionController.refresh]` Mutates child `en-tree-item` elements via `setTreeOwner`, `releaseTreeOwner`, `setTreeReorderable`, `setTreePresentation`, and moves DOM focus via `item.focus()` or `callbacks.focusEmpty()`.
- `[lazy-controller.ts:TreeLazyController.load]` Invokes application `loader` with an `AbortController.signal`, aborts outstanding requests in `[lazy-controller.ts:TreeLazyController.cancel]` / `[lazy-controller.ts:TreeLazyController.hostDisconnected]`, commits loaded children via `callbacks.commit`, and dispatches `'en-load-state-change'` and `'en-load'` events in `[lazy-controller.ts:TreeLazyController.emit]`.
- `[move-controller.ts:TreeMoveController.hostConnected]` Registers capture `keydown`, `pointerdown`, capture `click`, `dragstart`, `pointermove`, `pointerup`, `pointercancel`, `lostpointercapture` on host and capture `scroll` on `ownerDocument`; removes them in `[move-controller.ts:TreeMoveController.hostDisconnected]`.
- `[move-controller.ts:TreeMoveController.move]` Dispatches cancelable `'en-reorder'` `CustomEvent`, mutates `host.items` (data mode) or light-DOM `en-tree-item` order and `slot` attributes via `parent.insertBefore` (authored mode), updates `host.expanded` to reveal moved items, and focuses the first moved key.
- `[move-controller.ts:TreeMoveController.down]` Captures/releases pointer (`setPointerCapture`/`releasePointerCapture`), toggles `data-tree-dragging` and `data-tree-drop` attributes on row elements (`[move-controller.ts:TreeMoveController.pointermove]`, `[move-controller.ts:TreeMoveController.point]`, `[move-controller.ts:TreeMoveController.cancelDrag]`), schedules `requestAnimationFrame` edge-scrolling mutating `viewport.scrollTop` (`[move-controller.ts:TreeMoveController.tick]`), and focuses `[data-move-destination]` in `[move-controller.ts:TreeMoveController.open]`.

## Verification
- Run: `npm run test:fast`
