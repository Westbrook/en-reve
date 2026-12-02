# Radio

## Overview
Implements `EnRadio` (`<en-radio>`), a native radio option extending `ChoiceBase`, together with the internal `RadioOwner` adapter interface for cross-shadow grouping with `EnRadioGroup`.

## Interface
- `[index.ts:RadioOwner]` Interface defining `requestRadioSelection(radio: EnRadio)` and `radioConfigurationChanged()`.
- `[index.ts:EnRadio]` Custom element class extending `ChoiceBase` and augmenting `HTMLElementTagNameMap['en-radio']`.
- `[index.ts:EnRadio.radioValidationAnchor]` Internal getter exposing native `HTMLInputElement | undefined` for group FACE anchoring.
- `[index.ts:EnRadio.setRadioOwner]` Internal group coordination method `setRadioOwner(owner, checked, disabled, tabIndex)`.
- `[index.ts:EnRadio.formResetCallback]` and `[index.ts:EnRadio.formStateRestoreCallback]` FACE lifecycle overrides.

## Invariants
- `[index.ts:EnRadio.kind]` Choice kind is fixed to `'radio'`.
- `[index.ts:EnRadio.effectiveDisabled]` `effectiveDisabled` is true whenever `super.effectiveDisabled` or `groupDisabled` is true.
- `[index.ts:EnRadio.controlTabIndex]` Delegates to `groupTabIndex` (default `0`).
- `[index.ts:EnRadio.formValue]` / `[index.ts:EnRadio.formValidation]` / `[index.ts:EnRadio.formResetCallback]` / `[index.ts:EnRadio.formStateRestoreCallback]` When owned by a `RadioOwner`, `formValue` returns `null`, `formValidation()` returns `{ flags: {} }`, and reset/restore callbacks are no-ops so the owning group controls form submission and validation.
- `[index.ts:EnRadio.handleChange]` Owned radios suppress native change propagation and route selection to `owner.requestRadioSelection(this)` only when `!effectiveDisabled`.

## Side Effects
- `[index.ts:EnRadio.setRadioOwner]` Mutates `owner`, `groupDisabled`, and `groupTabIndex`, conditionally calls `setChecked(checked)` and `requestUpdate()`, and calls `syncControl()` and `syncForm()`.
- `[index.ts:EnRadio.handleChange]` Calls `event.preventDefault()` and `event.stopPropagation()` when owned, invokes `owner.requestRadioSelection(this)`, and calls `syncControl()`.
- `[index.ts:EnRadio.updated]` Notifies `owner.radioConfigurationChanged()` whenever `disabled`, `value`, or `checked` changes.

## Verification
- Run: `npm run test:fast`
