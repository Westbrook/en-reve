# Toggle Group (`en-toggle-group`)

> Named persistent actions with single or multiple selection and roving focus.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/toggle-group/](/en-reve/components/toggle-group/)
- **Explicit registration**: `import '@en-reve/elements/define/toggle-group.js';`
- **Class import (pure, registers nothing)**: `import { EnToggleGroup } from '@en-reve/elements/toggle-group.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/toggle-group.js';

const el = document.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'bold', label: 'Bold' },
    { value: 'italic', label: 'Italic' },
    { value: 'code', label: 'Code' },
  ];
}
```

```html
<en-toggle-group id="demo-target" label="Text formatting" joined value='["bold"]'></en-toggle-group>
```

## When to Use

- Delivering named persistent actions with single or multiple selection and roving focus. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `Tab` | Enters the group on the selected (or first enabled) option as a single Tab stop. |
| `ArrowRight / ArrowDown` | Moves focus and selection to the next enabled option (wraps cleanly). |
| `ArrowLeft / ArrowUp` | Moves focus and selection to the previous enabled option. |
| `Space` | Toggles or commits the focused option via cancelable en-change. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `allow-empty` | `boolean` | `true` | Property: allowEmpty | — |
| `description` | `string` | `''` | Property: description | — |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `error` | `string` | `''` | Property: error | — |
| `joined` | `boolean` | `false` | Property: joined | Join adjacent surfaces with shared separators and only outer corners. |
| `label` | `string` | `''` | Property: label | — |
| `multiple` | `boolean` | `false` | Property: multiple | Allow selecting more than one toggle option at once. |
| `name` | `string` | `''` | Property: name | — |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Property: orientation | Axis for layout and arrow-key navigation. |
| `readonly` | `boolean` | `false` | Property: readOnly | — |
| `required` | `boolean` | `false` | Property: required | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `'Choose an option.'` | Property: validationText | — |
| `value` | `readonly string[]` | — | Property: defaultValue | JSON value attribute supplies the reset default; live values never reflect. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `allowEmpty` | `boolean` | `true` | Attribute: allow-empty | — |
| `defaultValue` | `readonly string[]` | — | Attribute: value | JSON value attribute supplies the reset default; live values never reflect. |
| `description` | `string` | `''` | Attribute: description | — |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `error` | `string` | `''` | Attribute: error | — |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `items` | `readonly ToggleItem[]` | `[]` | JavaScript property | Toggle options; icon adds a decorative glyph without changing the label. |
| `joined` | `boolean` | `false` | Attribute: joined; Reflects to attribute | Join adjacent surfaces with shared separators and only outer corners. |
| `label` | `string` | `''` | Attribute: label | — |
| `multiple` | `boolean` | `false` | Attribute: multiple | Allow selecting more than one toggle option at once. |
| `name` | `string` | `''` | Attribute: name | — |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Attribute: orientation; Reflects to attribute | Axis for layout and arrow-key navigation. |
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
| (default) | Direct en-choice-option children for plain-text toggle options. |
| `description` | Supporting content; replaces the description attribute/property fallback. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(description)` | Group supporting content. |
| `::part(field)` | Group layout. |
| `::part(option)` | Complete native toggle surface. |
| `::part(option-icon)` | Decorative icon host inside a toggle label. |
| `::part(options)` | Named action group. |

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
