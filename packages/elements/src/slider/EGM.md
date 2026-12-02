# Slider

## Overview
Form-associated numeric range slider (`en-slider`) built on `NumericChoiceBase`, with numeric lattice normalization (`number.ts`), range presentation syncing, and an optional exact-value native number editor managed by `EditingController`.

## Interface
- `[index.ts:EnSlider]` Extends `NumericChoiceBase`, tag `en-slider`, adding `min`, `max`, `step`, reflected `orientation`, `showValue` (`show-value`), `valueText` (`value-text`), `editable`, `editorLabel` (`editor-label`), `validationText` (`validation-text`), `focus()`, and protected `renderExactEditor()`.
- `[numeric-base.ts:NumericChoiceBase]` Abstract class extending `EnElement` (`static formAssociated = true`), providing `error`, `value`, `defaultValue` (`value` attr), `disabled`, `name`, `label`, `description`, form getters/methods (`form`, `labels`, `willValidate`, `validity`, `validationMessage`, `checkValidity()`, `reportValidity()`, `formDisabledCallback()`, `formResetCallback()`, `formStateRestoreCallback()`), and protected `propose()` / `normalizeValue()` / `syncControl()`.
- `[number.ts:NumberBounds]` / `[number.ts:normalizeNumberBounds]` / `[number.ts:normalizeRangeValue]` Bounds interface and range normalization helpers.
- `[template.ts:SliderView]` / `[template.ts:SliderHandlers]` / `[template.ts:sliderTemplate]` View/handler interfaces and Lit template.

## Invariants
- `[number.ts:normalizeNumberBounds]` Defaults non-finite `min` to `0`, `max` to `100` clamped to `>= min`, and non-finite or `<= 0` `step` to `1`.
- `[number.ts:normalizeRangeValue]` Replaces non-finite input with `bounds.min`, clamps to `[min, max]`, snaps to the step lattice capped at `maximumCount = Math.floor(Number(((max - min) / step).toFixed(12)))`, and rounds to `Math.max(decimalPlaces(min), decimalPlaces(step))` when `<= 100`.
- `[numeric-base.ts:attributeChangedCallback]` / `[numeric-base.ts:value]` / `[numeric-base.ts:propose]` Routes `value` attribute mutations to `DefaultState` without triggering the live `value` setter; live `value` writes mark dirty, increment `authorRevision`, normalize, and call `onValueWrite()`; `propose()` requires `!effectiveDisabled`, connection continuity, and `normalizeValue(next) === next` in `canCommit`.
- `[index.ts:willUpdate]` Re-normalizes `value` via `valueDefaults.apply(normalized)` when `min`/`max`/`step` change, and reconciles the editor when `editable` becomes false.
- `[index.ts:validateForm]` / `[index.ts:syncEditorValidation]` Validates against current bounds (cloning the input if DOM attributes lag), preserves `editor.validity.badInput`, and defers `editorError` state updates until `hasUpdated` to keep initial hydration identical to SSR.
- `[index.ts:finishEditor]` / `[index.ts:handleEditorBlur]` / `[index.ts:handleEditorKeyDown]` / `[index.ts:handleEditorCompositionEnd]` Ignores disabled/composing states, deduplicates non-`'enter'` completions via `lastCompletion`, only proposes valid finite numbers, reconciles on `Escape`, and defers blur completion during composition via `pendingBlur` until `compositionend`.

## Side Effects
- `[numeric-base.ts:internals]` / `[numeric-base.ts:formController]` / `[numeric-base.ts:signals]` / `[numeric-base.ts:feedback]` / `[numeric-base.ts:constructor]` / `[numeric-base.ts:propose]` / `[numeric-base.ts:formDisabledCallback]` Calls `attachInternals()`, instantiates `FormController`, `SignalController`, and `ValidationFeedback`, attaches a capture-phase `'en-input'` listener on host, dispatches cancelable `en-change` via `dispatchChange`, and schedules `queueMicrotask(() => this.requestUpdate())` in `formDisabledCallback`.
- `[index.ts:editing]` / `[index.ts:constructor]` / `[index.ts:syncControl]` / `[index.ts:handleEditorKeyDown]` / `[index.ts:handleEditorCompositionEnd]` / `[index.ts:focus]` Instantiates `EditingController`, attaches an `'invalid'` listener on host, mutates `#control` `.value` and calls `syncRangePresentation(range)`, calls `event.preventDefault()` on `Enter`/`Escape`, queues a microtask on `compositionend`, and focuses `#control` in `focus()`.
- `[index.ts:HTMLElementTagNameMap]` Augments global `HTMLElementTagNameMap` with `'en-slider'`.

## Verification
- Run: `npm run test:fast`
