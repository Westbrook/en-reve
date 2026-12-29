# Tooltip (`en-tooltip`)

> Supplemental text for a native button, en-button, or en-toggle-button, exposed on hover and keyboard focus.
`for` identifies an external trigger in this element's Document or ShadowRoot.
The trigger's aria-describedby references the real light-DOM content in that same tree.
Put required instructions in persistent content, not exclusively in a tooltip.
Content must be phrasing content without interactive descendants; use popover
for interactive content. en-button and en-toggle-button forward the actual description
elements to their native semantic control; arbitrary custom-element triggers are unsupported.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/tooltip/](/en-reve/components/tooltip/)
- **Explicit registration**: `import '@en-reve/elements/define/tooltip.js';`, `import '@en-reve/elements/define/button.js';`
- **Class import (pure, registers nothing)**: `import { EnTooltip } from '@en-reve/elements/tooltip.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/tooltip.js';
import '@en-reve/elements/define/button.js';
```

```html
<div style="display:flex;gap:0.75rem;align-items:center">
  <en-button id="demo-tip-btn" variant="secondary">Hover or focus me</en-button>
  <en-tooltip id="demo-target" for="demo-tip-btn">Keyboard-accessible supplementary hint</en-tooltip>
</div>
```

## When to Use

- Supplemental, non-essential descriptions or keyboard shortcut hints for native <button>, <en-button>, <en-toggle-button>, and aliased button capability holders (via Symbol.for('@en-reve/elements/kind/v1')).
- Compact icon-only toolbar actions whose primary accessible name is already set on the trigger.

## When Not to Use

- Interactive links, forms, or confirmation controls inside the floating layer — use <en-popover> or <en-dialog> with a non-toggle button trigger.
- Essential instructions required to complete a task — render visible inline help text instead of hiding it behind hover/focus.

## Anatomy & Child Registration

- **Semantic owner**: Browser Popover API top-layer surface paired with viewport-collision anchor positioning and light-dismiss focus management.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab (unto trigger)` | Displays the tooltip on keyboard :focus-visible without trapping focus. |
| `Escape` | Dismisses the open floating surface without moving focus unexpectedly. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `arrow` | `boolean` | `false` | Property: arrow | Show a decorative, collision-aware pointer to the trigger. |
| `arrow-path` | `string` | `'M0 0 L8 8 L16 0'` | Property: arrowPath | SVG pointer path in a 16 by 8 viewBox; keep its base at y=0. |
| `block` | `'start' \| 'center' \| 'end'` | `"end"` | Property: block | Preferred block region: start, center or end. Center/center resolves to block end; viewport fit takes priority. |
| `for` | `string` | `""` | Property: for | Literal ID of an external native button or en-button in this element's Document or ShadowRoot. No matching trigger defers initial display; an already visible surface retains its last position. |
| `hide-delay` | `number` | `150` | Property: hideDelay | Pointer exit grace period; permits moving onto the tooltip surface. |
| `inline` | `'start' \| 'center' \| 'end'` | `"center"` | Property: inline | Preferred inline region relative to the trigger: start, center or end. Follows its direction/writing mode. |
| `open` | `boolean` | — | Property: open | Open state, including a tentative value during en-change. Author writes are silent. |
| `show-delay` | `number` | `300` | Property: showDelay | Pointer hover delay in milliseconds. Keyboard focus opens immediately. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `transit-duration` | `number` | `1000` | Property: transitDuration | Maximum safe pointer transit time across the gap, in milliseconds (0–5000). |
| `warmup-group` | `string` | `""` | Property: warmupGroup | Optional literal ID of a containing toolbar/group in the external trigger's tree. After a pointer-opened tooltip is displayed, peers skip show-delay until 500ms after all group pointer activity ends. Displayed focused help suppresses peer hover until blur or accepted Escape. Fresh hover after focused Escape is pointer-only until a new focus interaction. Missing/non-containing explicit groups stay independent. With no explicit ID, tooltipWarmupContext is requested from the trigger's ancestry. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `arrow` | `boolean` | `false` | Attribute: arrow; Reflects to attribute | Show a decorative, collision-aware pointer to the trigger. |
| `arrowPath` | `string` | `'M0 0 L8 8 L16 0'` | Attribute: arrow-path | SVG pointer path in a 16 by 8 viewBox; keep its base at y=0. |
| `block` | `'start' \| 'center' \| 'end'` | `"end"` | Attribute: block; Reflects to attribute | Preferred block region: start, center or end. Center/center resolves to block end; viewport fit takes priority. |
| `for` | `string` | `""` | Attribute: for; Reflects to attribute | Literal ID of an external native button or en-button in this element's Document or ShadowRoot. No matching trigger defers initial display; an already visible surface retains its last position. |
| `hideDelay` | `number` | `150` | Attribute: hide-delay | Pointer exit grace period; permits moving onto the tooltip surface. |
| `inline` | `'start' \| 'center' \| 'end'` | `"center"` | Attribute: inline; Reflects to attribute | Preferred inline region relative to the trigger: start, center or end. Follows its direction/writing mode. |
| `open` | `boolean` | — | Attribute: open; Reflects to attribute | Open state, including a tentative value during en-change. Author writes are silent. |
| `showDelay` | `number` | `300` | Attribute: show-delay | Pointer hover delay in milliseconds. Keyboard focus opens immediately. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `transitDuration` | `number` | `1000` | Attribute: transit-duration | Maximum safe pointer transit time across the gap, in milliseconds (0–5000). |
| `warmupGroup` | `string` | `""` | Attribute: warmup-group | Optional literal ID of a containing toolbar/group in the external trigger's tree. After a pointer-opened tooltip is displayed, peers skip show-delay until 500ms after all group pointer activity ends. Displayed focused help suppresses peer hover until blur or accepted Escape. Fresh hover after focused Escape is pointer-only until a new focus interaction. Missing/non-containing explicit groups stay independent. With no explicit ID, tooltipWarmupContext is requested from the trigger's ancestry. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('../dialog/types.js').OverlayChangeEvent` | Cancelable tentative open state: {previous, proposed, reason}. |

## Slots

| Slot | Description |
| --- | --- |
| `content` | One phrasing element containing supplemental text; no controls. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(arrow)` | Decorative pointer; size with --en-overlay-arrow-size. |
| `::part(arrow-shape)` | SVG path styling; use arrow-path for portable shape customization. |
| `::part(content)` | Scrollable content inside the arrow surface. |
| `::part(surface)` | Hoverable tooltip surface in the native top layer. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-duration-enter` | — | Optional tooltip fade-in duration; hover timing and focus behavior are unchanged. |
| `--en-duration-exit` | — | Optional tooltip fade-out duration; native dismissal remains immediate. |
| `--en-ease-enter` | — | Tooltip fade-in easing. |
| `--en-ease-exit` | — | Tooltip fade-out easing. |
| `--en-overlay-arrow-size` | — | Pointer projection length; base is twice this size. |
| `--en-overlay-background` | — | Tooltip background. |
| `--en-overlay-color` | — | Tooltip foreground. |
| `--en-overlay-padding` | — | Tooltip padding. |
| `--en-overlay-radius` | — | Tooltip corner radius. |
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
