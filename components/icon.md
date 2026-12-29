# Icon (`en-icon`)

> A small built-in icon set. Decorative by default; provide label for meaningful images.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/icon/](/en-reve/components/icon/)
- **Explicit registration**: `import '@en-reve/elements/define/icon.js';`
- **Class import (pure, registers nothing)**: `import { EnIcon } from '@en-reve/elements/icon.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/icon.js';
```

```html
<div style="display:flex;gap:0.85rem;align-items:center">
  <en-icon id="demo-target" name="check" label="Verified"></en-icon>
  <en-icon name="search" label="Search"></en-icon>
  <en-icon name="close" label="Close"></en-icon>
  <en-icon name="plus" label="Add"></en-icon>
  <en-icon name="minus" label="Remove"></en-icon>
</div>
```

## When to Use

- Delivering a small built-in icon set. Decorative by default; provide label for meaningful images. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `label` | `string` | `''` | Property: label | Localized accessible text. Empty means decorative. |
| `name` | `IconName` | `'info'` | Property: name | Identifier of a built-in, trusted SVG template. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `label` | `string` | `''` | Attribute: label | Localized accessible text. Empty means decorative. |
| `name` | `IconName` | `'info'` | Attribute: name | Identifier of a built-in, trusted SVG template. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

_None._

## Slots

_None._

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The SVG icon. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-icon-size` | — | Icon dimensions. |
| `--en-size-icon-stroke` | — | Icon stroke weight in SVG user units. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
