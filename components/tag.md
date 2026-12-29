# Tag (`en-tag`)

> A removable label; the collection owner handles removal and subsequent focus.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/tag/](/en-reve/components/tag/)
- **Explicit registration**: `import '@en-reve/elements/define/tag.js';`
- **Class import (pure, registers nothing)**: `import { EnTag } from '@en-reve/elements/tag.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/tag.js';
```

```html
<div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center">
  <en-tag id="demo-target" label="Design tokens" removable></en-tag>
  <en-tag label="WCAG AA"></en-tag>
  <en-tag label="SSR / DSD"></en-tag>
</div>
```

## When to Use

- Delivering a removable label; the collection owner handles removal and subsequent focus. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `label` | `string` | `''` | Property: label | — |
| `removable` | `boolean` | `false` | Property: removable | — |
| `remove-label` | `string` | `'Remove'` | Property: removeLabel | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | `''` | Property: value | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Attribute: disabled | — |
| `label` | `string` | `''` | Attribute: label | — |
| `removable` | `boolean` | `false` | Attribute: removable | — |
| `removeLabel` | `string` | `'Remove'` | Attribute: remove-label | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | `''` | Attribute: value | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ActionDetail<'remove', {value:string}>>` | Cancelable remove intent with the tag value. Does not remove itself. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Noninteractive tag text. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | — |
| `::part(remove)` | — |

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
