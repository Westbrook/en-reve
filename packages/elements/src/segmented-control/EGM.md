# Segmented Control

## Overview
Form-associated segmented radio selection element (`en-segmented-control`) supporting either direct `en-segmented-item` children or an `items` array, cancelable `en-change` transactions, roving tabindex, 2D pointer proximity fallback, hydration choice adoption, and focus recovery.

## Interface
- `[index.ts:EnSegmentedControl]` / `[index.ts:SegmentedItem]` Re-exports `EnSegmentedControl` and `SegmentedItem`.
- `[element.ts:EnSegmentedControl]` Extends `EnElement` with `static formAssociated = true`, tag `en-segmented-control`, properties `error`, `value`, `defaultValue` (`value` attr), `items`, `disabled`, `required`, `name`, `label`, `description`, `validationText`, and form APIs `form`, `labels`, `willValidate`, `validity`, `validationMessage`, `checkValidity()`, `reportValidity()`, `focus()`, `formDisabledCallback()`, `formResetCallback()`, `formStateRestoreCallback()`.
- `[pointer.ts:PointerRectangle]` / `[pointer.ts:nearestRectangleIndex]` Rectangle interface and `nearestRectangleIndex(x, y, rectangles)` helper.
- `[template.ts:SegmentedItem]` / `[template.ts:SegmentedOptionView]` / `[template.ts:SegmentedView]` / `[template.ts:segmentedTemplate]` Template interfaces and Lit template rendering `<fieldset part="field">`, `<legend part="label">`, `<div part="options">`, `<label part="option ...">`, `<input type="radio" part="control">`, `<span part="option-label">`, description, and optional `<p part="error" role="status">`.

## Invariants
- `[element.ts:effectiveItems]` / `[element.ts:currentItems]` Direct `en-segmented-item` children via `SelectionChildrenController` take precedence over `items` whenever `childOptions.view.active` / `current().active` is true.
- `[element.ts:attributeChangedCallback]` / `[element.ts:valueDefaults]` Attribute `value` routes to `DefaultState.attributeChanged()` without invoking the live `value` setter as an author edit.
- `[element.ts:value]` / `[element.ts:setValue]` Setting `value` marks `valueDefaults` dirty, increments `revision`, and updates `model` silently without dispatching `en-change`.
- `[element.ts:formController]` Form value submits `this.value` only when `selectedItem` exists and is neither disabled nor hidden, otherwise `null`; validation sets `customError` for child-authoring errors or `valueMissing` when `required` has no valid enabled/visible selection.
- `[element.ts:propose]` Ignores disabled controls or missing/disabled/hidden items and re-checks eligibility in `canCommit` during `dispatchChange`.
- `[element.ts:tabValue]` / `[element.ts:syncControls]` Roving tabindex assigns `tabindex="0"` only to the enabled, non-hidden radio matching `tabValue` (`focusedValue` -> `value` -> first enabled) and `-1` to all others; `syncControls()` is skipped while `hydrationChoice && !hasUpdated`.
- `[template.ts:segmentedTemplate]` Enabled, non-hidden radios share `name="choice"` in the shadow tree while disabled or hidden radios omit `name`.
- `[element.ts:handleClick]` Only handles primary-button (`button === 0`, `detail > 0`), non-defaultPrevented clicks directly on the options container (`event.target === event.currentTarget`), and does not redirect if the nearest option's control is disabled.
- `[pointer.ts:nearestRectangleIndex]` Computes 2D squared distance and preserves supplied order on ties (`distance < shortest`).
- `[element.ts:captureHydrationChoice]` / `[element.ts:willUpdate]` Hydration choice is adopted once in `willUpdate` only when `revision === hydrationRevision`, `value === childOptions.initialValue`, and `choice.value !== choice.baseline`.
- `[element.ts:updated]` / `[element.ts:canRecoverFocus]` Focus recovery runs only when the previously focused radio became disconnected or disabled and `canRecoverFocus()` confirms host connection, enabled state, same root, document focus, and no other descendant/outer root owns focus.

## Side Effects
- `[element.ts:internals]` / `[element.ts:formController]` / `[element.ts:childOptions]` / `[element.ts:signals]` / `[element.ts:feedback]` Calls `attachInternals()` and instantiates `FormController`, `SelectionChildrenController`, `SignalController`, and `ValidationFeedback`.
- `[element.ts:propose]` Dispatches cancelable `en-change` events via `dispatchChange` with reasons `'select' | 'keyboard' | 'hydrate'`.
- `[element.ts:syncControls]` / `[element.ts:handleClick]` / `[element.ts:handleKeyDown]` / `[element.ts:updated]` Mutates shadow radio DOM (`control.checked`, `control.tabIndex`), invokes `control.focus()` / `control.click()` in `handleClick`, calls `event.preventDefault()` and `next.focus()` in `handleKeyDown`, and moves focus during recovery in `updated()`.
- `[element.ts:HTMLElementTagNameMap]` Augments global `HTMLElementTagNameMap` with `'en-segmented-control'`.

## Verification
- Run: `npm run test:fast`
