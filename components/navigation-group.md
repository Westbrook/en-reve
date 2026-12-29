# Navigation Group (`en-navigation-group`)

> An independently expandable group of authored navigation links.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/navigation-group/](/en-reve/components/navigation-group/)
- **Explicit registration**: `import '@en-reve/elements/define/navigation-group.js';`, `import '@en-reve/elements/define/navigation.js';`
- **Class import (pure, registers nothing)**: `import { EnNavigationGroup } from '@en-reve/elements/navigation-group.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/navigation-group.js';
import '@en-reve/elements/define/navigation.js';
```

```html
<en-navigation label="Project sidebar" layout="sidebar" style="inline-size:min(100%,18rem)">
  <en-navigation-group id="demo-target" label="Foundations" open>
    <a href="#tokens" aria-current="page">Design tokens</a>
    <a href="#themes">Theme pairs</a>
  </en-navigation-group>
  <en-navigation-group label="Verification">
    <a href="#a11y">Accessibility</a>
  </en-navigation-group>
</en-navigation>
```

## When to Use

- Delivering an independently expandable group of authored navigation links. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `label` | `string` | `'Sections'` | Property: label | Localized group name. Author a separate anchor for a group destination. |
| `open` | `boolean` | `false` | Property: open | Expanded state. Server authors should open ancestors of the current link. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `label` | `string` | `'Sections'` | Attribute: label | Localized group name. Author a separate anchor for a group destination. |
| `open` | `boolean` | `false` | Attribute: open; Reflects to attribute | Expanded state. Server authors should open ancestors of the current link. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('./navigation/disclosure.js').DisclosureChangeEvent` | Cancelable tentative user or API disclosure proposal. |
| `en-toggle` | `import('./navigation/disclosure.js').DisclosureToggleEvent` | Noncancelable terminal state notification: Accepted user or API disclosure change, with detail.open. Property writes are silent. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Native anchors and nested en-navigation-group elements. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Native details disclosure. |
| `::part(content)` | Indented child links and groups. |
| `::part(control)` | Native summary; expansion never navigates. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-navigation-indent` | — | Nested group indentation. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `requestOpen` | Propose expansion with en-change and return its outcome. Property writes remain silent; completion is semantic, not visual. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
