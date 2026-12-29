# Radio Group (`en-radio-group`)

> Single selection with one tab stop and wrapping arrow/Home/End navigation across slotted radio shadows.
The group's value owns the children's checked state; the group is the form entry.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/radio-group/](/en-reve/components/radio-group/)
- **Explicit registration**: `import '@en-reve/elements/define/radio-group.js';`, `import '@en-reve/elements/define/radio.js';`
- **Class import (pure, registers nothing)**: `import { EnRadioGroup } from '@en-reve/elements/radio-group.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/radio-group.js';
import '@en-reve/elements/define/radio.js';
```

```html
<en-radio-group id="demo-target" label="Color profile" value="p3">
  <en-radio value="srgb" label="sRGB (Standard web)"></en-radio>
  <en-radio value="p3" label="Display P3 (Wide gamut)"></en-radio>
  <en-radio value="cmyk" label="CMYK Proof"></en-radio>
</en-radio-group>
```

## When to Use

- Delivering single selection with one tab stop and wrapping arrow/Home/End navigation across slotted radio shadows.
The group's value owns the children's checked state; the group is the form entry. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Lighter Native CSS Option (`@en-reve/styles/radio.css`)

For plain HTML forms that do not need custom-element roving state or cancelable en-change transactions, native <fieldset> + <input type="radio"> inputs can consume @en-reve/styles/radio.css.

```html
import '@en-reve/tokens/default.css';
import '@en-reve/styles/radio.css';

// <fieldset><legend>Profile</legend><label><input class="en-radio" type="radio" name="p" value="srgb"> sRGB</label></fieldset>
```

## Anatomy & Child Registration

- **Semantic owner**: Form-Associated Custom Element (ElementInternals) with synchronous cancelable en-change staging/rollback and cross-shadow ARIA label forwarding.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/radio.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/radio.js`

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab` | Enters the group on the selected (or first enabled) option as a single Tab stop. |
| `ArrowRight / ArrowDown` | Moves focus and selection to the next enabled option (wraps cleanly). |
| `ArrowLeft / ArrowUp` | Moves focus and selection to the previous enabled option. |
| `Space` | Toggles or commits the focused option via cancelable en-change. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `description` | `string` | `''` | Property: description | Supporting text associated with the radiogroup. |
| `disabled` | `boolean` | `false` | Property: disabled | Disable every owned radio and omit this group from form data. |
| `error` | `string` | — | Property: error | Application-supplied error; sets custom validity until explicitly cleared. |
| `label` | `string` | `''` | Property: label | The visible and accessible group label. |
| `name` | `string` | `''` | Property: name | The form entry name; individual grouped radios do not submit. |
| `orientation` | `'horizontal' \| 'vertical'` | `'vertical'` | Property: orientation | Visual arrangement. Both arrow axes navigate; horizontal arrows respect direction. |
| `required` | `boolean` | `false` | Property: required | Require a value corresponding to a child radio. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `'Please select an option.'` | Property: validationText | Localizable message used when a required group is empty. |
| `value` | `string` | — | Property: defaultValue | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `defaultValue` | `string` | — | Attribute: value | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text associated with the radiogroup. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Disable every owned radio and omit this group from form data. |
| `error` | `string` | — | Attribute: error | Application-supplied error; sets custom validity until explicitly cleared. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `label` | `string` | `''` | Attribute: label | The visible and accessible group label. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | The form entry name; individual grouped radios do not submit. |
| `orientation` | `'horizontal' \| 'vertical'` | `'vertical'` | Attribute: orientation | Visual arrangement. Both arrow axes navigate; horizontal arrows respect direction. |
| `required` | `boolean` | `false` | Attribute: required; Reflects to attribute | Require a value corresponding to a child radio. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `'Please select an option.'` | Attribute: validation-text | Localizable message used when a required group is empty. |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `string` | — | JavaScript property | Selected child value, or an empty string for no selection. Silent on author writes. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<string>` | Tentative, cancelable change; the property and form data expose the proposed state during dispatch. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Direct en-radio children with unique nonempty values. |
| `description` | Supporting text; falls back to the description attribute/property. |
| `label` | Visible group label, falling back to the label attribute. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(description)` | Supporting text. |
| `::part(error)` | Associated application or constraint validation feedback. |
| `::part(field)` | The outer group field. |
| `::part(label)` | The group label. |
| `::part(options)` | The radiogroup and option layout. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-space-rows` | — | Gap between options. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `checkValidity` | — |
| `focus` | — |
| `reportValidity` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
