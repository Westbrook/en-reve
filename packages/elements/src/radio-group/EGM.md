# Radio Group

## Overview
Implements `EnRadioGroup` (`<en-radio-group>`), a form-associated single-selection radiogroup coordinating slotted `EnRadio` children with roving tabindex, wrapping arrow/Home/End navigation, and a Lit template.

## Interface
- `[index.ts:EnRadioGroup]` Custom element class extending `EnElement`, implementing `RadioOwner`, with `static formAssociated = true` and `HTMLElementTagNameMap['en-radio-group']`.
- `[index.ts:EnRadioGroup.properties]` / `[index.ts:EnRadioGroup.value]` / `[index.ts:EnRadioGroup.defaultValue]` / `[index.ts:EnRadioGroup.error]` Reactive properties and accessors: `value`, `defaultValue` (attr `'value'`), `error`, `disabled`, `required`, `name`, `label`, `description`, `orientation` (`'horizontal' | 'vertical'`), `validationText` (attr `'validation-text'`).
- `[index.ts:EnRadioGroup.form]` / `[index.ts:EnRadioGroup.checkValidity]` / `[index.ts:EnRadioGroup.reportValidity]` / `[index.ts:EnRadioGroup.formDisabledCallback]` / `[index.ts:EnRadioGroup.formResetCallback]` / `[index.ts:EnRadioGroup.formStateRestoreCallback]` FACE getters, methods, and callbacks (`form`, `labels`, `willValidate`, `validity`, `validationMessage`, `checkValidity()`, `reportValidity()`, `formDisabledCallback()`, `formResetCallback()`, `formStateRestoreCallback()`).
- `[index.ts:EnRadioGroup.focus]` Focuses the selected or first enabled radio.
- `[index.ts:EnRadioGroup.radioConfigurationChanged]` / `[index.ts:EnRadioGroup.requestRadioSelection]` Internal `RadioOwner` callbacks.
- `[navigation.ts:radioNavigationIndex]` Pure wrapping keyboard index calculator `radioNavigationIndex(key, current, length, rtl)`.
- `[template.ts:RadioGroupView]` / `[template.ts:radioGroupTemplate]` View interface and Lit template.

## Invariants
- `[index.ts:EnRadioGroup.attributeChangedCallback]` Intercepts `'value'` attribute mutations and routes them to `valueDefaults.attributeChanged()` without invoking the live `value` setter.
- `[index.ts:EnRadioGroup.formController]` Form submission value is `this.value` only when a collected radio has matching `value`, else `null`; required validation sets `valueMissing` only when no collected radio matches `this.value`.
- `[index.ts:EnRadioGroup.requestRadioSelection]` Ignores disabled groups, disabled radios, and radios not in `this.radios`.
- `[index.ts:EnRadioGroup.propose]` `canCommit` requires `isConnected`, `!effectiveDisabled`, and the target radio still assigned to the default slot with matching `value` and `!disabled`.
- `[index.ts:EnRadioGroup.collectRadios]` Only adopts assigned elements with `localName === 'en-radio'`, `matches(':defined')`, and a `setRadioOwner` method.
- `[index.ts:EnRadioGroup.syncRadios]` Roving tabindex assigns `tabIndex 0` to at most one enabled radio (preferring `focusedValue`, then `value`, then first enabled) and `-1` to all others or when `effectiveDisabled`.
- `[index.ts:EnRadioGroup.handleKeyDown]` Ignores events when `effectiveDisabled` or when `altKey`, `ctrlKey`, or `metaKey` is pressed.
- `[navigation.ts:radioNavigationIndex]` Returns `undefined` for `length === 0`, `current < 0`, or unrecognized keys, wraps modulo `length`, and reverses `ArrowLeft`/`ArrowRight` when `rtl` is true.

## Side Effects
- `[index.ts:EnRadioGroup]` Attaches `ElementInternals` via `attachInternals()` and constructs `DefaultState`, `ValidationFeedback`, `SignalController`, `FormController`, and `ChildUpgrades`.
- `[index.ts:EnRadioGroup.value]` / `[index.ts:EnRadioGroup.setValue]` Marks `valueDefaults` dirty, increments `revision`, updates the signal model, requests update, and syncs radios and form internals.
- `[index.ts:EnRadioGroup.propose]` Marks `valueDefaults` dirty, dispatches cancelable `en-change` via `dispatchChange` with stage/rollback callbacks, and calls `syncRadios()`.
- `[index.ts:EnRadioGroup.collectRadios]` Watches slotted children for upgrades, detaches removed radios via `setRadioOwner(undefined, ...)`, and syncs radios and form internals.
- `[index.ts:EnRadioGroup.disconnectedCallback]` Detaches all owned radios via `setRadioOwner(undefined, ...)` and clears `this.radios`.
- `[index.ts:EnRadioGroup.handleKeyDown]` Reads `getComputedStyle(this)`, calls `event.preventDefault()`, updates `focusedValue`, calls `propose(next, 'keyboard')`, and moves focus via `next.focus()`.
- `[index.ts:EnRadioGroup.focus]` Invokes `focus(options)` on the selected enabled radio or first enabled radio.

## Verification
- Run: `npm run test:fast`
