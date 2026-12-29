# Avatar (`en-avatar`)

> An identity image with an initials fallback. Omit name for a decorative avatar.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/avatar/](/en-reve/components/avatar/)
- **Explicit registration**: `import '@en-reve/elements/define/avatar.js';`
- **Class import (pure, registers nothing)**: `import { EnAvatar } from '@en-reve/elements/avatar.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/avatar.js';
```

```html
<div style="display:flex;gap:0.6rem;align-items:center">
  <en-avatar id="demo-target" name="Ada Lovelace" initials="AL"></en-avatar>
  <en-avatar name="Grace Hopper" initials="GH" size="small"></en-avatar>
  <en-avatar name="Alan Turing" initials="AT" size="large"></en-avatar>
</div>
```

## When to Use

- Delivering an identity image with an initials fallback. Omit name for a decorative avatar. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `initials` | `string` | `''` | Property: initials | Optional initials override, useful for scripts with different naming conventions. |
| `name` | `string` | `''` | Property: name | Accessible identity. An empty name makes the avatar decorative. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `src` | `string` | `''` | Property: src | Optional image URL. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `initials` | `string` | `''` | Attribute: initials | Optional initials override, useful for scripts with different naming conventions. |
| `name` | `string` | `''` | Attribute: name | Accessible identity. An empty name makes the avatar decorative. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `src` | `string` | `''` | Attribute: src | Optional image URL. |

## Events

_None._

## Slots

_None._

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The image frame. |
| `::part(fallback)` | The initials shown when no image is available. |
| `::part(image)` | The loaded image. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-avatar-radius` | — | Avatar corner radius. |
| `--en-avatar-size` | — | Avatar size. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
