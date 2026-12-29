# Accordion Item (`en-accordion-item`)

> A disclosure section. Supply a concise label; the label slot accepts text and phrasing content.
Within en-accordion, the group's value controls open state.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/accordion-item/](/en-reve/components/accordion-item/)
- **Explicit registration**: `import '@en-reve/elements/define/accordion-item.js';`, `import '@en-reve/elements/define/accordion.js';`
- **Class import (pure, registers nothing)**: `import { EnAccordionItem } from '@en-reve/elements/accordion-item.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/accordion-item.js';
import '@en-reve/elements/define/accordion.js';
```

```html
<en-accordion label="Details" style="inline-size:min(100%,28rem)">
  <en-accordion-item id="demo-target" value="a" open><span slot="heading">Keyboard contract</span><p style="margin:0">Arrow keys, Home, and End move focus cleanly between triggers.</p></en-accordion-item>
</en-accordion>
```

## When to Use

- Delivering a disclosure section. Supply a concise label; the label slot accepts text and phrasing content.
Within en-accordion, the group's value controls open state. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Enter / Space` | Toggles the focused disclosure header open or closed. |
| `ArrowDown / ArrowUp` | Moves focus between sibling accordion headers. |
| `Home / End` | Moves focus to the first or last accordion header. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `heading-level` | `number` | `3` | Property: headingLevel | — |
| `label` | `string` | `''` | Property: label | — |
| `open` | `boolean` | — | Property: open | Whether section content is expanded. Author writes are silent. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | `''` | Property: value | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `headingLevel` | `number` | `3` | Attribute: heading-level | — |
| `label` | `string` | `''` | Attribute: label | — |
| `open` | `boolean` | — | Attribute: open; Reflects to attribute | Whether section content is expanded. Author writes are silent. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | `''` | Attribute: value; Reflects to attribute | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ChangeDetail<boolean>>` | Cancelable tentative open boolean for standalone use. Grouped actions belong to en-accordion. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Section content. |
| `heading` | Legacy trigger slot, used when the label slot is empty. |
| `label` | Trigger content, replacing the label attribute. Do not include interactive descendants. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The section wrapper. |
| `::part(control)` | The native disclosure button. |
| `::part(heading)` | The section heading. |
| `::part(indicator)` | The expansion indicator. |
| `::part(panel)` | The collapsible content wrapper. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-accordion-press-duration` | — | accordion held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-accordion-pressed-background` | — | accordion held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-accordion-pressed-color` | — | accordion held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-accordion-pressed-offset` | — | accordion held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-accordion-pressed-scale` | — | accordion held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-accordion-pressed-shadow` | — | accordion held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-accordion-release-duration` | — | accordion held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-button-focus-color` | — | Immediate primary focus contour color. |
| `--en-button-focus-halo-color` | — | Supplemental focus halo color; alpha is supported. |
| `--en-button-focus-halo-width` | — | Supplemental outer focus halo width. |
| `--en-button-focus-offset` | — | Signed primary focus contour offset. |
| `--en-button-focus-width` | — | Immediate primary focus contour width. |
| `--en-duration-focus-enter` | — | Supplemental halo and field-accent entry duration. |
| `--en-duration-focus-exit` | — | Supplemental halo and field-accent exit duration. |
| `--en-ease-focus-enter` | — | Supplemental focus entry timing function. |
| `--en-ease-focus-exit` | — | Supplemental focus exit timing function. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | Focus the section's native trigger without revealing internal DOM. |
| `requestOpen` | Request expansion; a grouped item delegates its single proposal to en-accordion. Disabled requests are canceled. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
