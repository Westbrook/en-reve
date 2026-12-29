# Carousel Slide (`en-carousel-slide`)

> Authored carousel content, retained rather than cloned or reconstructed.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/carousel-slide/](/en-reve/components/carousel-slide/)
- **Explicit registration**: `import '@en-reve/elements/define/carousel-slide.js';`, `import '@en-reve/elements/define/carousel.js';`
- **Class import (pure, registers nothing)**: `import { EnCarouselSlide } from '@en-reve/elements/carousel-slide.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/carousel-slide.js';
import '@en-reve/elements/define/carousel.js';
```

```html
<en-carousel label="Artboard slides" style="inline-size:min(100%,26rem)">
  <en-carousel-slide id="demo-target"><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Cover study</strong> — 4:5 aspect ratio</div></en-carousel-slide>
  <en-carousel-slide><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Detail plate</strong> — 16:9 aspect ratio</div></en-carousel-slide>
</en-carousel>
```

## When to Use

- Delivering authored carousel content, retained rather than cloned or reconstructed. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `label` | `string` | `''` | Property: label | Optional descriptive slide name, paired with its position in the set. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `thumbnail` | `string` | `''` | Property: thumbnail | Optional decorative thumbnail URL used by the parent thumbnail picker; no slide content is copied. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `label` | `string` | `''` | Attribute: label; Reflects to attribute | Optional descriptive slide name, paired with its position in the set. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `thumbnail` | `string` | `''` | Attribute: thumbnail; Reflects to attribute | Optional decorative thumbnail URL used by the parent thumbnail picker; no slide content is copied. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Slide content; links, fields and buttons keep native behavior. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Named slide group and themed surface. |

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
