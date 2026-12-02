# Primitives Interactions

## Overview
Shared browser interaction controllers and pure browser/SSR derivation helpers for `@en-reve/primitives`, covering scoped fragment anchor navigation, light-DOM-to-shadow-slot projection (breadcrumbs, form children, selection children, optional slot presence), Gregorian UTC calendar arithmetic, chat-editor adapter registration, native input/IME `EditingController`, bounded editor clipboard/extension helpers, synchronous transactional `dispatchChange` and event dispatchers, file selection validation, FACE `FormController`, range presentation, explicit dependency-ordered custom element registration/lazy loading, roving tabindex navigation, progressive scroll-into-view, signal-backed reactive updates, SSR static-style sheet adoption, table virtualization, toast stacking, immutable tree operations, and virtualized collection orchestration.

## Interface
- `[anchor-navigation.ts:attachAnchorNavigation]` `AnchorNavigationOptions`, `AnchorNavigation`, and `attachAnchorNavigation` for scoped fragment-link enhancement.
- `[breadcrumbs-projection.ts:BreadcrumbsProjectionController]` `BREADCRUMBS_PLAN_ATTRIBUTE`, `BREADCRUMBS_SLOT_PREFIX`, `BreadcrumbsProjectionPlan`, `BreadcrumbsProjectionEntry`, `BreadcrumbsProjectionView`, `prepareBreadcrumbsProjection`, and `BreadcrumbsProjectionController`.
- `[calendar.ts:monthGrid]` `CalendarDate`, `CalendarDay`, `CalendarGridOptions`, `daysInMonth`, `parseDate`, `formatDate`, `addDays`, `addMonths`, `compareDates`, `dateOnStep`, `dateInRange`, `monthInRange`, `clampDate`, `monthGrid`, `localizedDate`, and `weekdayLabels`.
- `[chat-editor.ts:registerChatEditor]` `ChatEditorData`, `ChatEditorSnapshot`, `ChatEditorAdapter`, `registerChatEditor`, `getChatEditorAdapter`, `snapshotChatEditor`, and `snapshotEditorData`.
- `[editing-controller.ts:EditingController]` `EditableControl`, `EditCommitReason`, `EditingOptions`, and `EditingController` bridging native input/textarea editing and IME composition to `DraftModel`.
- `[editor-clipboard.ts:importClipboardRuns]` `editorClipboardType`, `editorClipboardLimit`, `EditorClipboard`, `boundedClipboardJSON`, `validateClipboardRuns`, `readEditorClipboard`, `TokenImportContext`, `TokenImportHandler`, `importClipboardRuns`, `sliceClipboardRuns`, and `writeEditorClipboard`.
- `[editor-extensions.ts:EditorExtensionRegistry]` `EditorTriggerDefinition`, `EditorExtensionRegistry`, `EditorQueryTask`, `EditorBookmark`, `EditorBookmarks`, and `createEditorCommandMatcher`.
- `[events.ts:dispatchChange]` `ChangeDetail`, `ChangeOutcome`, `ChangeTransaction`, `ChangeEvent`, `dispatchChange`, `ActionDetail`, `dispatchAction`, `DraftInputDetail`, `dispatchDraftInput`, `PageChangeEvent`, `LoadStatus`, `LoadStateDetail`, `LoadStateChangeEvent`, and `dispatchNotification`.
- `[file-selection.ts:fileRejections]` `FileSelectionConstraints`, `FileRejectionReason`, `FileRejection`, `FileRejectionDetail`, `acceptsFile`, and `fileRejections`.
- `[form-children.ts:FormChildrenController]` `FORM_CHILDREN_ATTRIBUTE`, `FORM_SLOT_PREFIX`, `FormChildKind`, `FormChild`, `FormChildrenPlan`, `FormChildSource`, `FormChildrenView`, `isGeneratedFormSlot`, `isFormLabelInteractive`, `normalizeFormChildren`, `normalizeProgressItems`, `prepareFormChildren`, and `FormChildrenController`.
- `[form-controller.ts:FormController]` `FormValue`, `NativeFormControl`, `FormValidation`, `FormOptions`, and `FormController`.
- `[optional-slot-presence.ts:recoverOptionalSlotPresence]` `OPTIONAL_SLOT_PRESENCE_ATTRIBUTE`, `OptionalSlotPresence`, and `recoverOptionalSlotPresence`.
- `[range-presentation.ts:syncRangePresentation]` `rangeValuePercent` and `syncRangePresentation`.
- `[registration.ts:registerDefinitions]` `ElementDefinition`, `ElementRegistry`, `collectDefinitions`, `registerDefinitions`, `registerDefinition`, `DefinitionLoaders`, `DefinitionLoadStage`, `DefinitionLoadError`, `DefinitionLoadOptions`, `DefinitionPreparation`, `DefinitionLoader`, `createDefinitionPreparation`, and `createDefinitionLoader`.
- `[roving-focus.ts:RovingFocusController]` `RovingFocusOptions` and `RovingFocusController`.
- `[scroll-into-view.ts:beginScrollIntoView]` `ScrollToKeyOptions`, `NormalizedScrollOptions`, `normalizeScrollOptions`, and `beginScrollIntoView`.
- `[selection-children.ts:SelectionChildrenController]` `SELECTION_CHILDREN_ATTRIBUTE`, `SELECTION_SLOT_PREFIX`, `SelectionChildKind`, `SelectionChild`, `SelectionChildrenPlan`, `SelectionChildSource`, `SelectionChildrenView`, `SelectionContentNode`, `isGeneratedSelectionSlot`, `normalizeSelectionChildren`, `isSelectionLabelInteractive`, `prepareSelectionChildren`, `SelectionChildrenController`, and `checkboxContent`.
- `[signal-controller.ts:SignalController]` `ReactiveController` subscribing to signal-utils reactions and requesting host updates.
- `[static-styles.ts:StaticStylesController]` `STATIC_STYLES_ATTRIBUTE`, `STATIC_STYLES_VERSION`, and `StaticStylesController`.
- `[table.ts:TableController]` `TableSurface`, `TableControllerOptions`, and `TableController`.
- `[toast-stack.ts:toastWindow]` `toastQueuedAttribute`, `toastStackAttribute`, `toastCountAttribute`, `normalizeToastMax`, `toastWindow`, `presentToast`, and `releaseToast`.
- `[tree-operations.ts:proposeTreeMove]` `TreeMovePosition`, `TreeMove`, `treeIndex`, `treeMoveTargets`, `proposeTreeMove`, `TreeLoadContext`, `TreeLoadChildren`, `TreeBranchState`, and `idleTreeBranch`.
- `[tree.ts:deriveTreePresentations]` `TREE_PRESENTATION_ATTRIBUTE`, `TREE_SNAPSHOT_ATTRIBUTE`, `TREE_DATA_ATTRIBUTE`, `TreeSnapshot`, `TreeSelectionSnapshot`, `TreeItemPresentation`, `TreeSource`, `TreeDerivedItem`, `TreeDerivation`, `emptyTreeItemPresentation`, `treeSnapshot`, `deriveTreePresentations`, `registerTreeItemPresentation`, `prepareTreeItemPresentation`, `recoverTreeItemPresentation`, `recoverTreeSnapshot`, `recoverTreeData`, `TreeDataItem`, `NormalizedTreeDataItem`, `treeDataKey`, `TreeDataRow`, `normalizeTreeData`, `deriveTreeDataRows`, `treeSelectedKeys`, `treeSelection`, and `TreeSelectionAnchor`.
- `[virtual-collection.ts:VirtualCollectionController]` `ScrollToKeyOptions`, `VirtualCollectionControllerOptions`, and `VirtualCollectionController`.

## Invariants
- `[anchor-navigation.ts:attachAnchorNavigation]` Returns an inert handle when `defaultView` is absent; throws `TypeError` if `navigation` is not in the same document or not contained by `root`; user input cancels active following and increments `generation`.
- `[breadcrumbs-projection.ts:BreadcrumbsProjectionController]` At most one controller per host; rejects non-whitespace direct text, non-`<a>`/`<span>` children, `hidden="until-found"`, and author-mutated slot attributes; marks `separator: true` only on visible entries preceded by a visible entry.
- `[calendar.ts:daysInMonth]` / `[calendar.ts:parseDate]` / `[calendar.ts:monthGrid]` Enforces Gregorian years `1..9999` in UTC, strict `YYYY-MM-DD` parsing, 42-cell grids, and `firstDayOfWeek` in `0..6`.
- `[chat-editor.ts:snapshotEditorData]` Rejects non-finite numbers, cycles, non-plain prototypes, symbol keys, non-enumerable properties, and accessors; returns deeply frozen detached copies.
- `[editing-controller.ts:sync]` Never writes `control.value` while `model.isComposing.get()` is true; checks `model.view.get().revision` around notifications and suppresses duplicate post-composition commits.
- `[editor-clipboard.ts:boundedClipboardJSON]` / `[editor-clipboard.ts:importClipboardRuns]` Enforces `editorClipboardLimit` (1,000,000 chars), depth `<= 40`, node count `<= 20,000`, and `<= 10,000` runs; allocates fresh unique paste token IDs and degrades unaccepted tokens to plain text.
- `[editor-extensions.ts:EditorBookmarks.resolve]` Resolves selection only when `bookmark.revision === revision` and the frozen bookmark matches the `WeakMap` key.
- `[events.ts:dispatchChange]` Returns `'unchanged'` when `Object.is(previous, proposed)`; tracks per-target frame stacks, `authorRevision`, and `acceptedEpoch` so author writes or accepted nested transactions return `'superseded'`; invokes `rollback` at most once and throws `AggregateError` if both transaction and rollback fail.
- `[file-selection.ts:fileRejections]` Evaluates all files against `multiple`, `accept`, and finite non-negative `maxFileSize`, returning frozen rejections.
- `[form-children.ts:normalizeFormChildren]` / `[selection-children.ts:normalizeSelectionChildren]` Enforce exact direct child tags per kind, unique non-empty keys/values, absence of `hidden="until-found"`/user slot mutations/interactive labels, and at most one controller per host.
- `[form-controller.ts:FormController.sync]` No-ops when `internals.setFormValue` is unavailable; submits `null` and clears validity when disabled; throws `TypeError` if `validate()` sets truthy flags without a non-empty message.
- `[optional-slot-presence.ts:recoverOptionalSlotPresence]` Validates `version === 1` and exact boolean slot-name key match, returning a frozen record.
- `[registration.ts:registerDefinitions]` / `[registration.ts:createDefinitionLoader]` Preflights all constructor-to-tag and existing-registry conflicts before calling `registry.define`; validates canonical tags (`DefinitionLoadError` stages `'lookup' | 'load' | 'registration'`) and caches registration failures permanently per request key.
- `[roving-focus.ts:RovingFocusController.refresh]` Assigns `tabIndex 0` to the single current eligible item and `-1` to all others; recovers displaced focus only when host is connected in original root and `document.hasFocus()` is true.
- `[scroll-into-view.ts:normalizeScrollOptions]` Validates `behavior`, `block`, `inline`, and `container` enums, throwing `TypeError` on invalid values.
- `[signal-controller.ts:SignalController]` Guards reaction callbacks with `#disposed` and a monotonic `#generation` counter.
- `[static-styles.ts:StaticStylesController]` Adopts SSR `<style data-en-static-styles="v1">` only after `updateComplete` when `supportsAdoptingStyleSheets` is true, styles lack `@import`/`@namespace`, and no extra styles/attributes exist; rolls back on throw.
- `[table.ts:TableController]` Enables `VirtualCollectionController` only in `'windowed'` or `'virtual'` mode; observes ancestor boundaries and `document.head` rather than row subtrees.
- `[toast-stack.ts:toastWindow]` Prioritizes focused, then interrupt, then remaining items capped at `normalizeToastMax(max)`; `[toast-stack.ts:releaseToast]` strips attributes only for the recorded owner.
- `[tree-operations.ts:proposeTreeMove]` / `[tree.ts:deriveTreePresentations]` / `[tree.ts:normalizeTreeData]` Enforce unique nonblank keys, disallow moves into selected subtrees/disabled items/lazy parents, and return deeply frozen snapshots/moves.
- `[virtual-collection.ts:VirtualCollectionController]` Reference-counts explicit pins, pins the focused key plus `index ± 1` neighbors, bounds settle cycles to 3 and prepare attempts to 6, and avoids idle rAF loops.

## Side Effects
- `[anchor-navigation.ts:attachAnchorNavigation]` Registers DOM/window listeners and `ResizeObserver`, writes/restores `--en-navigation-height` and `--en-navigation-position` on `root.style`, and calls `scrollIntoView`.
- `[breadcrumbs-projection.ts:BreadcrumbsProjectionController]` / `[form-children.ts:FormChildrenController]` / `[selection-children.ts:SelectionChildrenController]` Attach `MutationObserver`s, mutate `slot` attributes or manual `slot.assign(...)`, store ownership in module `WeakMap`s, remove SSR plan attributes in `hostUpdated`, and call `host.requestUpdate()`.
- `[chat-editor.ts:registerChatEditor]` Mutates module-level `adapters` `WeakMap`.
- `[editing-controller.ts:EditingController]` Attaches input/composition/change listeners to native controls, mutates `DraftModel` and `control.value`, and dispatches `'en-input'`.
- `[editor-clipboard.ts:importClipboardRuns]` / `[editor-clipboard.ts:writeEditorClipboard]` Increments module-level `occurrence` counter and calls `data.setData(...)`.
- `[editor-extensions.ts:EditorQueryTask.start]` Aborts prior `AbortController` and schedules microtasks.
- `[events.ts:dispatchChange]` / `[events.ts:dispatchAction]` / `[events.ts:dispatchDraftInput]` / `[events.ts:dispatchNotification]` Mutate module-level `transactions` `WeakMap` during dispatch and dispatch bubbling/composed `CustomEvent`s.
- `[form-controller.ts:FormController.sync]` Calls `internals.setFormValue`, `internals.setValidity`, and mutates `control.disabled`.
- `[range-presentation.ts:syncRangePresentation]` Writes `--en-slider-value-percent` on `input.style`.
- `[registration.ts:registerDefinitions]` / `[registration.ts:createDefinitionLoader]` Calls `registry.define(...)`, caches promises in module `WeakMap`s, and invokes async loaders.
- `[roving-focus.ts:RovingFocusController]` Registers `keydown`/`focusin`/`focusout` listeners, mutates/restores `tabindex` or `claimTabStop` leases, and moves DOM focus.
- `[scroll-into-view.ts:beginScrollIntoView]` Feature-detects `container: 'nearest'` via a detached probe, temporarily mounts a probe `<div>` for complex CSS lengths, mutates `scroll-padding-block-*` around `scrollIntoView`, and calls `scrollTo`.
- `[signal-controller.ts:SignalController]` Subscribes to `signal-utils` `reaction()` and calls `host.requestUpdate()`.
- `[static-styles.ts:StaticStylesController]` Mutates `shadowRoot.adoptedStyleSheets`, removes adopted SSR `<style>` nodes, and inserts fallback `<style>` tags on cross-document adoption.
- `[table.ts:TableController]` / `[virtual-collection.ts:VirtualCollectionController]` Attach `ResizeObserver`, `MutationObserver`, `document.fonts` and viewport listeners, schedule rAF/timers, mutate `overflow-anchor` and `scrollTop`/`scrollTo`, and may focus elements.
- `[toast-stack.ts:presentToast]` / `[toast-stack.ts:releaseToast]` Mutate `owners` `WeakMap` and `data-en-toast-*` attributes.
- `[tree.ts:registerTreeItemPresentation]` / `[tree.ts:normalizeTreeData]` Mutate module `WeakMap`/`WeakSet` caches.

## Verification
- Run: `npm test -w @en-reve/primitives`
