# Skeleton (`en-skeleton`)

> A decorative loading placeholder. The surrounding region owns loading status.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/skeleton/](/en-reve/components/skeleton/)
- **Explicit registration**: `import '@en-reve/elements/define/skeleton.js';`
- **Class import (pure, registers nothing)**: `import { EnSkeleton } from '@en-reve/elements/skeleton.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/skeleton.js';
```

```html
<en-skeleton id="demo-target" style="block-size:4.5rem;inline-size:min(100%,20rem)"></en-skeleton>
```

## When to Use

- Reserving the outer geometry of an asynchronous region with one calm placeholder block to prevent layout shift.

## When Not to Use

- Stacking dozens of faux text-line skeletons that flicker on fast connections — use one skeleton matching the container box, or render SSR HTML directly.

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
| `shape` | `'text' \| 'circle' \| 'rectangle'` | `'text'` | Property: shape | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `shape` | `'text' \| 'circle' \| 'rectangle'` | `'text'` | Attribute: shape; Reflects to attribute | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

_None._

## Slots

_None._

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The placeholder surface. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-skeleton-color` | — | Placeholder color. |
| `--en-skeleton-size` | — | Placeholder block size. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
