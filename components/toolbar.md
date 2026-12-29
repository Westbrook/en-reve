# Toolbar (`en-toolbar`)

> A named action group with roving button navigation or ordinary mixed-control Tab order.
Buttons retain their native click behavior; the toolbar dispatches no command.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/toolbar/](/en-reve/components/toolbar/)
- **Explicit registration**: `import '@en-reve/elements/define/toolbar.js';`, `import '@en-reve/elements/define/button.js';`, `import '@en-reve/elements/define/toggle-button.js';`
- **Class import (pure, registers nothing)**: `import { EnToolbar } from '@en-reve/elements/toolbar.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/toolbar.js';
import '@en-reve/elements/define/button.js';
import '@en-reve/elements/define/toggle-button.js';
```

```html
<en-toolbar id="demo-target" label="Editor tools">
  <en-button variant="secondary" size="small">Undo</en-button>
  <en-button variant="secondary" size="small">Redo</en-button>
  <en-toggle-button variant="secondary" size="small" pressed>Snap</en-toggle-button>
</en-toolbar>
```

## When to Use

- Delivering a named action group with roving button navigation or ordinary mixed-control Tab order.
Buttons retain their native click behavior; the toolbar dispatches no command. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `keyboard-navigation` | `'auto' \| 'tab'` | `"auto"` | Property: keyboardNavigation | Auto uses roving navigation for direct buttons; other interactive content uses ordinary Tab order and group semantics. Tab explicitly selects that delivery, including server rendering, without intercepting native editing keys. |
| `label` | `string` | `'Actions'` | Property: label | Accessible name of this group of commands. |
| `orientation` | `'horizontal' \| 'vertical'` | `"horizontal"` | Property: orientation | Arrow-key axis. Wrapped horizontal toolbars retain logical DOM order. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `keyboardNavigation` | `'auto' \| 'tab'` | `"auto"` | Attribute: keyboard-navigation; Reflects to attribute | Auto uses roving navigation for direct buttons; other interactive content uses ordinary Tab order and group semantics. Tab explicitly selects that delivery, including server rendering, without intercepting native editing keys. |
| `label` | `string` | `'Actions'` | Attribute: label | Accessible name of this group of commands. |
| `orientation` | `'horizontal' \| 'vertical'` | `"horizontal"` | Attribute: orientation; Reflects to attribute | Arrow-key axis. Wrapped horizontal toolbars retain logical DOM order. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Direct buttons in automatic roving mode; arbitrary labelled controls in tab mode. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The named toolbar layout. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-space-actions` | — | Space between toolbar actions. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
