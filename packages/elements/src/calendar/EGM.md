# Calendar

## Overview
Implements `EnCalendar` (`en-calendar`), a single-date and inclusive date-range calendar grid supporting Gregorian and Buddhist calendars, locale formatting, min/max/step/unavailable constraints, roving keyboard navigation, and cancelable `en-change` / `en-action` events.

## Interface
- `[index.ts:EnCalendar]` Re-exports `EnCalendar`.
- `[element.ts:EnCalendar]` Custom element class (`en-calendar`, extends `EnElement`) with properties `selection` (`'single' | 'range'`, reflected), `rangeValue` (`DateRange`, property-only), `unavailableDate` (`UnavailableDate | undefined`, property-only), `deferRangeCommit` (`boolean`, property-only), `step` (`number`, default `1`), `stepBase` (attr `'step-base'`, default `'1970-01-01'`), `value` (ISO string, `noAccessor`), `month`, `today`, `min`, `max`, `locale` (default `'en'`), `calendar` (default `'gregory'`), `calendarLabel` (`'calendar-label'`), `unsupportedLabel` (`'unsupported-label'`), `firstDayOfWeek` (`'first-day-of-week'`, default `0`), `label`, `previousLabel` (`'previous-label'`), `nextLabel` (`'next-label'`), and `disabled` (`boolean`, reflected).
- `[element.ts:EnCalendar.draftRange]` Getter returning the current draft/accepted `DateRange`.
- `[element.ts:EnCalendar.setRangeDraft]` Sets an uncommitted range draft without modifying `rangeValue`.
- `[element.ts:EnCalendar.invalidateAvailability]` Clears `availabilityCache` and `dayAvailability` caches and requests an update.
- `[element.ts:EnCalendar.cancelRange]` Reverts `rangeDraft` to `rangeValue`, updates `rangeMessage`, and dispatches `en-action` (`'range-draft'`).
- `[element.ts:EnCalendar.focus]` Focuses the current roving-tabindex day button (`button[data-date][tabindex="0"]`).
- `[element.ts:HTMLElementTagNameMap]` Declares global tag mapping `'en-calendar': EnCalendar`.

## Invariants
- `[element.ts:EnCalendar.value]` Author writes coerce via `String(value ?? '')`, increment `revision`, and update silently without emitting `en-change`.
- `[element.ts:EnCalendar.rangeValue]` Ignores invalid ranges (`!dateRange(value)`); valid writes update `acceptedRange` and `rangeDraft`, increment `rangeRevision`, and clear preview/`rangeMessage` silently.
- `[element.ts:EnCalendar.allowed]` A date is selectable only if `!disabled`, parseable, supported by the calendar adapter, within `[min, max]`, aligned to `step` from `min || stepBase`, and not excluded by `unavailableDate`.
- `[element.ts:EnCalendar.weekStart]` Clamps `firstDayOfWeek` to integers `0..6`, defaulting to `0`.
- `[element.ts:EnCalendar.choose]` Single-date selection checks `allowed(next)` in `canCommit` and only emits `en-action` (`'confirm'`) when outcome is `'committed'` or `'unchanged'` and `this.value === value && this.allowed(value)`.
- `[element.ts:EnCalendar.chooseRange]` Rejects ranges failing `rangeError(next)`; when `deferRangeCommit` is true, stores draft and dispatches `en-action` (`'range-draft'`) without committing `rangeValue`.
- `[element.ts:EnCalendar.render]` When `!adapter` (unsupported calendar/locale), renders only `<div part="configuration" role="status">` and no date grid.
- `[element.ts:EnCalendar.keydown]` Arrow/Page/Home/End navigation changes focus/month without selecting, mirrors `ArrowLeft`/`ArrowRight` in RTL, and `Escape` in range mode cancels the range draft.

## Side Effects
- `[element.ts:EnCalendar.choose]` Dispatches cancelable `en-change` (`reason: 'date'`) via `dispatchChange` and non-cancelable `en-action` (`action: 'confirm'`) via `dispatchAction`.
- `[element.ts:EnCalendar.chooseRange]` Dispatches `en-action` (`action: 'range-draft'`) via `dispatchAction` or cancelable `en-change` (`reason: 'range'`) via `dispatchChange`.
- `[element.ts:EnCalendar.cancelRange]` Dispatches `en-action` (`action: 'range-draft'`) via `dispatchAction`.
- `[element.ts:EnCalendar.updated]` When `pendingFocus` is set and element has client rects, focuses the active day (`preventScroll: true`) and scrolls `.en-calendar` horizontally via `surface.scrollBy({ left: delta, behavior: 'instant' })` if overflowing.
- `[element.ts:EnCalendar.unavailableDate]` Setter and `invalidateAvailability` clear internal `availabilityCache` and `dayAvailability` maps.

## Verification
- Run: `npm run test:fast`
