# Forms Private

## Overview
Private shared base classes and reactive controllers for form-associated custom elements (`FormFieldElement`, `EditableFieldElement`), native-style pristine/dirty default attribute tracking (`DefaultState`), external `<label>` naming and click forwarding (`FieldLabels`), and choice-control validation feedback (`ValidationFeedback`, `applicationValidation`).

## Interface
- `[default-state.ts:DefaultState]` Generic class managing native-style dirty state (`value` getter/setter, `isDirty`, `markDirty()`, `attributeChanged()`, `reset()`, `apply(value?)`) keeping defaults in a host attribute while live writes do not reflect.
- `[editable-field.ts:EditableFieldElement]` Abstract subclass of `FormFieldElement` adding properties `readOnly` (attr `readonly`, reflected), `autocomplete`, `inputMode` (attr `inputmode`), protected `editing` (`EditingController`), `select()`, and overriding `canCommitValue()` and `reconcile()`.
- `[field-labels.ts:Field]` Type alias `HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement`.
- `[field-labels.ts:Host]` Type alias `HTMLElement & ReactiveControllerHost & { readonly labels?: NodeList }`.
- `[field-labels.ts:FieldLabelOptions]` Interface `{ activation?: 'focus' | 'click'; labelledBy?: string }`.
- `[field-labels.ts:FieldLabels]` `ReactiveController` preserving external native `<label>` naming and click activation for a host's internal native control.
- `[form-field.ts:NativeField]` Type alias `HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement`.
- `[form-field.ts:FormFieldElement]` Abstract `EnElement` subclass (`formAssociated = true`, `shadowRootOptions.referenceTarget = 'control'`) exposing properties `label`, `description`, `validationText` (attr `validation-text`), `error`, `value` (`attribute: false`), `defaultValue` (attr `value`), `name`, `disabled`, `required`, `placeholder`; FACE API `form`, `labels`, `validity`, `validationMessage`, `willValidate`, `focus()`, `blur()`, `checkValidity()`, `reportValidity()`, `formResetCallback()`, `formDisabledCallback()`, `formStateRestoreCallback()`; and protected template/transaction hooks (`model`, `valueDefaults`, `submissionValue`, `submissionState`, `isDisabled`, `defaultControlValue`, `controlNode`, `describedBy`, `visibleError`, `controlAriaInvalid`, `valueRevision`, `renderControl()`, `renderControlFrame()`, `canCommitValue()`, `reconcile()`, `stageValue()`, `requestValue()`, `syncForm()`, `validateAcceptedValue()`, `descriptionPart`, `errorPart`).
- `[validation-feedback.ts:applicationValidation]` Helper returning a `FormValidation` with `customError: true` and `message: error` when `error` is non-empty, else returning `validation` unchanged.
- `[validation-feedback.ts:ValidationFeedback]` Class managing application error vs revealed constraint validation messages for choice controls (`error` getter/setter, `visible` getter, `reset()`).

## Invariants
- `[default-state.ts:DefaultState.markDirty]` Calling `markDirty()` while `applying` is true is ignored so `apply()` (initialization/normalization) never marks pristine state dirty.
- `[default-state.ts:DefaultState.attributeChanged]` Ignores callbacks while `reflecting` is true and only applies attribute changes to live state when `!this.dirty`.
- `[editable-field.ts:EditableFieldElement.canCommitValue]` Blocks value commits when `readOnly` is true (`!this.readOnly && super.canCommitValue(value)`), matching the `!this.readOnly` guard in `[editable-field.ts:EditableFieldElement.editing]`.
- `[field-labels.ts:FieldLabels.sync]` Accepts only host labels whose `.control === this.host` plus outer-tree native labels; trusts native `shadowRoot.referenceTarget === input?.id` routing only when every associated label is present in `input.labels`.
- `[field-labels.ts:FieldLabels.sync]` Never overwrites `ariaLabelledByElements` when the control has `aria-label` or an unrelated author `aria-labelledby`, and click forwarding ignores events whose `composedPath()` includes `this.host` or an interactive descendant matching `a[href],button,input,select,textarea,summary,[contenteditable]:not([contenteditable="false"])` before the label.
- `[form-field.ts:FormFieldElement.attributeChangedCallback]` Intercepts the `'value'` attribute and delegates to `valueDefaults.attributeChanged()` without invoking the live `value` setter.
- `[form-field.ts:FormFieldElement.value]` Setting `value` marks `valueDefaults` dirty, increments `authorRevision`, writes to `model`, reconciles, and syncs form validity even when assigning the same value.
- `[form-field.ts:FormFieldElement.requestValue]` Ignores disabled controls and commits via `dispatchChange` only when `!isDisabled`, connection state is preserved (`!connected || this.isConnected`), `authorRevision` is unchanged, and `canCommitValue(value)` returns true.
- `[form-field.ts:FormFieldElement.validateAcceptedValue]` Validates accepted `this.value` rather than an unaccepted native draft by cloning `control` when `control.value !== this.value`; `validationText` only overrides the message when `!native.valid` and never invalidates on its own.
- `[validation-feedback.ts:ValidationFeedback]` Reveals constraint messages only on `'invalid'` events where `event.target === host`; `visible` prioritizes application `error` over `constraintMessage()`.

## Side Effects
- `[default-state.ts:DefaultState.value]` Setter mutates the host DOM attribute via `setAttribute`/`removeAttribute` and calls `attributeChanged()` (triggering `host.requestUpdate()`).
- `[field-labels.ts:observeLabels]` Creates a shared `MutationObserver` per `ReferenceRoot` in module-level `WeakMap` `roots` (observing `subtree`, `childList`, and `['id', 'for']` attributes) and disconnects/deletes it when the last listener unsubscribes.
- `[field-labels.ts:FieldLabels.sync]` Adds/removes click listeners on external `<label>` elements, schedules `view.setTimeout` tasks (cleared in `hostDisconnected()`) to call `original.focus()` and optionally `original.click()`, and mutates `input.ariaLabelledByElements` and `aria-labelledby` (restored in `release()`).
- `[form-field.ts:FormFieldElement.constructor]` Calls `attachInternals()`, registers `FieldLabels`, `SignalController`, and `FormController`, and attaches capture `'en-input'` and bubble `'invalid'` listeners on `this`.
- `[form-field.ts:FormFieldElement.updated]` Writes `control.value = control.value` and `control.defaultValue = this.defaultValue` when `control.defaultValue` differs from `this.defaultValue`.
- `[form-field.ts:FormFieldElement.requestValue]` Dispatches synchronous cancelable `'en-change'` events via `dispatchChange`.
- `[validation-feedback.ts:ValidationFeedback]` Registers an `'invalid'` listener on `host` and invokes `sync()` and `host.requestUpdate()` on `error` writes or `reset()`.

## Verification
- Run: `npm run test:fast`
