# Calendar (`en-calendar`)

> A single-date calendar with Gregorian or modern Buddhist presentation; navigation changes focus without selecting.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/calendar/](/en-reve/components/calendar/)
- **Explicit registration**: `import '@en-reve/elements/define/calendar.js';`
- **Class import (pure, registers nothing)**: `import { EnCalendar } from '@en-reve/elements/calendar.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/calendar.js';
```

```html
<en-calendar id="demo-target" label="Release date" value="2026-12-25"></en-calendar>
```

## When to Use

- Delivering a single-date calendar with Gregorian or modern Buddhist presentation; navigation changes focus without selecting. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `ArrowLeft / ArrowRight` | Moves focus by one day. |
| `ArrowUp / ArrowDown` | Moves focus by one week (7 days). |
| `PageUp / PageDown` | Moves focus to previous or next month. |
| `Enter / Space` | Selects the focused date via cancelable en-change. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `calendar` | `string` | `'gregory'` | Property: calendar | Display calendar: gregory (default) or buddhist (ISO 1941 onward). Values remain ISO. |
| `calendar-label` | `string` | `''` | Property: calendarLabel | Override the visible calendar and era name, for application translation. |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `first-day-of-week` | `number` | `0` | Property: firstDayOfWeek | First weekday: Sunday=0 through Saturday=6. |
| `label` | `string` | `'Choose date'` | Property: label | — |
| `locale` | `string` | `'en'` | Property: locale | BCP47 locale for month, weekday and date labels. |
| `max` | `string` | `''` | Property: max | Inclusive ISO maximum date. |
| `min` | `string` | `''` | Property: min | Inclusive ISO minimum date. |
| `month` | `string` | `''` | Property: month | ISO date identifying the displayed month. Empty starts at value, today, min or January 1970. |
| `next-label` | `string` | `'Next month'` | Property: nextLabel | — |
| `previous-label` | `string` | `'Previous month'` | Property: previousLabel | — |
| `selection` | `'single' \| 'range'` | `'single'` | Property: selection | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `1` | Property: step | Allowed date increment in days, default 1. |
| `step-base` | `string` | `'1970-01-01'` | Property: stepBase | ISO increment anchor when min is absent; defaults to 1970-01-01. |
| `today` | `string` | `''` | Property: today | Application-supplied ISO current date, preserving deterministic SSR and the user's timezone. |
| `unsupported-label` | `string` | `''` | Property: unsupportedLabel | Override the unsupported-configuration explanation, for application translation. |
| `value` | `string` | — | Property: value | ISO YYYY-MM-DD selection. Author writes are silent. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `calendar` | `string` | `'gregory'` | Attribute: calendar | Display calendar: gregory (default) or buddhist (ISO 1941 onward). Values remain ISO. |
| `calendarLabel` | `string` | `''` | Attribute: calendar-label | Override the visible calendar and era name, for application translation. |
| `deferRangeCommit` | `boolean` | `false` | JavaScript property | Keep completed selections as drafts until an enclosing picker applies them. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `draftRange` | `DateRange` | — | JavaScript property; Read only | — |
| `firstDayOfWeek` | `number` | `0` | Attribute: first-day-of-week | First weekday: Sunday=0 through Saturday=6. |
| `label` | `string` | `'Choose date'` | Attribute: label | — |
| `locale` | `string` | `'en'` | Attribute: locale | BCP47 locale for month, weekday and date labels. |
| `max` | `string` | `''` | Attribute: max | Inclusive ISO maximum date. |
| `min` | `string` | `''` | Attribute: min | Inclusive ISO minimum date. |
| `month` | `string` | `''` | Attribute: month | ISO date identifying the displayed month. Empty starts at value, today, min or January 1970. |
| `nextLabel` | `string` | `'Next month'` | Attribute: next-label | — |
| `previousLabel` | `string` | `'Previous month'` | Attribute: previous-label | — |
| `rangeValue` | `DateRange` | — | JavaScript property | — |
| `selection` | `'single' \| 'range'` | `'single'` | Attribute: selection; Reflects to attribute | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `1` | Attribute: step | Allowed date increment in days, default 1. |
| `stepBase` | `string` | `'1970-01-01'` | Attribute: step-base | ISO increment anchor when min is absent; defaults to 1970-01-01. |
| `today` | `string` | `''` | Attribute: today | Application-supplied ISO current date, preserving deterministic SSR and the user's timezone. |
| `unavailableDate` | `UnavailableDate\|undefined` | — | JavaScript property | — |
| `unsupportedLabel` | `string` | `''` | Attribute: unsupported-label | Override the unsupported-configuration explanation, for application translation. |
| `value` | `string` | — | Attribute: value | ISO YYYY-MM-DD selection. Author writes are silent. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `import('../events.js').CalendarActionEvent` | Noncancelable notification: confirm carries an ISO date; range-draft carries DateRange after the draft changes. |
| `en-change` | `import('../events.js').CalendarChangeEvent` | Cancelable tentative selection: date carries ISO strings; range carries DateRange endpoints. |

## Slots

| Slot | Description |
| --- | --- |
| `next` | Noninteractive next-month icon content. |
| `previous` | Noninteractive previous-month icon content. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Calendar layout. |
| `::part(calendar-label)` | Visible calendar and era identification. |
| `::part(configuration)` | Unsupported calendar message; no date grid is delivered. |
| `::part(day)` | Date action; unavailable dates have aria-disabled. |
| `::part(grid)` | Calendar grid. |
| `::part(header)` | Month navigation layout. |
| `::part(heading)` | Localized month/year and polite announcement. |
| `::part(in-range)` | Dates in the selected inclusive interval. |
| `::part(next)` | Next month action. |
| `::part(preview)` | Potential interval while choosing the end date. |
| `::part(previous)` | Previous month action. |
| `::part(range-band)` | Decorative continuous interval fill behind date buttons. |
| `::part(range-band-end)` | Band cap at the chronological end. |
| `::part(range-band-preview)` | Uncommitted interval band. |
| `::part(range-band-start)` | Band cap at the chronological start. |
| `::part(range-end)` | Draft/accepted range end date. |
| `::part(range-start)` | Draft/accepted range start date. |
| `::part(range-status)` | Polite endpoint, completion and rejection feedback. |
| `::part(selected)` | Selected date action. |
| `::part(today)` | Today date action, when supplied. |
| `::part(weekday)` | Localized weekday heading. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-calendar-day-radius` | — | Date corner radius; defaults to option radius. |
| `--en-calendar-day-size` | — | Preferred square date target size, constrained by the column width; shared target minimum remains enforced. |
| `--en-calendar-gap` | — | Calendar cell gap. |
| `--en-calendar-hover-opacity` | — | Hover tint strength from zero to one; default 0.10. Set zero only when supplying distinct state fills. |
| `--en-calendar-inline-size` | — | Preferred calendar width, capped by the available space; defaults to 22rem. |
| `--en-calendar-press-duration` | — | calendar held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-calendar-pressed-offset` | — | calendar held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-calendar-pressed-opacity` | — | Pressed tint strength from zero to one; default 0.16. |
| `--en-calendar-pressed-scale` | — | calendar held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-calendar-pressed-shadow` | — | calendar held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-calendar-range-background` | — | Inclusive interval fill. |
| `--en-calendar-range-endpoint-background` | — | Optional endpoint fill override; transparent by default to share the interval band. |
| `--en-calendar-range-preview-background` | — | Uncommitted interval preview fill. |
| `--en-calendar-release-duration` | — | calendar held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-option-background` | — | Broad single-date paint; explicit state hooks refine it. |
| `--en-option-color` | — | Broad single-date foreground. |
| `--en-option-disabled-background` | — | Disabled single-date background; range painting retains its specialized contract. |
| `--en-option-disabled-color` | — | Disabled single-date color; range painting retains its specialized contract. |
| `--en-option-font-weight` | — | Single-date weight. |
| `--en-option-hover-background` | — | Hover single-date background; range painting retains its specialized contract. |
| `--en-option-hover-color` | — | Hover single-date color; range painting retains its specialized contract. |
| `--en-option-pressed-background` | — | Pressed single-date background; range painting retains its specialized contract. |
| `--en-option-pressed-color` | — | Pressed single-date color; range painting retains its specialized contract. |
| `--en-option-rest-background` | — | Rest single-date background; range painting retains its specialized contract. |
| `--en-option-rest-color` | — | Rest single-date color; range painting retains its specialized contract. |
| `--en-option-selected-background` | — | Selected single-date background; range painting retains its specialized contract. |
| `--en-option-selected-color` | — | Selected single-date color; range painting retains its specialized contract. |
| `--en-option-selected-font-weight` | — | Selected single-date weight. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `cancelRange` | — |
| `focus` | Focus the calendar's current day without changing selection. |
| `invalidateAvailability` | Revalidate after mutating state captured by unavailableDate. Replacing the predicate also invalidates it. |
| `setRangeDraft` | Set an uncommitted draft for composed range controls; accepted rangeValue stays unchanged. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
