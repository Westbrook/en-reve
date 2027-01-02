# Date Picker (`en-date-picker`)

> Native date editing with a themed single-date calendar dialog.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/date-picker/](/en-reve/components/date-picker/)
- **Explicit registration**: `import '@en-reve/elements/define/date-picker.js';`
- **Class import (pure, registers nothing)**: `import { EnDatePicker } from '@en-reve/elements/date-picker.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/date-picker.js';
```

```html
<en-date-picker id="demo-target" label="Milestone target" value="2026-12-25"></en-date-picker>
```

## When to Use

- Delivering native date editing with a themed single-date calendar dialog. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Form-Associated Custom Element (ElementInternals) with synchronous cancelable en-change staging/rollback and cross-shadow ARIA label forwarding.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `apply-label` | `string` | `'Apply range'` | Property: applyLabel | — |
| `autocomplete` | `string` | `''` | Property: autocomplete | Native autocomplete purpose, such as email or current-password. |
| `calendar` | `string` | `'gregory'` | Property: calendar | Display calendar: gregory (default) or modern buddhist. Native input and submitted value remain Gregorian ISO. |
| `calendar-label` | `string` | `''` | Property: calendarLabel | Override the calendar and era identification for translation. |
| `calendar-loading` | `'eager' \| 'deferred'` | — | Property: calendarLoading | Construction-time opt-in. Range mode requires eager calendar delivery. |
| `cancel-label` | `string` | `'Cancel'` | Property: cancelLabel | — |
| `clear-label` | `string` | `'Clear range'` | Property: clearLabel | Localized range-clear action label; removing clear-label restores the English default. |
| `close-label` | `string` | `'Close calendar'` | Property: closeLabel | — |
| `description` | `string` | `''` | Property: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `edit-label` | `string` | `'Edit Gregorian date (ISO YYYY-MM-DD value; input layout follows your browser).'` | Property: editLabel | Explanation of the native Gregorian edit route when using another display calendar. |
| `end-label` | `string` | `'End date'` | Property: endLabel | — |
| `end-name` | `string` | `''` | Property: endName | — |
| `error` | `string` | — | Property: error | Application-supplied error; sets custom validity until cleared. |
| `first-day-of-week` | `number` | `0` | Property: firstDayOfWeek | First weekday: Sunday=0 through Saturday=6. |
| `inputmode` | `string` | `''` | Property: inputMode | — |
| `label` | `string` | `''` | Property: label | Fallback visible label when no content is assigned to the label slot. |
| `load-error-label` | `string` | `'Calendar could not load. Try again, reload the page, or enter a date directly.'` | Property: loadErrorLabel | Localized recovery message; native date editing remains available. |
| `load-retry-error-label` | `string` | `'Calendar retry {attempt} failed. Reload the page or enter a date directly.'` | Property: loadRetryErrorLabel | Localized repeated-failure message. Keep {attempt} so successive retries differ. |
| `loading-label` | `string` | `'Loading calendar…'` | Property: loadingLabel | Localized polite announcement while the optional calendar loads. |
| `locale` | `string` | `'en'` | Property: locale | BCP47 locale for calendar labels; native editing uses browser preferences. |
| `max` | `string` | `''` | Property: max | — |
| `min` | `string` | `''` | Property: min | — |
| `name` | `string` | `''` | Property: name | Successful form control name. |
| `next-label` | `string` | `'Next month'` | Property: nextLabel | — |
| `picker-label` | `string` | `'Choose date'` | Property: pickerLabel | — |
| `placeholder` | `string` | `''` | Property: placeholder | — |
| `previous-label` | `string` | `'Previous month'` | Property: previousLabel | — |
| `readonly` | `boolean` | `false` | Property: readOnly | Preserve focus and text selection while preventing edits. |
| `required` | `boolean` | `false` | Property: required | — |
| `selection` | `'single' \| 'range'` | `'single'` | Property: selection | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `start-label` | `string` | `'Start date'` | Property: startLabel | — |
| `start-name` | `string` | `''` | Property: startName | — |
| `step` | `number` | `1` | Property: step | Allowed date step in days. |
| `today` | `string` | `''` | Property: today | Application-supplied ISO current date for deterministic calendar delivery. |
| `unsupported-label` | `string` | `''` | Property: unsupportedLabel | Override unsupported configuration text. |
| `validation-text` | `string` | `''` | Property: validationText | Localized constraint-message override; text alone never invalidates a control. |
| `value` | `string` | — | Property: defaultValue | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `applyLabel` | `string` | `'Apply range'` | Attribute: apply-label | — |
| `autocomplete` | `string` | `''` | Attribute: autocomplete | Native autocomplete purpose, such as email or current-password. |
| `calendar` | `string` | `'gregory'` | Attribute: calendar | Display calendar: gregory (default) or modern buddhist. Native input and submitted value remain Gregorian ISO. |
| `calendarLabel` | `string` | `''` | Attribute: calendar-label | Override the calendar and era identification for translation. |
| `calendarLoading` | `'eager' \| 'deferred'` | — | Attribute: calendar-loading; Reflects to attribute | Construction-time opt-in. Range mode requires eager calendar delivery. |
| `cancelLabel` | `string` | `'Cancel'` | Attribute: cancel-label | — |
| `clearLabel` | `string` | `'Clear range'` | Attribute: clear-label | Localized range-clear action label; removing clear-label restores the English default. |
| `closeLabel` | `string` | `'Close calendar'` | Attribute: close-label | — |
| `defaultRangeValue` | `DateRange` | — | JavaScript property | Property-only reset default for range mode. Pristine ranges follow default changes. |
| `defaultValue` | `string` | — | Attribute: value | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `editLabel` | `string` | `'Edit Gregorian date (ISO YYYY-MM-DD value; input layout follows your browser).'` | Attribute: edit-label | Explanation of the native Gregorian edit route when using another display calendar. |
| `endLabel` | `string` | `'End date'` | Attribute: end-label | — |
| `endName` | `string` | `''` | Attribute: end-name | — |
| `error` | `string` | — | Attribute: error | Application-supplied error; sets custom validity until cleared. |
| `firstDayOfWeek` | `number` | `0` | Attribute: first-day-of-week | First weekday: Sunday=0 through Saturday=6. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `inputMode` | `string` | `''` | Attribute: inputmode | — |
| `label` | `string` | `''` | Attribute: label | Fallback visible label when no content is assigned to the label slot. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `loadErrorLabel` | `string` | `'Calendar could not load. Try again, reload the page, or enter a date directly.'` | Attribute: load-error-label | Localized recovery message; native date editing remains available. |
| `loadingLabel` | `string` | `'Loading calendar…'` | Attribute: loading-label | Localized polite announcement while the optional calendar loads. |
| `loadRetryErrorLabel` | `string` | `'Calendar retry {attempt} failed. Reload the page or enter a date directly.'` | Attribute: load-retry-error-label | Localized repeated-failure message. Keep {attempt} so successive retries differ. |
| `locale` | `string` | `'en'` | Attribute: locale | BCP47 locale for calendar labels; native editing uses browser preferences. |
| `max` | `string` | `''` | Attribute: max | — |
| `messages` | `DatePickerMessages \| undefined` | — | JavaScript property | Scoped label overrides; missing fields inherit from datePickerMessagesContext, then individual label attributes. |
| `min` | `string` | `''` | Attribute: min | — |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | Successful form control name. |
| `nextLabel` | `string` | `'Next month'` | Attribute: next-label | — |
| `pickerLabel` | `string` | `'Choose date'` | Attribute: picker-label | — |
| `placeholder` | `string` | `''` | Attribute: placeholder | — |
| `previousLabel` | `string` | `'Previous month'` | Attribute: previous-label | — |
| `rangeValue` | `DateRange` | — | JavaScript property | — |
| `readOnly` | `boolean` | `false` | Attribute: readonly; Reflects to attribute | Preserve focus and text selection while preventing edits. |
| `required` | `boolean` | `false` | Attribute: required; Reflects to attribute | — |
| `selection` | `'single' \| 'range'` | `'single'` | Attribute: selection; Reflects to attribute | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `startLabel` | `string` | `'Start date'` | Attribute: start-label | — |
| `startName` | `string` | `''` | Attribute: start-name | — |
| `step` | `number` | `1` | Attribute: step | Allowed date step in days. |
| `today` | `string` | `''` | Attribute: today | Application-supplied ISO current date for deterministic calendar delivery. |
| `unavailableDate` | `UnavailableDate\|undefined` | — | JavaScript property | — |
| `unsupportedLabel` | `string` | `''` | Attribute: unsupported-label | Override unsupported configuration text. |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `''` | Attribute: validation-text | Localized constraint-message override; text alone never invalidates a control. |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `string` | — | JavaScript property | Accepted string value. Assigning even the same value explicitly reconciles a different draft. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('../events.js').DatePickerChangeEvent` | Single cancelable tentative field value; internal calendar and dialog events are encapsulated. |
| `en-input` | `import('../events.js').DraftInputEvent` | Current native editing draft. |

## Slots

| Slot | Description |
| --- | --- |
| `description` | Supporting text; falls back to the description attribute/property. |
| `label` | Visible field label; falls back to label. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(calendar)` | Calendar host. |
| `::part(calendar-day)` | Calendar day controls, forwarded from the calendar. |
| `::part(calendar-in-range)` | Forwarded selected interval. |
| `::part(calendar-preview)` | Forwarded draft interval preview. |
| `::part(calendar-range-band)` | Continuous interval background. |
| `::part(calendar-range-band-end)` | Chronological end cap. |
| `::part(calendar-range-band-preview)` | Uncommitted interval background. |
| `::part(calendar-range-band-start)` | Chronological start cap. |
| `::part(calendar-range-end)` | Forwarded end endpoint. |
| `::part(calendar-range-start)` | Forwarded start endpoint. |
| `::part(calendar-selected)` | Selected date control. |
| `::part(calendar-status)` | Polite loading and recovery message in deferred mode. |
| `::part(calendar-summary)` | Formatted accepted date in the display calendar. |
| `::part(close)` | Dialog dismiss button control. |
| `::part(control)` | Native date input. |
| `::part(description)` | Supporting text. |
| `::part(edit-hint)` | Gregorian native-edit route explanation. |
| `::part(error)` | Validation feedback. |
| `::part(field)` | Field layout. |
| `::part(focus-frame)` | Noninteractive field frame supporting the supplemental focus accent. |
| `::part(label)` | Visible label. |
| `::part(picker-layout)` | Input and calendar trigger layout. |
| `::part(range-actions)` | Clear, Cancel and Apply controls. |
| `::part(range-error)` | Range rejection message. |
| `::part(range-fields)` | Gregorian draft endpoint inputs. |
| `::part(range-summary)` | Formatted accepted pair. |
| `::part(surface)` | Dialog surface. |
| `::part(trigger)` | Calendar trigger button control. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-control-background` | — | Control background. |
| `--en-control-min-size` | — | Minimum control block size. |
| `--en-control-radius` | — | Control corner radius. |
| `--en-duration-focus-enter` | — | Entry duration for supplemental focus decoration; the focus contour appears immediately. |
| `--en-duration-focus-exit` | — | Exit duration for supplemental focus decoration. |
| `--en-ease-focus-enter` | — | Entry easing for supplemental focus decoration. |
| `--en-ease-focus-exit` | — | Exit easing for supplemental focus decoration. |
| `--en-field-gap` | — | Gap between label, control and supporting text. |
| `--en-input-background` | — | Field fill falling back to the shared control background. |
| `--en-input-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-border-width` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the native date input frame; invalid, disabled and forced colors take precedence. |
| `--en-input-color` | — | Field text falling back to the shared control color. |
| `--en-input-focus-accent-color` | — | Color of the optional bottom focus accent on the field frame. |
| `--en-input-focus-accent-width` | — | Thickness of the optional bottom focus accent on the field frame. |
| `--en-input-focus-color` | — | Color of the immediate input-family focus contour. |
| `--en-input-focus-halo-color` | — | Color of the supplemental input-family focus halo. |
| `--en-input-focus-halo-width` | — | Width of the supplemental input-family focus halo. |
| `--en-input-focus-offset` | — | Offset of the immediate input-family focus contour. |
| `--en-input-focus-width` | — | Width of the immediate input-family focus contour. |
| `--en-input-hover-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the native date input frame on hover-capable devices. |
| `--en-input-inline-padding` | — | Text-editor inline padding; takes precedence over shared control-inline-padding. |
| `--en-input-invalid-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-invalid-border-width` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-radius` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `blur` | — |
| `checkValidity` | — |
| `clearRange` | Clear both endpoints through a cancelable atomic change. |
| `focus` | — |
| `hidePicker` | Dismiss the calendar without changing the field. |
| `invalidateAvailability` | — |
| `preparePicker` | Fetch/evaluate the optional feature, without registering or constructing it. |
| `reportValidity` | — |
| `select` | Select editable text using native selection behavior where the input type supports it. |
| `showPicker` | Load/open the calendar and focus its active date. Concurrent calls share work. Canceled or disabled/readonly openings resolve without opening. Load, registration, and unsupported construction-ownership errors reject and leave native editing available. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
