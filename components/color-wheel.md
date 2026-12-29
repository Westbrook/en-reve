# Color Wheel (`en-color-wheel`)

> Standalone hue ring. Changes hue within the accepted encoded RGB space while
retaining saturation, HSV value and alpha. Not a dependency of en-color-picker.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/color-wheel/](/en-reve/components/color-wheel/)
- **Explicit registration**: `import '@en-reve/elements/define/color-wheel.js';`
- **Class import (pure, registers nothing)**: `import { EnColorWheel } from '@en-reve/elements/color-wheel.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/color-wheel.js';
```

```html
<en-color-wheel id="demo-target" label="Accent hue" value="222"></en-color-wheel>
```

## When to Use

- Delivering standalone hue ring. Changes hue within the accepted encoded RGB space while
retaining saturation, HSV value and alpha. Not a dependency of en-color-picker. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Form-Associated Custom Element (ElementInternals) with synchronous cancelable en-change staging/rollback and cross-shadow ARIA label forwarding.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `ArrowRight / ArrowUp` | Increments value by one step (respects RTL inline direction on horizontal sliders/splitters). |
| `ArrowLeft / ArrowDown` | Decrements value by one step. |
| `PageUp / PageDown` | Adjusts value by a larger coarse increment. |
| `Home / End` | Jumps directly to minimum or maximum bound. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Property: disabled | Disable pointer, keyboard and exact input. |
| `hue-label` | `string` | `'Hue'` | Property: hueLabel | Visible and accessible hue label, also used for the exact input. |
| `label` | `string` | `'Color wheel'` | Property: label | Accessible name for the group. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `''` | Property: validationText | Localized exact-hue constraint text; never sets invalidity. Empty uses the default. |
| `value` | `string` | — | Property: value | Accepted literal CSS color; authoritative writes supersede a gesture, including equal-value writes. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `colorValue` | `ColorValue` | — | JavaScript property | Immutable typed view of the same color. Hue edits never convert its space. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Disable pointer, keyboard and exact input. |
| `hueLabel` | `string` | `'Hue'` | Attribute: hue-label | Visible and accessible hue label, also used for the exact input. |
| `label` | `string` | `'Color wheel'` | Attribute: label | Accessible name for the group. |
| `messages` | `Pick<ColorMessages, 'invalidColor'> \| undefined` | — | JavaScript property | Invalid authored-color translation; replace the object to update. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validationText` | `string` | `''` | Attribute: validation-text | Localized exact-hue constraint text; never sets invalidity. Empty uses the default. |
| `value` | `string` | — | Attribute: value | Accepted literal CSS color; authoritative writes supersede a gesture, including equal-value writes. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ChangeDetail<string>>` | Cancelable hue proposal on release, key or exact-value edit. |
| `en-input` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').DraftInputDetail>` | Pointer preview in detail.value; accepted value stays unchanged until release. |

## Slots

_None._

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Named control group. |
| `::part(center)` | Noninteractive center of the ring. |
| `::part(control)` | Focusable hue slider and pointer surface. |
| `::part(editor)` | Forwarded exact-value input. |
| `::part(editor-field)` | Small exact-value field host. |
| `::part(editor-label)` | Forwarded exact-value label (visually hidden by default). |
| `::part(error)` | Invalid authored color and exact-value validation feedback. |
| `::part(label)` | Visible hue label. |
| `::part(ring)` | Decorative opaque hue spectrum. |
| `::part(thumb)` | Hue position marker. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-color-wheel-size` | — | Preferred wheel diameter, defaults to 14rem, bounded by available width. |
| `--en-color-wheel-thumb-size` | — | Hue marker diameter, defaults to 1.5rem. |
| `--en-color-wheel-track-size` | — | Ring thickness, defaults to 2rem. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `checkValidity` | Validate the authored color and exact hue draft. |
| `focus` | — |
| `reportValidity` | Reveal invalid input and focus its editor. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
