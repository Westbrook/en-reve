# Hover Card (`en-hover-card`)

> Supplemental interactive preview. Hover never moves focus; activation enters a
nonmodal dialog. Essential information must remain available outside the preview.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/hover-card/](/en-reve/components/hover-card/)
- **Explicit registration**: `import '@en-reve/elements/define/hover-card.js';`, `import '@en-reve/elements/define/button.js';`
- **Class import (pure, registers nothing)**: `import { EnHoverCard } from '@en-reve/elements/hover-card.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/hover-card.js';
import '@en-reve/elements/define/button.js';
```

```html
<div>
  <en-button id="demo-hc-btn" variant="ghost">@en-reve/tokens</en-button>
  <en-hover-card id="demo-target" for="demo-hc-btn" label="Package preview">
    <div style="max-inline-size:18rem;font-size:0.88rem">
      <strong>@en-reve/tokens</strong>
      <p style="margin:0.35rem 0 0">Compiles semantic light/dark pairs and companion theme CSS.</p>
    </div>
  </en-hover-card>
</div>
```

## When to Use

- Delivering supplemental interactive preview. Hover never moves focus; activation enters a
nonmodal dialog. Essential information must remain available outside the preview. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Browser Popover API top-layer surface paired with viewport-collision anchor positioning and light-dismiss focus management.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab (unto trigger)` | Focuses the trigger; Enter/Space toggles popover surfaces. |
| `Escape` | Dismisses the open floating surface without moving focus unexpectedly. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `arrow` | `boolean` | `false` | Property: arrow | Show a decorative, collision-aware pointer to the trigger. |
| `arrow-path` | `string` | `'M0 0 L8 8 L16 0'` | Property: arrowPath | SVG pointer path in a 16 by 8 viewBox; keep its base at y=0. |
| `close-label` | `string` | `'Close'` | Property: closeLabel | Localized name of the visible dismiss action. |
| `for` | `string` | `""` | Property: for | Literal ID of an external native button or en-button in this element's Document or ShadowRoot. No matching trigger defers initial display; an already visible surface retains its last position. |
| `hide-delay` | `number` | `200` | Property: hideDelay | Milliseconds after pointer exit before proposing to close the preview. |
| `label` | `string` | `''` | Property: label | Accessible name of the nonmodal dialog surface. |
| `open` | `boolean` | — | Property: open | Open state, including a tentative value during en-change. Author writes are silent. |
| `show-delay` | `number` | `300` | Property: showDelay | Milliseconds of pointer hover before proposing to open the preview. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `arrow` | `boolean` | `false` | Attribute: arrow; Reflects to attribute | Show a decorative, collision-aware pointer to the trigger. |
| `arrowPath` | `string` | `'M0 0 L8 8 L16 0'` | Attribute: arrow-path | SVG pointer path in a 16 by 8 viewBox; keep its base at y=0. |
| `closeLabel` | `string` | `'Close'` | Attribute: close-label | Localized name of the visible dismiss action. |
| `for` | `string` | `""` | Attribute: for; Reflects to attribute | Literal ID of an external native button or en-button in this element's Document or ShadowRoot. No matching trigger defers initial display; an already visible surface retains its last position. |
| `hideDelay` | `number` | `200` | Attribute: hide-delay | Milliseconds after pointer exit before proposing to close the preview. |
| `label` | `string` | `''` | Attribute: label | Accessible name of the nonmodal dialog surface. |
| `open` | `boolean` | — | Attribute: open; Reflects to attribute | Open state, including a tentative value during en-change. Author writes are silent. |
| `showDelay` | `number` | `300` | Attribute: show-delay | Milliseconds of pointer hover before proposing to open the preview. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('../dialog/types.js').OverlayChangeEvent` | Cancelable tentative open state: {previous, proposed, reason}. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Nonmodal dialog content; flow content and controls. |
| `label` | Noninteractive title phrasing; falls back to the label attribute. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(arrow)` | Decorative pointer; size with --en-overlay-arrow-size. |
| `::part(arrow-shape)` | SVG path styling; use arrow-path for portable shape customization. |
| `::part(body)` | Content container. |
| `::part(close)` | Native dismiss button. |
| `::part(content)` | Scrollable content inside the arrow surface. |
| `::part(heading)` | Visible title and accessible name. |
| `::part(surface)` | Nonmodal dialog surface. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-duration-enter` | — | Optional native surface entry paint duration (0–500ms). |
| `--en-duration-exit` | — | Optional native surface exit paint duration (0–500ms); never delays state or focus. |
| `--en-duration-focus-enter` | — | Supplemental halo and field-accent entry duration. |
| `--en-duration-focus-exit` | — | Supplemental halo and field-accent exit duration. |
| `--en-ease-enter` | — | Native surface entry easing. |
| `--en-ease-exit` | — | Native surface exit easing. |
| `--en-ease-focus-enter` | — | Supplemental focus entry timing function. |
| `--en-ease-focus-exit` | — | Supplemental focus exit timing function. |
| `--en-overlay-arrow-size` | — | Pointer projection length; base is twice this size. |
| `--en-overlay-background` | — | Surface background. |
| `--en-overlay-border-color` | — | Surface border. |
| `--en-overlay-color` | — | Surface foreground. |
| `--en-overlay-focus-color` | — | Immediate primary focus contour color. |
| `--en-overlay-focus-halo-color` | — | Supplemental focus halo color; alpha is supported. |
| `--en-overlay-focus-halo-width` | — | Supplemental outer focus halo width. |
| `--en-overlay-focus-offset` | — | Signed primary focus contour offset. |
| `--en-overlay-focus-width` | — | Immediate primary focus contour width. |
| `--en-overlay-max-block-size` | — | Maximum surface block size. |
| `--en-overlay-max-inline-size` | — | Maximum surface inline size. |
| `--en-overlay-padding` | — | Surface padding. |
| `--en-overlay-radius` | — | Corner radius. |
| `--en-overlay-transform-origin` | — | Opt-in transform-origin override; defaults to placement-computed trigger origin. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `hide` | — |
| `show` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
