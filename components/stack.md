# Stack (`en-stack`)

> A logical-direction layout primitive that preserves DOM reading order.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/stack/](/en-reve/components/stack/)
- **Explicit registration**: `import '@en-reve/elements/define/stack.js';`, `import '@en-reve/elements/define/badge.js';`
- **Class import (pure, registers nothing)**: `import { EnStack } from '@en-reve/elements/stack.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/stack.js';
import '@en-reve/elements/define/badge.js';
```

```html
<en-stack id="demo-target" gap="medium">
  <en-badge variant="accent">Layer 01 · Tokens</en-badge>
  <en-badge variant="success">Layer 02 · Styles</en-badge>
  <en-badge>Layer 03 · Elements</en-badge>
</en-stack>
```

## When to Use

- Delivering a logical-direction layout primitive that preserves DOM reading order. with built-in theme token inheritance and SSR/DSD hydration parity.
- Composing accessible creative and collaborative interfaces without coupling to internal shadow markup.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Lighter Native CSS Option (`@en-reve/styles/content.css`)

For pure prose callouts, blockquotes, and vertical rhythm inside article documents without custom element hydration, pair @en-reve/styles/typography.css and content.css.

```html
import '@en-reve/tokens/default.css';
import '@en-reve/styles/typography.css';
import '@en-reve/styles/content.css';
```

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
| `align` | `'start' \| 'center' \| 'end' \| 'stretch'` | `'stretch'` | Property: align | — |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | Property: direction | — |
| `gap` | `'small' \| 'medium' \| 'large'` | `'medium'` | Property: gap | — |
| `justify` | `'start' \| 'center' \| 'end' \| 'between'` | `'start'` | Property: justify | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `wrap` | `boolean` | `false` | Property: wrap | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch'` | `'stretch'` | Attribute: align; Reflects to attribute | — |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | Attribute: direction; Reflects to attribute | — |
| `gap` | `'small' \| 'medium' \| 'large'` | `'medium'` | Attribute: gap; Reflects to attribute | — |
| `justify` | `'start' \| 'center' \| 'end' \| 'between'` | `'start'` | Attribute: justify; Reflects to attribute | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `wrap` | `boolean` | `false` | Attribute: wrap; Reflects to attribute | — |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Items to arrange. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The layout container. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-stack-gap` | — | Space between items. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
