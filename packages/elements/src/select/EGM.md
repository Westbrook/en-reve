# Select

## Overview
Labeled native single-select form field (`en-select`) extending `FormFieldElement`, supporting `en-select-option` child descriptors or `items`, customizable-select `<selectedcontent>`, hydration adoption, and cancelable `en-change` / draft `en-input` events.

## Interface
- `[index.ts:EnSelect]` / `[index.ts:SelectItem]` Re-exports `EnSelect` and `SelectItem`.
- `[element.ts:SelectItem]` / `[element.ts:EnSelect]` `SelectItem` interface (`value`, `label`, optional `disabled`) and `EnSelect` extending `FormFieldElement`, tag `en-select`, adding non-attribute `items` property and `selectEnhancementStyles`.

## Invariants
- `[element.ts:effectiveItems]` / `[element.ts:currentItems]` Direct `en-select-option` children via `SelectionChildrenController` take precedence over `items` when active.
- `[element.ts:submissionValue]` / `[element.ts:canCommitValue]` `submissionValue` returns `''` when `value === '' && placeholder`, otherwise `value` only if a matching non-disabled, non-hidden item exists, else `null`; `canCommitValue` requires `!isDisabled` and the same option eligibility.
- `[element.ts:validateAcceptedValue]` Prioritizes `childOptions.current().error` as `customError`, and when `required && submissionValue === null` reports `valueMissing` using a cloned `<select>` with `selectedIndex = -1` for the localized native message.
- `[element.ts:captureHydrationChoice]` / `[element.ts:willUpdate]` / `[element.ts:reconcile]` Hydration choice is adopted once in `willUpdate` only when `valueRevision === hydrationRevision`, `value === childOptions.initialValue`, and `choice.value !== choice.baseline`; `reconcile()` is skipped while `hydrationChoice && !hasUpdated`.
- `[element.ts:renderControl]` First render pins `defaultValue` to `childOptions.initialValue` when `!hasUpdated && initialValue !== undefined` to preserve the SSR snapshot, escapes option text via `unsafeStatic` to keep SSR part markers out of `<selectedcontent>`, and renders a hidden disabled selected blank `<option value="">` when `!placeholder && items.length > 0` and no item matches `defaultValue`.

## Side Effects
- `[element.ts:childOptions]` Instantiates `SelectionChildrenController(this, 'select')`.
- `[element.ts:onInput]` / `[element.ts:onChange]` Dispatches `en-input` via `dispatchDraftInput` on native `input`, and triggers `requestValue(value, 'change')`, `reconcile()`, and `syncForm()` on native `change`.
- `[element.ts:reconcile]` / `[element.ts:validateAcceptedValue]` Mutates native `<select>` `control.value` in `reconcile()` and clones `controlNode` in `validateAcceptedValue()`.
- `[element.ts:HTMLElementTagNameMap]` Augments global `HTMLElementTagNameMap` with `'en-select'`.

## Verification
- Run: `npm run test:fast`
