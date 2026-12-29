# Selection Collection (`en-selection-collection`)

> Finite keyed selection with independently focusable item and bulk actions.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/selection-collection/](/en-reve/components/selection-collection/)
- **Explicit registration**: `import '@en-reve/elements/define/selection-collection.js';`, `import '@en-reve/elements/define/button.js';`
- **Class import (pure, registers nothing)**: `import { EnSelectionCollection } from '@en-reve/elements/selection-collection.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/selection-collection.js';
import '@en-reve/elements/define/button.js';

const el = document.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'cover', label: '01 · Issue Cover (SVG)' },
    { value: 'colophon', label: '02 · Colophon & Grid' },
    { value: 'specimen', label: '03 · Type Specimen' },
  ];
}
```

```html
<en-selection-collection id="demo-target" label="Exportable artboards" value='["cover"]' style="inline-size:min(100%,28rem)">
  <en-button slot="actions" variant="secondary" size="small">Export selected</en-button>
</en-selection-collection>
```

## When to Use

- Delivering finite keyed selection with independently focusable item and bulk actions. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<readonly string[]>` | Tentative selected keys. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Named actions-KEY slots provide each item's independent links/buttons. |
| `actions` | Bulk actions; read .value when invoked. |
| `description` | Supporting content; replaces the description attribute/property fallback. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(actions)` | Wrapping bulk-action row, including the selection status. |
| `::part(description)` | Group supporting content. |
| `::part(status)` | Live selected-item count. |

## CSS Custom Properties

_None._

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
