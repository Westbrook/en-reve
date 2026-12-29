# Checkbox (`en-checkbox`)

> A form-associated checkbox. Application writes are silent; canceling en-change restores the native control without moving focus.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/checkbox/](/en-reve/components/checkbox/)
- **Explicit registration**: `import '@en-reve/elements/define/checkbox.js';`
- **Class import (pure, registers nothing)**: `import { EnCheckbox } from '@en-reve/elements/checkbox.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/checkbox.js';
```

```html
<en-checkbox id="demo-target" label="Include accessible alt-text metadata" checked></en-checkbox>
```

## When to Use

- Delivering a form-associated checkbox. Application writes are silent; canceling en-change restores the native control without moving focus. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `checked` | `boolean` | — | Property: defaultChecked | Reset default, reflected synchronously to the checked attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Property: description | Supporting text associated with the native input. |
| `disabled` | `boolean` | `false` | Property: disabled | Disable interaction and omit the field from form data. |
| `error` | `string` | — | Property: error | Application-supplied error; sets custom validity until explicitly cleared. |
| `indeterminate` | `boolean` | — | Property: indeterminate | A visual/accessible mixed state. An accepted user change clears it. |
| `label` | `string` | `''` | Property: label | Plain-text label fallback when no label content is slotted. |
| `name` | `string` | `''` | Property: name | The form entry name. |
| `required` | `boolean` | `false` | Property: required | Require checked state for native form validation. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `''` | Property: validationText | Localized required-constraint message; does not itself invalidate the control. |
| `value` | `string` | `'on'` | Property: value | Submitted value while checked; defaults to on. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `checked` | `boolean` | — | JavaScript property | Current checked state; user changes are tentative during en-change. The checked attribute defines the reset default. |
| `defaultChecked` | `boolean` | — | Attribute: checked | Reset default, reflected synchronously to the checked attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text associated with the native input. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Disable interaction and omit the field from form data. |
| `error` | `string` | — | Attribute: error | Application-supplied error; sets custom validity until explicitly cleared. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `indeterminate` | `boolean` | — | Attribute: indeterminate | A visual/accessible mixed state. An accepted user change clears it. |
| `label` | `string` | `''` | Attribute: label | Plain-text label fallback when no label content is slotted. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | The form entry name. |
| `required` | `boolean` | `false` | Attribute: required; Reflects to attribute | Require checked state for native form validation. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `''` | Attribute: validation-text | Localized required-constraint message; does not itself invalidate the control. |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `string` | `'on'` | Attribute: value | Submitted value while checked; defaults to on. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<boolean>` | Tentative, cancelable change; the property and form data expose the proposed state during dispatch. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | The visible label. Use plain text or phrasing content. |
| `description` | Supporting text; falls back to the description attribute/property. |
| `label` | Preferred visible label; falls back to the default slot and then the label attribute. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | The native checkbox. |
| `::part(control-invalid)` | Native control while associated application or reported constraint feedback is visible. |
| `::part(description)` | Supporting text. |
| `::part(error)` | Associated application or constraint validation feedback. |
| `::part(field)` | The outer field. |
| `::part(label)` | The associated label. |
| `::part(label-text)` | Label content referenced by the native control; plain labels may be visually omitted with display:none. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-checkbox-press-duration` | — | checkbox held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-checkbox-pressed-border-color` | — | checkbox held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-checkbox-pressed-offset` | — | checkbox held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-checkbox-pressed-scale` | — | checkbox held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-checkbox-pressed-shadow` | — | checkbox held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-checkbox-release-duration` | — | checkbox held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-choice-label-color` | — | Optional visible label text color and fallback for label state hooks; descriptions and errors keep their own paint. |
| `--en-choice-label-disabled-color` | — | Optional disabled label color; native fieldset and group disabling take precedence over enabled states. |
| `--en-choice-label-focus-color` | — | Optional label color while the native input is focus-visible; ordinary focus does not activate it. |
| `--en-choice-label-hover-color` | — | Optional enabled label hover color. |
| `--en-choice-label-pressed-color` | — | Optional enabled control or associated label held color. |
| `--en-choice-size` | — | Optional family presentation; see the customization registry. |
| `--en-color-action` | — | Selected control color. |
| `--en-size-target-touch` | — | Minimum pointer target. |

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
