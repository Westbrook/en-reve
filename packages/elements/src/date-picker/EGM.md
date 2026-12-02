# Date Picker

## Overview
Implements the `en-date-picker` custom element (`EnDatePicker`), extending `EnDateInput` with a responsive `en-dialog` + `en-calendar` picker supporting single-date and range selection, non-Gregorian display calendars (e.g. Buddhist), availability validation, and optional deferred calendar loading/registration.

## Interface
- `[index.ts:EnDatePicker]` Re-exported custom element class for `<en-date-picker>`.
- `[element.ts:EnDatePicker]` Class extending `EnDateInput` with properties `selection` (`'single' | 'range'`), `calendarLoading` (`calendar-loading`, `'eager' | 'deferred'`), `loadingLabel`, `loadErrorLabel`, `loadRetryErrorLabel`, `rangeValue`, `defaultRangeValue`, `startName`, `endName`, `unavailableDate`, `applyLabel`, `cancelLabel`, `clearLabel`, `startLabel`, `endLabel`, `calendar`, `calendarLabel`, `unsupportedLabel`, `editLabel`, `locale`, `today`, `firstDayOfWeek`, `pickerLabel`, `closeLabel`, `previousLabel`, `nextLabel`; public methods `preparePicker(options?)`, `showPicker()`, `hidePicker()`, `invalidateAvailability()`, `clearRange()`, `focus(options?)`, and lifecycle overrides `connectedCallback`, `disconnectedCallback`, `adoptedCallback`, `formDisabledCallback`, `formResetCallback`, `formStateRestoreCallback`; fires cancelable `en-change`.

## Invariants
- `[element.ts:EnDatePicker.calendarLoading]` Must be configured before first update (`if (this.hasUpdated) throw new Error(...)`) and cannot be `'deferred'` when `selection === 'range'` (throws `RangeError`).
- `[element.ts:EnDatePicker.selection]` Throws `RangeError` if set to `'range'` while `calendarLoading === 'deferred'`.
- `[element.ts:EnDatePicker.pickerRegistry]` Throws `Error` if `getRenderCreationRegistry()` returns nullish.
- `[element.ts:EnDatePicker.#assertCalendarConstruction]` Throws `Error` when attempting deferred calendar construction for a source-realm picker inside another document's global registry (unless definition conflicts exist, which fall through to the permanent registration-error path).
- `[element.ts:EnDatePicker.showPicker]` Concurrent deferred opens share `pendingOpen.promise`; opening aborts silently without showing the dialog if canceled, disconnected, adopted to another document, disabled/readOnly, or if active focus moved from `origin`; registration errors are cached in `featureRegistrationError` and rethrown on future attempts.
- `[element.ts:EnDatePicker.defaultRangeValue]` Ignores invalid ranges (`!dateRange(value)`) and updates `rangeValue` only while `!rangeDirty`.
- `[element.ts:EnDatePicker.rangeValue]` Ignores invalid ranges, marks `rangeDirty = true`, increments `rangeRevision`, clears `rangeError`, and syncs form/calendar state.
- `[element.ts:EnDatePicker.submissionValue]` In range mode, returns `null` if either endpoint is missing or `validateRange` returns an error; otherwise returns `FormData` populated for non-empty `startName`/`endName`.
- `[element.ts:EnDatePicker.editRange]` Clears `end` when editing `start` produces `pair.start > pair.end`.
- `[element.ts:EnDatePicker.canCommitValue]` Rejects when `isDisabled || readOnly`; during a calendar confirmation (`calendarTransaction`), also enforces `parseDate`, `dateInRange(date, min, max)`, and cloned `<input type="date">` constraint validity.
- `[element.ts:EnDatePicker.updated]` Closes an open dialog whenever `isDisabled || readOnly` becomes true.

## Side Effects
- `[element.ts:EnDatePicker.preparePicker]` Dynamically fetches/evaluates the deferred calendar module via `loadDatePickerCalendar(options)`.
- `[element.ts:EnDatePicker.showPicker]` Loads deferred calendar definitions via `loadDatePickerCalendar`, registers them into the render registry via `registerDefinitions(registry, definitions)`, opens `en-dialog` via `dialog.show()`, and focuses `en-calendar` via `calendar.focus()`.
- `[element.ts:EnDatePicker.calendarLoading]` Adds/removes a host `keydown` listener (`pendingKeydown`) when connected to cancel pending deferred opens on `Escape` (also managed in `connectedCallback` and `disconnectedCallback`).
- `[element.ts:EnDatePicker.cancelOpen]` Aborts `pendingOpen.abort` on disconnect, adoption, form disable, `willUpdate` when disabled/readOnly, `formResetCallback`, and `hidePicker`.
- `[element.ts:EnDatePicker.showEagerPicker]` Syncs `en-calendar` properties, calls `dialog.show()`, and focuses `en-calendar`.
- `[element.ts:EnDatePicker.hidePicker]` Cancels pending opens, resets/cancels `en-calendar` range state, and calls `dialog.hide()`.
- `[element.ts:EnDatePicker.focus]` In range mode, delegates focus to `#picker-trigger` inside `renderRoot`.
- `[element.ts:EnDatePicker.formDisabledCallback]` Schedules `queueMicrotask(() => this.requestUpdate())` when re-enabled to refresh the nested trigger.
- `[element.ts:EnDatePicker.dialogChanged]` Stops propagation (and prevents default for unmounted deferred openings), cancels range on close, syncs calendar on open, and schedules a microtask to focus `en-calendar`.
- `[element.ts:EnDatePicker.confirm]` Stops propagation of `en-action`, dispatches single-date change via `requestValue(proposed, 'calendar')`, syncs `en-calendar.value`, and hides the picker if committed.
- `[element.ts:EnDatePicker.applyRange]` Dispatches cancelable `en-change` (`reason: 'range'`) via `dispatchChange` and syncs form state via `syncForm()`.
- `[element.ts:EnDatePicker.clearRange]` Dispatches cancelable `en-change` (`reason: 'clear'`) via `dispatchChange`, updates `en-calendar.rangeValue`, syncs form state, and hides the picker.
- `[element.ts:EnDatePicker.updated]` Sets `dialog.open = false` when disabled/readOnly and calls `trigger?.requestUpdate()` on `#picker-trigger`.

## Verification
- Run: `npm run test:fast`
