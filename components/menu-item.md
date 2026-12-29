# Menu Item (`en-menu-item`)

> A command inside en-menu. Disabled commands remain discoverable by arrow keys.
Rich labels and decorative slots must not contain additional interactive controls.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/menu-item/](/en-reve/components/menu-item/)
- **Explicit registration**: `import '@en-reve/elements/define/menu-item.js';`, `import '@en-reve/elements/define/button.js';`, `import '@en-reve/elements/define/menu.js';`
- **Class import (pure, registers nothing)**: `import { EnMenuItem } from '@en-reve/elements/menu-item.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/menu-item.js';
import '@en-reve/elements/define/button.js';
import '@en-reve/elements/define/menu.js';
```

```html
<div>
  <en-button id="demo-mi-btn" variant="secondary">Open menu</en-button>
  <en-menu for="demo-mi-btn" label="Actions">
    <en-menu-item id="demo-target" action="rename">Rename layer</en-menu-item>
    <en-menu-item action="delete">Delete layer</en-menu-item>
  </en-menu>
</div>
```

## When to Use

- Delivering a command inside en-menu. Disabled commands remain discoverable by arrow keys.
Rich labels and decorative slots must not contain additional interactive controls. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `action` | `string` | `''` | Property: action | Application command key; never a callback, URL or native commandfor target. |
| `checked` | `boolean` | — | Property: checked | Tentative checked state during en-change; author writes silently supersede proposals. |
| `disabled` | `boolean` | `false` | Property: disabled | Discoverable but cannot activate. Does not use native disabled. |
| `name` | `string` | `''` | Property: name | Radio group key scoped to this item's owning menu. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `type` | `'command' \| 'checkbox' \| 'radio'` | `'command'` | Property: type | Command, independently checkable command, or member of a same-menu radio group. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `action` | `string` | `''` | Attribute: action | Application command key; never a callback, URL or native commandfor target. |
| `checked` | `boolean` | — | Attribute: checked; Reflects to attribute | Tentative checked state during en-change; author writes silently supersede proposals. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Discoverable but cannot activate. Does not use native disabled. |
| `name` | `string` | `''` | Attribute: name | Radio group key scoped to this item's owning menu. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `type` | `'command' \| 'checkbox' \| 'radio'` | `'command'` | Attribute: type; Reflects to attribute | Command, independently checkable command, or member of a same-menu radio group. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `import('../events.js').CommandActionEvent` | Cancelable command intent: {action, data: undefined}. No command is executed by the component. |
| `en-change` | `import('../events.js').MenuItemChangeEvent` | Cancelable tentative checked state: {previous, proposed, reason: "checked"}; radio peers are staged coherently. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Noninteractive command label. |
| `prefix` | Decorative leading content. |
| `shortcut` | Display-only shortcut hint; no keyboard shortcut is registered. |
| `suffix` | Decorative trailing content. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(checkmark)` | Stable decorative checked indicator position. |
| `::part(control)` | Native menuitem button. |
| `::part(label)` | Command label container. |
| `::part(option)` | Shared option row surface; additive to control. |
| `::part(option-disabled)` | Disabled row; additive to control and option. |
| `::part(shortcut)` | Shortcut slot. |
| `::part(submenu-indicator)` | Decorative library chevron for a bound submenu. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-color-focus` | — | Shared command row customization. |
| `--en-duration-focus-enter` | — | Supplemental halo and field-accent entry duration. |
| `--en-duration-focus-exit` | — | Supplemental halo and field-accent exit duration. |
| `--en-ease-focus-enter` | — | Supplemental focus entry timing function. |
| `--en-ease-focus-exit` | — | Supplemental focus exit timing function. |
| `--en-option-active-background` | — | Shared command row customization. |
| `--en-option-active-color` | — | Shared command row customization. |
| `--en-option-background` | — | Shared command row customization. |
| `--en-option-block-padding` | — | Shared command row customization. |
| `--en-option-color` | — | Shared command row customization. |
| `--en-option-disabled-background` | — | Shared command row customization. |
| `--en-option-disabled-color` | — | Shared command row customization. |
| `--en-option-focus-color` | — | Immediate primary focus contour color. |
| `--en-option-focus-halo-color` | — | Supplemental focus halo color; alpha is supported. |
| `--en-option-focus-halo-width` | — | Supplemental outer focus halo width. |
| `--en-option-focus-offset` | — | Signed primary focus contour offset. |
| `--en-option-focus-width` | — | Immediate primary focus contour width. |
| `--en-option-font-weight` | — | Shared command row customization. |
| `--en-option-hover-background` | — | Shared command row customization. |
| `--en-option-hover-color` | — | Shared command row customization. |
| `--en-option-inline-padding` | — | Shared command row customization. |
| `--en-option-pressed-background` | — | Shared command row customization. |
| `--en-option-pressed-color` | — | Shared command row customization. |
| `--en-option-radius` | — | Shared command row customization. |
| `--en-option-rest-background` | — | Shared command row customization. |
| `--en-option-rest-color` | — | Shared command row customization. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
