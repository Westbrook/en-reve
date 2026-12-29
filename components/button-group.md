# Button Group (`en-button-group`)

> Groups related actions with shared joined corners, hairline separators, and optional vertical or justified layout.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/button-group/](/en-reve/components/button-group/)
- **Explicit registration**: `import '@en-reve/elements/define/button-group.js';`, `import '@en-reve/elements/define/toggle-button.js';`
- **Class import (pure, registers nothing)**: `import { EnButtonGroup } from '@en-reve/elements/button-group.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/button-group.js';
import '@en-reve/elements/define/toggle-button.js';
```

```html
<en-button-group id="demo-target" label="Canvas tools" joined>
  <en-toggle-button variant="secondary" pressed>Bold</en-toggle-button>
  <en-toggle-button variant="secondary">Italic</en-toggle-button>
  <en-toggle-button variant="secondary">Underline</en-toggle-button>
</en-button-group>
```

## When to Use

- Delivering groups related actions with shared joined corners, hairline separators, and optional vertical or justified layout. with built-in theme token inheritance and SSR/DSD hydration parity.
- Composing accessible creative and collaborative interfaces without coupling to internal shadow markup.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Composite roving-tabindex coordinator managing single-tab-stop Arrow/Home/End keyboard focus and ARIA relationships across child items.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/button.js, @en-reve/elements/define/toggle-button.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/button.js`, `@en-reve/elements/define/toggle-button.js`

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `joined` | `boolean` | `true` | Property: joined | Join adjacent controls with shared borders and outer-only corner radii. Set `joined="false"` to space items apart. |
| `justified` | `boolean` | `false` | Property: justified | Stretch the group to full inline width with equal-width items. |
| `label` | `string` | `''` | Property: label | Accessible group name exposed via `aria-label` on `role="group"`. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Property: orientation | Axis along which grouped actions are arranged. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `joined` | `boolean` | `true` | Attribute: joined; Reflects to attribute | Join adjacent controls with shared borders and outer-only corner radii. Set `joined="false"` to space items apart. |
| `justified` | `boolean` | `false` | Attribute: justified; Reflects to attribute | Stretch the group to full inline width with equal-width items. |
| `label` | `string` | `''` | Attribute: label | Accessible group name exposed via `aria-label` on `role="group"`. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Attribute: orientation; Reflects to attribute | Axis along which grouped actions are arranged. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Buttons, toggle buttons, tooltip-wrapped buttons, static text segments (`.en-button-group-text`), separators (`hr` / `.en-button-group-separator`), or nested `en-button-group` clusters. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The `role="group"` flex container. |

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
