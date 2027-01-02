# Range Slider (`en-range-slider`)

> One ordered interval with two stable, independently named slider thumbs.
Description and application error describe both thumbs and both exact-value inputs.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/range-slider/](/en-reve/components/range-slider/)
- **Explicit registration**: `import '@en-reve/elements/define/range-slider.js';`
- **Class import (pure, registers nothing)**: `import { EnRangeSlider } from '@en-reve/elements/range-slider.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/range-slider.js';
```

```html
<en-range-slider id="demo-target" label="Range Slider" value="range-slider"></en-range-slider>
```

## When to Use

- Delivering one ordered interval with two stable, independently named slider thumbs.
Description and application error describe both thumbs and both exact-value inputs. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `description` | `string` | `''` | Property: description | Plain supporting text; slot=description takes precedence. |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `editable` | `boolean` | `true` | Property: editable | Show native exact-value endpoint editors alongside the interval track. |
| `error` | `string` | `''` | Property: error | — |
| `label` | `string` | `'Range'` | Property: label | — |
| `lower-label` | `string` | `'Minimum'` | Property: lowerLabel | — |
| `max` | `number` | `100` | Property: max | — |
| `min` | `number` | `0` | Property: min | — |
| `min-gap` | `number` | `0` | Property: minGap | — |
| `name` | `string` | `''` | Property: name | — |
| `readonly` | `boolean` | `false` | Property: readOnly | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `1` | Property: step | — |
| `upper-label` | `string` | `'Maximum'` | Property: upperLabel | — |
| `value` | `Interval` | — | Property: defaultValue | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `defaultValue` | `Interval` | — | Attribute: value | — |
| `description` | `string` | `''` | Attribute: description | Plain supporting text; slot=description takes precedence. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `editable` | `boolean` | `true` | Attribute: editable; Reflects to attribute | Show native exact-value endpoint editors alongside the interval track. |
| `error` | `string` | `''` | Attribute: error | — |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `label` | `string` | `'Range'` | Attribute: label | — |
| `lowerLabel` | `string` | `'Minimum'` | Attribute: lower-label | — |
| `max` | `number` | `100` | Attribute: max | — |
| `min` | `number` | `0` | Attribute: min | — |
| `minGap` | `number` | `0` | Attribute: min-gap | — |
| `name` | `string` | `''` | Attribute: name | — |
| `readOnly` | `boolean` | `false` | Attribute: readonly | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `1` | Attribute: step | — |
| `upperLabel` | `string` | `'Maximum'` | Attribute: upper-label | — |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `Interval` | — | JavaScript property | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<readonly [number, number]>` | Tentative interval change; cancelable. |
| `en-input` | `import('./events.js').DraftInputEvent` | Draft interval or endpoint input notification. |

## Slots

| Slot | Description |
| --- | --- |
| `description` | Supporting content; replaces the description attribute/property fallback. |
| `label` | Visible group label; falls back to the label attribute/property. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(description)` | Supporting content for both endpoints. |
| `::part(editors)` | Native exact-value alternatives. |
| `::part(label)` | Shared visible range label. |
| `::part(lower-thumb)` | Lower endpoint, always first in Tab order. |
| `::part(range)` | Decorative selected interval; never an interaction owner. |
| `::part(track)` | Stationary coordinate track. |
| `::part(upper-thumb)` | Upper endpoint, always second in Tab order. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the exact-value endpoint editor frames; invalid, disabled and forced colors take precedence. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the exact-value endpoint editor frames on hover-capable devices. |
| `--en-slider-disabled-fill-background` | — | Disabled selected-segment paint. |
| `--en-slider-disabled-fill-opacity` | — | Disabled selected-segment visibility; zero reveals the unselected rail. |
| `--en-slider-disabled-opacity` | — | Disabled opacity of the range input or interval track subtree. |
| `--en-slider-disabled-thumb-background` | — | Disabled thumb paint. |
| `--en-slider-disabled-thumb-border-color` | — | Disabled thumb boundary. |
| `--en-slider-disabled-thumb-opacity` | — | Additional disabled thumb opacity. |
| `--en-slider-disabled-thumb-shadow` | — | Disabled thumb decoration. |
| `--en-slider-disabled-track-background` | — | Disabled rail paint. |
| `--en-slider-disabled-track-shadow` | — | Disabled decorative rail boundary. |
| `--en-slider-fill-background` | — | Selected value or interval paint; native input fill is opt-in. |
| `--en-slider-hover-fill-background` | — | Enabled hover selected-segment paint. |
| `--en-slider-hover-pressed-fill-background` | — | Enabled hover-and-held selected-segment paint. |
| `--en-slider-hover-pressed-thumb-background` | — | Enabled hover-and-held thumb paint. |
| `--en-slider-hover-thumb-background` | — | Enabled hover thumb paint. |
| `--en-slider-hover-thumb-border-color` | — | Enabled hover thumb boundary. |
| `--en-slider-paint-duration` | — | Thumb paint transition duration; reduced motion removes transitions. |
| `--en-slider-pressed-fill-background` | — | Enabled held selected-segment paint. |
| `--en-slider-pressed-thumb-background` | — | Enabled held thumb paint. |
| `--en-slider-pressed-thumb-border-color` | — | Enabled held thumb boundary. |
| `--en-slider-thumb-background` | — | Rest thumb plate. |
| `--en-slider-thumb-border-color` | — | Rest thumb boundary. |
| `--en-slider-thumb-border-width` | — | Thumb border width inside its painted size. |
| `--en-slider-thumb-focus-shadow` | — | Keyboard-focus decoration; retains the primary contour. |
| `--en-slider-thumb-hover-shadow` | — | Enabled hover decoration. |
| `--en-slider-thumb-radius` | — | Painted thumb corner radius. |
| `--en-slider-thumb-shadow` | — | Decorative thumb elevation; independent of the keyboard focus contour. |
| `--en-slider-thumb-size` | — | Painted thumb border-box size; independent of icon size and interaction target. |
| `--en-slider-track-background` | — | Unselected rail paint. |
| `--en-slider-track-radius` | — | Track and selected-segment corner radius. |
| `--en-slider-track-shadow` | — | Decorative inset rail boundary. |
| `--en-slider-track-size` | — | Painted rail thickness; retains the separate interaction target. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `checkValidity` | — |
| `focus` | — |
| `reportValidity` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
