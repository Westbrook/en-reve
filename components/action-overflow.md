# Action Overflow (`en-action-overflow`)

> Width-driven actions with an ordinary disclosure, retaining native Tab navigation.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/action-overflow/](/en-reve/components/action-overflow/)
- **Explicit registration**: `import '@en-reve/elements/define/action-overflow.js';`
- **Class import (pure, registers nothing)**: `import { EnActionOverflow } from '@en-reve/elements/action-overflow.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/action-overflow.js';

const el = document.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'download', label: 'Download SVG' },
    { value: 'share', label: 'Copy share link' },
    { value: 'duplicate', label: 'Duplicate layer' },
    { value: 'archive', label: 'Move to archive' },
  ];
}
```

```html
<en-action-overflow id="demo-target" label="Asset actions" style="inline-size:min(100%,24rem)"></en-action-overflow>
```

## When to Use

- Delivering width-driven actions with an ordinary disclosure, retaining native Tab navigation. with built-in theme token inheritance and SSR/DSD hydration parity.
- Composing accessible creative and collaborative interfaces without coupling to internal shadow markup.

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
| `label` | `string` | `'Actions'` | Property: label | — |
| `more-label` | `string` | `'More actions'` | Property: moreLabel | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `items` | `readonly OverflowAction[]` | `[]` | JavaScript property | — |
| `label` | `string` | `'Actions'` | Attribute: label | — |
| `moreLabel` | `string` | `'More actions'` | Attribute: more-label | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ActionDetail<string>>` | Action intent, with action equal to the stable item value. |

## Slots

_None._

## CSS Parts

_None._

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
