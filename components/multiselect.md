# Multiselect (`en-multiselect`)

> Searchable multi-value field. Query is independent from selected form values.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/multiselect/](/en-reve/components/multiselect/)
- **Explicit registration**: `import '@en-reve/elements/define/multiselect.js';`
- **Class import (pure, registers nothing)**: `import { EnMultiselect } from '@en-reve/elements/multiselect.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/multiselect.js';

const el = document.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'web', label: 'Web' },
    { value: 'ios', label: 'iOS' },
    { value: 'android', label: 'Android' },
    { value: 'desktop', label: 'Desktop' },
  ];
  el.value = ['web'];
}
```

```html
<en-multiselect id="demo-target" label="Target platforms" style="inline-size:min(100%,22rem)"></en-multiselect>
```

## When to Use

- Choosing one (or multiple) values from a finite option set inside forms or compact toolbars.
- Standardized form participation with required validation and cancelable en-change transactions.

## When Not to Use

- 2–3 short mutually visible choices where seeing all options immediately reduces clicks — prefer <en-radio-group> or <en-segmented-control>.
- Triggering imperative commands (like Export or Delete) — use <en-menu> instead of a select dropdown.

## Anatomy & Child Registration

- **Semantic owner**: Form-Associated Custom Element (ElementInternals) with synchronous cancelable en-change staging/rollback and cross-shadow ARIA label forwarding.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Enter / Space / ArrowDown` | Opens the option list or focuses the active option. |
| `ArrowDown / ArrowUp` | Navigates options in the popup list. |
| `Enter` | Commits the highlighted option and dispatches cancelable en-change. |
| `Escape` | Closes the popup list while keeping the previously accepted value. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `allow-empty` | `boolean` | `true` | Property: allowEmpty | — |
| `cards` | `boolean` | `false` | Property: cards | — |
| `description` | `string` | `''` | Property: description | — |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `error` | `string` | `''` | Property: error | — |
| `label` | `string` | `''` | Property: label | — |
| `multiple` | `boolean` | `true` | Property: multiple | — |
| `name` | `string` | `''` | Property: name | — |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Property: orientation | — |
| `readonly` | `boolean` | `false` | Property: readOnly | — |
| `required` | `boolean` | `false` | Property: required | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `'Choose an option.'` | Property: validationText | — |
| `value` | `readonly string[]` | — | Property: defaultValue | JSON value attribute supplies the reset default; live values never reflect. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `allowEmpty` | `boolean` | `true` | Attribute: allow-empty | — |
| `cards` | `boolean` | `false` | Attribute: cards; Reflects to attribute | — |
| `defaultValue` | `readonly string[]` | — | Attribute: value | JSON value attribute supplies the reset default; live values never reflect. |
| `description` | `string` | `''` | Attribute: description | — |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `error` | `string` | `''` | Attribute: error | — |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `items` | `readonly ChoiceItem[]` | `[]` | JavaScript property | — |
| `label` | `string` | `''` | Attribute: label | — |
| `multiple` | `boolean` | `true` | Attribute: multiple | — |
| `name` | `string` | `''` | Attribute: name | — |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Attribute: orientation; Reflects to attribute | — |
| `readOnly` | `boolean` | `false` | Attribute: readonly; Reflects to attribute | — |
| `required` | `boolean` | `false` | Attribute: required | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `'Choose an option.'` | Attribute: validation-text | — |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `readonly string[]` | — | JavaScript property | Ordered unique keys. Values are copied; mutate by assigning a new array. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<readonly string[]>` | Tentative selected keys; cancelable. |

## Slots

| Slot | Description |
| --- | --- |
| `description` | Supporting content; replaces the description attribute/property fallback. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(description)` | Group supporting content. |
| `::part(field)` | Field layout. |
| `::part(option)` | Selectable option surface. |
| `::part(options)` | Multiselect listbox. |
| `::part(tags)` | Selected values and independently named removal buttons. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the query input frame; invalid, disabled and forced colors take precedence. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the query input frame on hover-capable devices. |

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
