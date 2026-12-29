# QR Code (`en-qr-code`)

> Deterministic, theme-aware ISO/IEC 18004 QR code graphic with accessible labeling and optional caption slot.
Renders a single crisp SVG path with zero external runtime dependencies and full SSR parity.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/qr-code/](/en-reve/components/qr-code/)
- **Explicit registration**: `import '@en-reve/elements/define/qr-code.js';`
- **Class import (pure, registers nothing)**: `import { EnQrCode } from '@en-reve/elements/qr-code.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/qr-code.js';
```

```html
<en-qr-code id="demo-target" value="https://westbrook.github.io/en-reve/components/qr-code/" label="QR code for En Reve QR Code documentation">Scan to open this component page</en-qr-code>
```

## When to Use

- Delivering deterministic, theme-aware ISO/IEC 18004 QR code graphic with accessible labeling and optional caption slot.
Renders a single crisp SVG path with zero external runtime dependencies and full SSR parity. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `error-correction` | `QrErrorCorrection` | `'M'` | Property: errorCorrection | Error correction level: L (~7%), M (~15%, default), Q (~25%), or H (~30%). |
| `label` | `string` | `''` | Property: label | Accessible label for the rendered QR image; defaults to "QR code" when value is non-empty. |
| `quiet-zone` | `number` | `4` | Property: quietZone | Quiet zone margin in modules around the symbol (0–8; default 4 per ISO/IEC 18004). |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | `''` | Property: value | UTF-8 string payload to encode (versions 1–10). Empty renders no graphic. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `errorCorrection` | `QrErrorCorrection` | `'M'` | Attribute: error-correction; Reflects to attribute | Error correction level: L (~7%), M (~15%, default), Q (~25%), or H (~30%). |
| `label` | `string` | `''` | Attribute: label | Accessible label for the rendered QR image; defaults to "QR code" when value is non-empty. |
| `quietZone` | `number` | `4` | Attribute: quiet-zone | Quiet zone margin in modules around the symbol (0–8; default 4 per ISO/IEC 18004). |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | `''` | Attribute: value | UTF-8 string payload to encode (versions 1–10). Empty renders no graphic. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Optional visible caption or accessible fallback link/text beneath the code. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Outer figure wrapper. |
| `::part(caption)` | Optional caption container. |
| `::part(svg)` | Accessible SVG graphic carrying `role="img"` and `aria-label`. |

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
