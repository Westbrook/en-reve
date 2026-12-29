# Card (`en-card`)

> A composable content surface. Consumers supply headings and document semantics.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/card/](/en-reve/components/card/)
- **Explicit registration**: `import '@en-reve/elements/define/card.js';`, `import '@en-reve/elements/define/badge.js';`, `import '@en-reve/elements/define/button.js';`
- **Class import (pure, registers nothing)**: `import { EnCard } from '@en-reve/elements/card.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/card.js';
import '@en-reve/elements/define/badge.js';
import '@en-reve/elements/define/button.js';
```

```html
<en-card id="demo-target" style="inline-size:min(100%,24rem)">
  <div slot="header" style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem">
    <strong>Editorial Spec</strong>
    <en-badge variant="accent">Ready</en-badge>
  </div>
  <p style="margin:0">Token-driven container supporting header, body, and footer slots with zero empty-row layout gaps.</p>
  <div slot="footer" style="display:flex;gap:0.5rem;justify-content:flex-end">
    <en-button variant="secondary" size="small">Inspect</en-button>
    <en-button variant="primary" size="small">Publish</en-button>
  </div>
</en-card>
```

## When to Use

- Delivering a composable content surface. Consumers supply headings and document semantics. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Main content, including any interactive elements. |
| `footer` | Optional supporting content or actions. |
| `header` | Optional heading or introductory content. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The card surface. |
| `::part(content)` | Main content region. |
| `::part(footer)` | Footer region. |
| `::part(header)` | Header region. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-canvas-background` | — | Optional theme-boundary atmospheric or graphic canvas backdrop; full themes reset to initial. |
| `--en-card-background` | — | Card fill falling back to the shared surface background. |
| `--en-card-shadow` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-surface-background` | — | Surface fill. |
| `--en-surface-border-color` | — | Surface border color. |
| `--en-surface-color` | — | Surface text color. |
| `--en-surface-padding` | — | Content inset. |
| `--en-surface-radius` | — | Surface corner radius. |
| `--en-surface-shadow` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
