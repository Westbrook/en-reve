# Checkbox Group (`en-checkbox-group`)

> Aggregate native checkbox choices, repeated form entries and reset defaults.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/checkbox-group/](/en-reve/components/checkbox-group/)
- **Explicit registration**: `import '@en-reve/elements/define/checkbox-group.js';`, `import '@en-reve/elements/define/choice-option.js';`
- **Class import (pure, registers nothing)**: `import { EnCheckboxGroup } from '@en-reve/elements/checkbox-group.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/checkbox-group.js';
import '@en-reve/elements/define/choice-option.js';
```

```html
<en-checkbox-group id="demo-target" label="Export targets" value='["svg"]'>
  <en-choice-option value="svg">Vector SVG</en-choice-option>
  <en-choice-option value="png">2× Raster PNG</en-choice-option>
  <en-choice-option value="pdf">Print PDF</en-choice-option>
</en-checkbox-group>
```

## When to Use

- Delivering aggregate native checkbox choices, repeated form entries and reset defaults. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Form-Associated Custom Element (ElementInternals) with synchronous cancelable en-change staging/rollback and cross-shadow ARIA label forwarding.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/choice-option.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/choice-option.js`

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `allow-empty` | `boolean` | `true` | Property: allowEmpty | — |
| `cards` | `boolean` | `false` | Property: cards | Render each checkbox choice as a whole-card surface. |
| `description` | `string` | `''` | Property: description | — |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `error` | `string` | `''` | Property: error | — |
| `label` | `string` | `''` | Property: label | — |
| `name` | `string` | `''` | Property: name | — |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Property: orientation | Axis along which checkbox options are arranged. |
| `readonly` | `boolean` | `false` | Property: readOnly | — |
| `required` | `boolean` | `false` | Property: required | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `'Choose an option.'` | Property: validationText | — |
| `value` | `readonly string[]` | — | Property: defaultValue | JSON value attribute supplies the reset default; live values never reflect. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `allowEmpty` | `boolean` | `true` | Attribute: allow-empty | — |
| `cards` | `boolean` | `false` | Attribute: cards; Reflects to attribute | Render each checkbox choice as a whole-card surface. |
| `defaultValue` | `readonly string[]` | — | Attribute: value | JSON value attribute supplies the reset default; live values never reflect. |
| `description` | `string` | `''` | Attribute: description | — |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `error` | `string` | `''` | Attribute: error | — |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `items` | `readonly ChoiceItem[]` | `[]` | JavaScript property | — |
| `label` | `string` | `''` | Attribute: label | — |
| `name` | `string` | `''` | Attribute: name | — |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Attribute: orientation; Reflects to attribute | Axis along which checkbox options are arranged. |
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
| (default) | Direct en-choice-option children with noninteractive rich labels and descriptions. |
| `description` | Supporting content; replaces the description attribute/property fallback. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(description)` | Group supporting content. |
| `::part(field)` | Group layout. |
| `::part(option)` | Checkbox label or whole-card choice. |
| `::part(option-content)` | Visual option content, including projected rich children. |
| `::part(options)` | Named checkbox group. |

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
