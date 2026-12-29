# Color Plane (`en-color-plane`)

> Saturation/value pointer plane with equivalent native Hue, Saturation and Value
sliders and small exact-value fields. HSV coordinates belong to the accepted
encoded RGB space, so Display-P3 editing never silently converts to sRGB.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/color-plane/](/en-reve/components/color-plane/)
- **Explicit registration**: `import '@en-reve/elements/define/color-plane.js';`
- **Class import (pure, registers nothing)**: `import { EnColorPlane } from '@en-reve/elements/color-plane.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/color-plane.js';
```

```html
<en-color-plane id="demo-target" label="Saturation and lightness" value="#2457d6" style="inline-size:min(100%,18rem)"></en-color-plane>
```

## When to Use

- Delivering saturation/value pointer plane with equivalent native Hue, Saturation and Value
sliders and small exact-value fields. HSV coordinates belong to the accepted
encoded RGB space, so Display-P3 editing never silently converts to sRGB. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `ArrowRight / ArrowLeft` | Adjusts horizontal chroma/saturation coordinate. |
| `ArrowUp / ArrowDown` | Adjusts vertical lightness/value coordinate. |
| `Shift + Arrow` | Moves in coarse 10% increments across the 2D color plane. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `alpha` | `boolean` | `false` | Property: alpha | Expose alpha editing without removing stored transparency when hidden. |
| `alpha-label` | `string` | `'Alpha'` | Property: alphaLabel | Localized alpha label. |
| `brightness-label` | `string` | `'Value'` | Property: brightnessLabel | Localized HSV value label, distinct from HSL lightness. |
| `disabled` | `boolean` | `false` | Property: disabled | Disable pointer and equivalent channel controls. |
| `hue-label` | `string` | `'Hue'` | Property: hueLabel | Localized hue label. |
| `label` | `string` | `'Color plane'` | Property: label | Accessible name for the complete group. |
| `saturation-label` | `string` | `'Saturation'` | Property: saturationLabel | Localized saturation label. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `""` | Property: validationText | Fallback constraint text for every numeric channel; never sets invalidity. |
| `value` | `string` | — | Property: value | Accepted literal CSS color. Author writes cancel active gestures without en-change; invalid writes retain accepted color and emit an en-input reset preview when interrupting a gesture. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `alpha` | `boolean` | `false` | Attribute: alpha | Expose alpha editing without removing stored transparency when hidden. |
| `alphaLabel` | `string` | `'Alpha'` | Attribute: alpha-label | Localized alpha label. |
| `brightnessLabel` | `string` | `'Value'` | Attribute: brightness-label | Localized HSV value label, distinct from HSL lightness. |
| `colorValue` | `ColorValue` | — | JavaScript property | Typed immutable view of the same accepted color. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Disable pointer and equivalent channel controls. |
| `hueLabel` | `string` | `'Hue'` | Attribute: hue-label | Localized hue label. |
| `label` | `string` | `'Color plane'` | Attribute: label | Accessible name for the complete group. |
| `messages` | `ColorMessages \| undefined` | — | JavaScript property | Partial invalid-color and per-channel translations; replace the object to update. |
| `saturationLabel` | `string` | `'Saturation'` | Attribute: saturation-label | Localized saturation label. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validationText` | `string` | `""` | Attribute: validation-text | Fallback constraint text for every numeric channel; never sets invalidity. |
| `value` | `string` | — | Attribute: value | Accepted literal CSS color. Author writes cancel active gestures without en-change; invalid writes retain accepted color and emit an en-input reset preview when interrupting a gesture. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ChangeDetail<string>>` | One cancelable proposal per completed plane gesture or equivalent channel edit. |
| `en-input` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').DraftInputDetail>` | Gesture preview (value is the draft CSS color); cancel restores the accepted preview. |

## Slots

_None._

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(alpha)` | Alpha slider host. |
| `::part(axes)` | Visible axis description. |
| `::part(base)` | Named control group. |
| `::part(brightness)` | HSV Value slider host. |
| `::part(channel)` | Each equivalent slider host. |
| `::part(channel-error)` | Forwarded exact channel validation messages. |
| `::part(channel-field)` | Small exact-value field host. |
| `::part(channel-input)` | Forwarded exact-value input. |
| `::part(channels)` | Equivalent HSV and optional alpha controls. |
| `::part(error)` | Invalid authored value feedback. |
| `::part(gradient)` | Forwarded slider gradient wrapper. |
| `::part(hue)` | Hue slider host. |
| `::part(plane)` | Pointer plane, intentionally absent from the accessibility tree; use equivalent sliders. |
| `::part(saturation)` | Saturation slider host. |
| `::part(slider)` | Forwarded native range control. |
| `::part(thumb)` | Plane's decorative position marker. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-color-plane-block-size` | — | Plane height, defaults to 12rem. |
| `--en-color-plane-radius` | — | Plane radius, defaults to the shared control radius. |
| `--en-color-plane-thumb-press-duration` | — | Thumb-only held geometry; reduced motion retains rest geometry. |
| `--en-color-plane-thumb-pressed-scale` | — | Thumb-only held geometry; reduced motion retains rest geometry. |
| `--en-color-plane-thumb-release-duration` | — | Thumb-only held geometry; reduced motion retains rest geometry. |
| `--en-color-plane-thumb-size` | — | Position marker diameter, defaults to 1.25rem. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `checkValidity` | Validate authored color and exact numeric drafts. |
| `focus` | — |
| `reportValidity` | Reveal and focus the first invalid numeric draft. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
