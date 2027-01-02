# OTP Field (`en-otp-field`)

> One real input for an OTP, retaining paste, autofill, selection and leading zeros.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/otp-field/](/en-reve/components/otp-field/)
- **Explicit registration**: `import '@en-reve/elements/define/otp-field.js';`
- **Class import (pure, registers nothing)**: `import { EnOtpField } from '@en-reve/elements/otp-field.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/otp-field.js';
```

```html
<en-otp-field id="demo-target" label="Verification code" length="6"></en-otp-field>
```

## When to Use

- Delivering one real input for an OTP, retaining paste, autofill, selection and leading zeros. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `autocomplete` | `string` | `'one-time-code'` | Property: autocomplete | Native autocomplete purpose, such as email or current-password. |
| `description` | `string` | `''` | Property: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `error` | `string` | — | Property: error | Application-supplied error; sets custom validity until cleared. |
| `inputmode` | `string` | `'numeric'` | Property: inputMode | — |
| `label` | `string` | `''` | Property: label | Fallback visible label when no content is assigned to the label slot. |
| `length` | `number` | `6` | Property: length | Expected digit count, bounded to 1–12. |
| `name` | `string` | `''` | Property: name | Successful form control name. |
| `placeholder` | `string` | `''` | Property: placeholder | — |
| `readonly` | `boolean` | `false` | Property: readOnly | Preserve focus and text selection while preventing edits. |
| `required` | `boolean` | `false` | Property: required | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `''` | Property: validationText | Localized constraint-message override; text alone never invalidates a control. |
| `value` | `string` | — | Property: defaultValue | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `autocomplete` | `string` | `'one-time-code'` | Attribute: autocomplete | Native autocomplete purpose, such as email or current-password. |
| `defaultValue` | `string` | — | Attribute: value | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `error` | `string` | — | Attribute: error | Application-supplied error; sets custom validity until cleared. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `inputMode` | `string` | `'numeric'` | Attribute: inputmode | — |
| `label` | `string` | `''` | Attribute: label | Fallback visible label when no content is assigned to the label slot. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `length` | `number` | `6` | Attribute: length | Expected digit count, bounded to 1–12. |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | Successful form control name. |
| `placeholder` | `string` | `''` | Attribute: placeholder | — |
| `readOnly` | `boolean` | `false` | Attribute: readonly; Reflects to attribute | Preserve focus and text selection while preventing edits. |
| `required` | `boolean` | `false` | Attribute: required; Reflects to attribute | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `''` | Attribute: validation-text | Localized constraint-message override; text alone never invalidates a control. |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `string` | — | JavaScript property | Accepted string value. Assigning even the same value explicitly reconciles a different draft. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('../events.js').FieldChangeEvent` | Cancelable tentative string value. |

## Slots

| Slot | Description |
| --- | --- |
| `description` | Supporting text; falls back to the description attribute/property. |
| `label` | Visible field label; falls back to label. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | Native single-value OTP input; visual cells are CSS decoration. |
| `::part(field)` | — |
| `::part(focus-frame)` | — |
| `::part(label)` | — |

## CSS Custom Properties

_None._

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `blur` | — |
| `checkValidity` | — |
| `focus` | — |
| `reportValidity` | — |
| `select` | Select editable text using native selection behavior where the input type supports it. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
