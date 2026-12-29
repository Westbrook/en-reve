# Query Builder (`en-query-builder`)

> Structured filter editing with an explicit draft/apply/cancel boundary.
No arbitrary expression evaluation or remote filtering is performed.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/query-builder/](/en-reve/components/query-builder/)
- **Explicit registration**: `import '@en-reve/elements/define/query-builder.js';`
- **Class import (pure, registers nothing)**: `import { EnQueryBuilder } from '@en-reve/elements/query-builder.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/query-builder.js';

const el = document.querySelector('#demo-target');
if (el && 'fields' in el) {
  el.fields = [
    { value: 'status', label: 'Status', type: 'text' },
    { value: 'lcpMs', label: 'Cold LCP (ms)', type: 'number' },
  ];
  el.value = {
    match: 'all',
    clauses: [{ id: 'c1', field: 'status', operator: 'equals', value: 'verified' }],
  };
}
```

```html
<en-query-builder id="demo-target" label="Filter assets" style="inline-size:min(100%,30rem)"></en-query-builder>
```

## When to Use

- Delivering structured filter editing with an explicit draft/apply/cancel boundary.
No arbitrary expression evaluation or remote filtering is performed. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `label` | `string` | `'Filter conditions'` | Property: label | — |
| `readonly` | `boolean` | `false` | Property: readOnly | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Attribute: disabled | — |
| `draft` | `Query` | — | JavaScript property; Read only | — |
| `fields` | `readonly QueryField[]` | `[]` | JavaScript property | — |
| `label` | `string` | `'Filter conditions'` | Attribute: label | — |
| `readOnly` | `boolean` | `false` | Attribute: readonly | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `Query` | — | JavaScript property | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<Query>` | Tentative committed query, reason apply. |

## Slots

_None._

## CSS Parts

_None._

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the clause value inputs and select control frames; invalid, disabled and forced colors take precedence. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the clause value inputs and select control frames on hover-capable devices. |

## Methods

| Method | Description |
| --- | --- |
| `apply` | — |
| `attachShadow` | — |
| `cancel` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
