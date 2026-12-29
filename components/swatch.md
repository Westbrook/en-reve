# Swatch (`en-swatch`)

> A color-sample button with consumer-owned activation behavior.
Supply a complete localized action name through label or the named label slot.
Token and color inputs affect only the preview; copying and picker behavior
belong to the consumer. Invalid or absent paint does not disable activation.
Defaults to medium sizing; size="inherit" explicitly opts into a parent scope.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/swatch/](/en-reve/components/swatch/)
- **Explicit registration**: `import '@en-reve/elements/define/swatch.js';`
- **Class import (pure, registers nothing)**: `import { EnSwatch } from '@en-reve/elements/swatch.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/swatch.js';
```

```html
<div style="display:flex;gap:0.5rem;align-items:center">
  <en-swatch id="demo-target" color="#2457d6" label="Cobalt accent"></en-swatch>
  <en-swatch color="#d9381e" label="Sleeve vermilion"></en-swatch>
  <en-swatch color="#0d7a5f" label="Editorial emerald"></en-swatch>
</div>
```

## When to Use

- Delivering a color-sample button with consumer-owned activation behavior.
Supply a complete localized action name through label or the named label slot.
Token and color inputs affect only the preview; copying and picker behavior
belong to the consumer. Invalid or absent paint does not disable activation.
Defaults to medium sizing; size="inherit" explicitly opts into a parent scope. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `color` | `string` | `''` | Property: color | CSS color used when token is empty. CSS declarations, escapes, and !important are unsupported. |
| `disabled` | `boolean` | `false` | Property: disabled | Prevents native activation; missing or invalid preview colors do not imply disabled. |
| `label` | `string` | `''` | Property: label | Full localized action name when the named label slot is empty. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `token` | `string` | `''` | Property: token | Canonical --en-* color-token name. A nonempty token takes precedence over color. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `color` | `string` | `''` | Attribute: color | CSS color used when token is empty. CSS declarations, escapes, and !important are unsupported. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Prevents native activation; missing or invalid preview colors do not imply disabled. |
| `label` | `string` | `''` | Attribute: label | Full localized action name when the named label slot is empty. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `token` | `string` | `''` | Attribute: token | Canonical --en-* color-token name. A nonempty token takes precedence over color. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `CustomEvent<{action: 'activate', data: undefined}>` | Cancelable, bubbling, composed activation request; canceling also prevents the originating click's default action. |

## Slots

| Slot | Description |
| --- | --- |
| `label` | Visually hidden action name; falls back to the label attribute. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(color)` | Decorative color fill; only this fill preserves true color in forced colors. |
| `::part(control)` | Native sample button with keyboard, focus, and disabled semantics. |
| `::part(label)` | Visually hidden action name. |
| `::part(sample)` | Sample frame; the same control surface, with a system-color border in forced colors. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-swatch-size` | — | Default sample dimensions; falls back to the shared sized swatch token. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | Moves focus to the native sample button. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
