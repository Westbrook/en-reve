# Time Field (`en-time-field`)

> Localized wall-time entry with canonical local values, independent of dates and timezones.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/time-field/](/en-reve/components/time-field/)
- **Explicit registration**: `import '@en-reve/elements/define/time-field.js';`
- **Class import (pure, registers nothing)**: `import { EnTimeField } from '@en-reve/elements/time-field.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/time-field.js';
```

```html
<en-time-field id="demo-target" label="Review call" value="14:30"></en-time-field>
```

## When to Use

- Delivering localized wall-time entry with canonical local values, independent of dates and timezones. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Native text/numeric <input> or <textarea> owned by EditingController (preserving live drafts, cursor selection, and IME composition) + ElementInternals Form-Associated Custom Element (FACE) + shadowRootOptions.referenceTarget = "control".
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Standard text & IME keys` | Managed natively via EditingController; active IME composition is never clobbered by reactive updates. |
| `Enter / Blur` | Commits tentative edits via synchronous cancelable en-change. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `autocomplete` | `string` | `''` | Property: autocomplete | — |
| `configuration-label` | `string` | `'Time format is unavailable. Check locale and hour-cycle.'` | Property: configurationLabel | — |
| `description` | `string` | `''` | Property: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `error` | `string` | `''` | Property: error | Application-supplied error; sets custom validity until cleared. |
| `format-label` | `string` | `'Example'` | Property: formatLabel | — |
| `hour-cycle` | `'auto'\|'12'\|'24'` | `'auto'` | Property: hourCycle | auto follows locale; 12 or 24 selects a display cycle without changing the value. |
| `invalid-label` | `string` | `'Enter a valid time in the displayed format.'` | Property: invalidLabel | — |
| `label` | `string` | `''` | Property: label | Fallback visible label when no content is assigned to the label slot. |
| `locale` | `string` | `'en-US'` | Property: locale | Explicit locale, shared by SSR and client. |
| `max` | `string` | `''` | Property: max | — |
| `min` | `string` | `''` | Property: min | — |
| `name` | `string` | `''` | Property: name | Successful form control name. |
| `placeholder` | `string` | `''` | Property: placeholder | — |
| `precision` | `TimePrecision` | `'minute'` | Property: precision | — |
| `readonly` | `boolean` | `false` | Property: readOnly | — |
| `required` | `boolean` | `false` | Property: required | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `60` | Property: step | Positive whole seconds; minute precision requires a multiple of 60. |
| `validation-text` | `string` | `''` | Property: validationText | Localized constraint-message override; text alone never invalidates a control. |
| `value` | `string` | — | Property: defaultValue | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `wrap` | `boolean` | `false` | Property: wrap | Permit min > max as an interval across midnight. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `autocomplete` | `string` | `''` | Attribute: autocomplete | — |
| `configurationLabel` | `string` | `'Time format is unavailable. Check locale and hour-cycle.'` | Attribute: configuration-label | — |
| `defaultValue` | `string` | — | Attribute: value | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `error` | `string` | `''` | Attribute: error | Application-supplied error; sets custom validity until cleared. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `formatLabel` | `string` | `'Example'` | Attribute: format-label | — |
| `hourCycle` | `'auto'\|'12'\|'24'` | `'auto'` | Attribute: hour-cycle | auto follows locale; 12 or 24 selects a display cycle without changing the value. |
| `invalidLabel` | `string` | `'Enter a valid time in the displayed format.'` | Attribute: invalid-label | — |
| `label` | `string` | `''` | Attribute: label | Fallback visible label when no content is assigned to the label slot. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `locale` | `string` | `'en-US'` | Attribute: locale | Explicit locale, shared by SSR and client. |
| `max` | `string` | `''` | Attribute: max | — |
| `min` | `string` | `''` | Attribute: min | — |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | Successful form control name. |
| `placeholder` | `string` | `''` | Attribute: placeholder | — |
| `precision` | `TimePrecision` | `'minute'` | Attribute: precision | — |
| `readOnly` | `boolean` | `false` | Attribute: readonly; Reflects to attribute | — |
| `required` | `boolean` | `false` | Attribute: required; Reflects to attribute | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `60` | Attribute: step | Positive whole seconds; minute precision requires a multiple of 60. |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `''` | Attribute: validation-text | Localized constraint-message override; text alone never invalidates a control. |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `string` | — | JavaScript property | Accepted string value. Assigning even the same value explicitly reconciles a different draft. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |
| `wrap` | `boolean` | `false` | Attribute: wrap; Reflects to attribute | Permit min > max as an interval across midnight. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('../events.js').FieldChangeEvent` | Cancelable canonical time change on blur, Enter or stepping; author writes take precedence. |
| `en-input` | `import('../events.js').DraftInputEvent` | Raw localized draft and composition state; does not change accepted form data. |

## Slots

| Slot | Description |
| --- | --- |
| `description` | Supporting text; falls back to description. |
| `label` | Visible label; falls back to label. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | Native text editor for localized time. |
| `::part(description)` | Supporting text. |
| `::part(error)` | Validation feedback. |
| `::part(field)` | Field layout. |
| `::part(focus-frame)` | Shared input focus frame. |
| `::part(format-hint)` | Example of the current localized format. |
| `::part(label)` | Visible label. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-control-background` | — | Shared field background. |
| `--en-control-radius` | — | Shared field corner radius. |
| `--en-input-background` | — | Editor fill, refining the shared control background. |
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the localized time editor frame; invalid, disabled and forced colors take precedence. |
| `--en-input-color` | — | Editor foreground, refining the shared control color. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the localized time editor frame on hover-capable devices. |
| `--en-input-inline-padding` | — | Editor inline padding, refining shared control padding. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `blur` | — |
| `cancelEdit` | Discard uncommitted text and restore the accepted time. |
| `checkValidity` | — |
| `commit` | Commit a valid draft; invalid text stays visible and is never rounded. |
| `focus` | — |
| `reportValidity` | — |
| `stepDown` | Retreat by one configured step. |
| `stepUp` | Advance by one configured step, without crossing a bound or rounding invalid text. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
