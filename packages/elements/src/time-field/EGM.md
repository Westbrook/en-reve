# Time Field

## Overview
Localized wall-time form field (`en-time-field`) extending `FormFieldElement` that edits canonical local time values independent of dates/timezones, with draft editing, IME composition protection, segment-aware `ArrowUp`/`ArrowDown` stepping, and hydration adoption of pre-upgrade input edits (`[element.ts:EnTimeField]`).

## Interface
- `[element.ts:EnTimeField]` / `[index.ts:EnTimeField]` Class extending `FormFieldElement` and registered in `HTMLElementTagNameMap` as `'en-time-field'`.
- `[element.ts:EnTimeField.properties]` / `[element.ts:EnTimeField.constructor]` Reactive properties: `locale` (`'en-US'`), `hourCycle` (`hour-cycle`, `'auto'|'12'|'24'`), `precision` (`TimePrecision`, `'minute'`), `step` (`Number`, `60`), `min`, `max`, `wrap` (`Boolean`, reflected), `readOnly` (`readonly`, `Boolean`, reflected), `autocomplete`, `formatLabel` (`format-label`), `invalidLabel` (`invalid-label`), `configurationLabel` (`configuration-label`).
- `[element.ts:EnTimeField.cancelEdit]` / `[element.ts:EnTimeField.commit]` / `[element.ts:EnTimeField.stepUp]` / `[element.ts:EnTimeField.stepDown]` Public methods.
- `[element.ts:EnTimeField]` Protected `FormFieldElement` overrides: `visibleError`, `describedBy`, `submissionValue`, `validateAcceptedValue()`, `canCommitValue()`, `reconcile()`, `willUpdate()`, `updated()`, `renderControl()`, `render()`.
- `[element.ts:EnTimeField.input]` / `[element.ts:EnTimeField.commit]` / `[element.ts:EnTimeField.move]` Dispatched events: `en-input` (`DraftInputEvent` via `dispatchDraftInput`) and `en-change` (`FieldChangeEvent` via inherited `requestValue`).

## Invariants
- `[element.ts:EnTimeField.submissionValue]` / `[element.ts:EnTimeField.commit]` Invalid draft text remains visible and is never rounded; `submissionValue` returns `null` while `dirty` is true or `acceptedError()` is non-empty.
- `[element.ts:EnTimeField.canCommitValue]` Permits commits only when `!isDisabled && !readOnly && !acceptedError(value)`.
- `[element.ts:EnTimeField.reconcile]` Authoritative value writes (`seenRevision !== valueRevision`) clear `dirty` and `draftError`; active `dirty` or `composing` states prevent overwriting draft.
- `[element.ts:EnTimeField.move]` Stepping preserves smaller time segments while remaining on the configured step grid (`unit / gcd(unit, step) * step`), wraps across `86400s` only when `wrap` is true, and aborts if out of `[0, 86400)` or rejected by `acceptedError()`.
- `[element.ts:EnTimeField.keydown]` / `[element.ts:EnTimeField.commit]` / `[element.ts:EnTimeField.move]` Ignores keys during composition; `commit()` and `move()` no-op when `disabled`, `readOnly`, or `composing`.
- `[element.ts:EnTimeField.updated]` Pre-hydration edits in the server-rendered input are adopted once on first `updated()` only if `control.value !== control.defaultValue && seenRevision === valueRevision`.

## Side Effects
- `[element.ts:EnTimeField.input]` Dispatches `en-input` via `dispatchDraftInput()` on native input events.
- `[element.ts:EnTimeField.commit]` / `[element.ts:EnTimeField.move]` / `[element.ts:EnTimeField.cancelEdit]` / `[element.ts:EnTimeField.input]` Proposes canonical value updates via `requestValue()` (`'change'`, `'increment'`, `'decrement'`) and synchronizes form validity via `syncForm()`.
- `[element.ts:EnTimeField.reconcile]` / `[element.ts:EnTimeField.move]` Directly mutates `controlNode.value` in `reconcile()` and calls `input.setSelectionRange()` on segment stepping when focused.
- `[element.ts:EnTimeField.keydown]` Calls `event.preventDefault()` for `Escape`, `Enter`, and unmodified `ArrowUp`/`ArrowDown`.

## Verification
- Run: `npm run test:fast`
