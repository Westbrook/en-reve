# Accordion (`en-accordion`)

> Groups disclosure sections with a shared value and cancelable tentative changes.
Items must have unique nonempty value keys. Unrecognized keys remain available for later items.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/accordion/](/en-reve/components/accordion/)
- **Explicit registration**: `import '@en-reve/elements/define/accordion.js';`, `import '@en-reve/elements/define/accordion-item.js';`
- **Class import (pure, registers nothing)**: `import { EnAccordion } from '@en-reve/elements/accordion.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/accordion.js';
import '@en-reve/elements/define/accordion-item.js';
```

```html
<en-accordion id="demo-target" label="Release checklist" style="inline-size:min(100%,28rem)">
  <en-accordion-item value="tokens" open><span slot="heading">Token compilation</span><p style="margin:0">Both light and dark appearances pass AA contrast checks.</p></en-accordion-item>
  <en-accordion-item value="ssr"><span slot="heading">SSR/DSD parity</span><p style="margin:0">Declarative Shadow DOM renders with 0.0000 CLS before hydration.</p></en-accordion-item>
</en-accordion>
```

## When to Use

- Delivering groups disclosure sections with a shared value and cancelable tentative changes.
Items must have unique nonempty value keys. Unrecognized keys remain available for later items. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Composite roving-tabindex coordinator managing single-tab-stop Arrow/Home/End keyboard focus and ARIA relationships across child items.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/accordion-item.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/accordion-item.js`

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Enter / Space` | Toggles the focused disclosure header open or closed. |
| `ArrowDown / ArrowUp` | Moves focus between sibling accordion headers. |
| `Home / End` | Moves focus to the first or last accordion header. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | Property: multiple | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | Attribute: multiple; Reflects to attribute | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `readonly string[]` | — | JavaScript property | Open item keys. Set as a property; author updates do not emit change events. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ChangeDetail<readonly string[]>>` | Cancelable tentative array of open item keys; cancellation restores the prior value unless superseded by an author write. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | en-accordion-item children, each with a unique value. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Group wrapper. |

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
