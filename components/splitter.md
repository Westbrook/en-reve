# Splitter (`en-splitter`)

> A focusable resize separator. value/min/max use percentages of the primary pane.
Arrow keys change value by step; Shift uses ten steps; Home/End reach bounds.
Dragging begins only on this handle. The handle's parent defines the resize extent.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/splitter/](/en-reve/components/splitter/)
- **Explicit registration**: `import '@en-reve/elements/define/splitter.js';`
- **Class import (pure, registers nothing)**: `import { EnSplitter } from '@en-reve/elements/splitter.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/splitter.js';
```

```html
<div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:stretch;min-block-size:7rem;inline-size:min(100%,26rem);border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)">
  <div style="padding:0.85rem;font-size:0.86rem">Inspector</div>
  <en-splitter id="demo-target" label="Resize inspector pane" min="20" max="80" value="50"></en-splitter>
  <div style="padding:0.85rem;font-size:0.86rem">Preview</div>
</div>
```

## When to Use

- Delivering a focusable resize separator. value/min/max use percentages of the primary pane.
Arrow keys change value by step; Shift uses ten steps; Home/End reach bounds.
Dragging begins only on this handle. The handle's parent defines the resize extent. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `ArrowRight / ArrowUp` | Increments value by one step (respects RTL inline direction on horizontal sliders/splitters). |
| `ArrowLeft / ArrowDown` | Decrements value by one step. |
| `PageUp / PageDown` | Adjusts value by a larger coarse increment. |
| `Home / End` | Jumps directly to minimum or maximum bound. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `label` | `string` | `'Resize panels'` | Property: label | — |
| `max` | `number` | `90` | Property: max | — |
| `min` | `number` | `10` | Property: min | — |
| `orientation` | `'horizontal' \| 'vertical'` | `'vertical'` | Property: orientation | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `1` | Property: step | — |
| `value` | `number` | — | Property: value | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `label` | `string` | `'Resize panels'` | Attribute: label | — |
| `max` | `number` | `90` | Attribute: max | — |
| `min` | `number` | `10` | Attribute: min | — |
| `orientation` | `'horizontal' \| 'vertical'` | `'vertical'` | Attribute: orientation; Reflects to attribute | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `1` | Attribute: step | — |
| `value` | `number` | — | Attribute: value; Reflects to attribute | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ChangeDetail<number>>` | Cancelable tentative size percentage; cancellation restores the previous size unless superseded. |

## Slots

_None._

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Resize handle surface. |
| `::part(grip)` | Visible grip. |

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
