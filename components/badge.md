# Badge (`en-badge`)

> A compact, noninteractive status label. State must be conveyed in its text.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/badge/](/en-reve/components/badge/)
- **Explicit registration**: `import '@en-reve/elements/define/badge.js';`
- **Class import (pure, registers nothing)**: `import { EnBadge } from '@en-reve/elements/badge.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/badge.js';
```

```html
<div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center">
  <en-badge id="demo-target" variant="accent">v0.1.0</en-badge>
  <en-badge variant="success">Qualified</en-badge>
  <en-badge variant="warning">Draft</en-badge>
  <en-badge variant="danger">Blocked</en-badge>
</div>
```

## When to Use

- Delivering a compact, noninteractive status label. State must be conveyed in its text. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `variant` | `'neutral' \| 'accent' \| 'success' \| 'warning' \| 'danger'` | `'neutral'` | Property: variant | Semantic color treatment; does not change its accessibility role. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `variant` | `'neutral' \| 'accent' \| 'success' \| 'warning' \| 'danger'` | `'neutral'` | Attribute: variant; Reflects to attribute | Semantic color treatment; does not change its accessibility role. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Default status text, used when no named label is supplied. |
| `label` | The status text. |
| `prefix` | Optional indicator. Content is exposed to assistive technology; authors must hide decorative content with aria-hidden="true" and supply alternatives for meaningful images. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The badge surface. |
| `::part(label)` | The status label container. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-badge-background` | — | Badge fill. |
| `--en-badge-color` | — | Badge text color. |
| `--en-badge-radius` | — | Badge corner radius. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
