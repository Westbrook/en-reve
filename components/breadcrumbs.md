# Breadcrumbs (`en-breadcrumbs`)

> A named breadcrumb landmark over original native light-DOM anchors and labels.
Native children own URLs, rich content, handlers and explicit aria-current.
The component owns stable ordered-list wrappers and decorative separators.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/breadcrumbs/](/en-reve/components/breadcrumbs/)
- **Explicit registration**: `import '@en-reve/elements/define/breadcrumbs.js';`
- **Class import (pure, registers nothing)**: `import { EnBreadcrumbs } from '@en-reve/elements/breadcrumbs.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/breadcrumbs.js';
```

```html
<en-breadcrumbs id="demo-target" label="Location">
  <a href="#workspace">Workspace</a>
  <a href="#themes">Themes</a>
  <span aria-current="page">Observatory</span>
</en-breadcrumbs>
```

## When to Use

- Delivering a named breadcrumb landmark over original native light-DOM anchors and labels.
Native children own URLs, rich content, handlers and explicit aria-current.
The component owns stable ordered-list wrappers and decorative separators. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `label` | `string` | `'Breadcrumbs'` | Property: label | Accessible name of the internal breadcrumb landmark. Supply a contextual, localized name. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `label` | `string` | `'Breadcrumbs'` | Attribute: label | Accessible name of the internal breadcrumb landmark. Supply a contextual, localized name. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Direct native a and noninteractive span children in ancestor-to-current order; author no slot attributes. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The named native navigation landmark. |
| `::part(item)` | One stable path wrapper, including its decorative separator. |
| `::part(list)` | The ordered path list. |
| `::part(separator)` | A decorative separator hidden from accessibility APIs. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-navigation-active-color` | — | Current or hovered link and plain-label color. |
| `--en-navigation-color` | — | Ordinary path link color. |
| `--en-navigation-gap` | — | Space between path entries and separators. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
