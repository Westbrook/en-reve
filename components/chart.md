# Chart (`en-chart`)

> Renderer-neutral chart host with independently operable legend and data table.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/chart/](/en-reve/components/chart/)
- **Explicit registration**: `import '@en-reve/elements/define/chart.js';`
- **Class import (pure, registers nothing)**: `import { EnChart } from '@en-reve/elements/chart.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/chart.js';

const el = document.querySelector('#demo-target');
if (el && 'data' in el) {
  el.data = [
    { key: 'design', label: 'Design', value: 7 },
    { key: 'tokens', label: 'Tokens', value: 9 },
    { key: 'build', label: 'Build', value: 12 },
  ];
}
```

```html
<en-chart id="demo-target" label="Weekly velocity" summary="Build increased to 12 items this sprint." style="inline-size:min(100%,24rem)"></en-chart>
```

## When to Use

- Delivering renderer-neutral chart host with independently operable legend and data table. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `label` | `string` | `'Chart'` | Property: label | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `summary` | `string` | `''` | Property: summary | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `data` | `readonly ChartDatum[]` | `[]` | JavaScript property | — |
| `hiddenKeys` | `readonly string[]` | — | JavaScript property | — |
| `label` | `string` | `'Chart'` | Attribute: label | — |
| `renderer` | `ChartRenderer` | `barChart` | JavaScript property | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `summary` | `string` | `''` | Attribute: summary | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<readonly string[]>` | Tentative array of hidden datum keys. |

## Slots

_None._

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(legend)` | Native visibility controls. |
| `::part(table)` | Complete textual data, including hidden series. |
| `::part(visual)` | Decorative renderer output. |

## CSS Custom Properties

_None._

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
