# Menubar (`en-menubar`)

> Application command menus; use native links/disclosures for website navigation.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/menubar/](/en-reve/components/menubar/)
- **Explicit registration**: `import '@en-reve/elements/define/menubar.js';`
- **Class import (pure, registers nothing)**: `import { EnMenubar } from '@en-reve/elements/menubar.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/menubar.js';

const el = document.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'file', label: 'File', items: [{ value: 'new', label: 'New study' }, { value: 'export', label: 'Export CSS' }] },
    { value: 'edit', label: 'Edit', items: [{ value: 'undo', label: 'Undo' }, { value: 'redo', label: 'Redo' }] },
    { value: 'view', label: 'View', items: [{ value: 'grid', label: 'Toggle baseline grid' }] },
  ];
}
```

```html
<en-menubar id="demo-target" label="Studio commands"></en-menubar>
```

## When to Use

- Delivering application command menus; use native links/disclosures for website navigation. with built-in theme token inheritance and SSR/DSD hydration parity.
- Composing accessible creative and collaborative interfaces without coupling to internal shadow markup.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Composite roving-tabindex coordinator managing single-tab-stop Arrow/Home/End keyboard focus and ARIA relationships across child items.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `ArrowDown / ArrowUp` | Moves roving focus vertically across enabled menu items. |
| `ArrowRight / ArrowLeft` | Switches between top-level menubar triggers. |
| `Home / End` | Jumps directly to the first or last enabled menu item. |
| `Enter / Space` | Dispatches cancelable en-action for the focused item and closes the menu. |
| `Escape` | Closes the open menu surface and returns focus to its trigger. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `label` | `string` | `'Application'` | Property: label | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `items` | `readonly MenubarItem[]` | `[]` | JavaScript property | — |
| `label` | `string` | `'Application'` | Attribute: label | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `import('./events.js').CommandActionEvent` | Original menu-item action intent bubbles unchanged. |

## Slots

_None._

## CSS Parts

_None._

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
