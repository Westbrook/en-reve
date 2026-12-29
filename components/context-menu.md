# Context Menu (`en-context-menu`)

> A context-invocation adapter over the existing menu engine.
The for target should be focusable and offer an ordinary menu-button fallback.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/context-menu/](/en-reve/components/context-menu/)
- **Explicit registration**: `import '@en-reve/elements/define/context-menu.js';`, `import '@en-reve/elements/define/menu-item.js';`
- **Class import (pure, registers nothing)**: `import { EnContextMenu } from '@en-reve/elements/context-menu.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/context-menu.js';
import '@en-reve/elements/define/menu-item.js';
```

```html
<div>
  <div id="demo-ctx-zone" tabindex="0" style="padding:1.1rem 1.4rem;border:1px dashed var(--en-color-boundary);border-radius:var(--en-radius-control);cursor:context-menu">
    Right-click (or Shift+F10) inside this canvas region
  </div>
  <en-context-menu id="demo-target" for="demo-ctx-zone" label="Canvas context actions">
    <en-menu-item action="copy-tokens">Copy layer tokens</en-menu-item>
    <en-menu-item action="bring-front">Bring to front</en-menu-item>
    <en-menu-item action="lock">Lock selection</en-menu-item>
  </en-context-menu>
</div>
```

## When to Use

- Delivering a context-invocation adapter over the existing menu engine.
The for target should be focusable and offer an ordinary menu-button fallback. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Browser Popover API top-layer surface paired with viewport-collision anchor positioning and light-dismiss focus management.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/menu-item.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/menu-item.js`

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `ArrowDown / ArrowUp` | Moves roving focus vertically across enabled menu items. |
| `Home / End` | Jumps directly to the first or last enabled menu item. |
| `Enter / Space` | Dispatches cancelable en-action for the focused item and closes the menu. |
| `Escape` | Closes the open menu surface and returns focus to its trigger. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `back-label` | `string` | `'Back'` | Property: backLabel | Localized label for returning from a replacement submenu to its parent. |
| `for` | `string` | `""` | Property: for | Literal ID of an external native button or en-button in this element's Document or ShadowRoot. No matching trigger defers initial display; an already visible surface retains its last position. |
| `label` | `string` | `''` | Property: label | Accessible menu name; does not reference a trigger through a shadow boundary. |
| `open` | `boolean` | — | Property: open | Open state, including a tentative value during en-change. Author writes are silent. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `backLabel` | `string` | `'Back'` | Attribute: back-label | Localized label for returning from a replacement submenu to its parent. |
| `contextTarget` | `HTMLElement \| null` | — | JavaScript property; Read only | The actual invocation target; useful for application-owned commands. |
| `for` | `string` | `""` | Attribute: for; Reflects to attribute | Literal ID of an external native button or en-button in this element's Document or ShadowRoot. No matching trigger defers initial display; an already visible surface retains its last position. |
| `label` | `string` | `''` | Attribute: label | Accessible menu name; does not reference a trigger through a shadow boundary. |
| `open` | `boolean` | — | Attribute: open; Reflects to attribute | Open state, including a tentative value during en-change. Author writes are silent. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `import('../events.js').CommandActionEvent` | Original item command intent bubbles through the menu; it is not re-emitted. |
| `en-change` | `import('../dialog/types.js').OverlayChangeEvent` | Cancelable tentative boolean open state: {previous, proposed, reason}. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Existing en-menu-item commands and nested menus. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(back)` | Native menu action returning from a replacement submenu. |
| `::part(surface)` | Named native menu popover. |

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
| `--en-menu-max-inline-size` | — | Ordinary-menu maximum fallback beneath an explicit overlay maximum; replacement geometry is unchanged. |
| `--en-menu-min-inline-size` | — | Ordinary-menu content minimum, capped by its maximum and measured viewport; replacement submenus retain their parent width. |
| `--en-option-list-background` | — | Shared surface customization. |
| `--en-option-list-border-color` | — | Shared surface customization. |
| `--en-option-list-color` | — | Shared surface customization. |
| `--en-option-list-gap` | — | Shared surface customization. |
| `--en-option-list-max-block-size` | — | Shared surface customization. |
| `--en-option-list-padding` | — | Shared surface customization. |
| `--en-option-list-radius` | — | Shared surface customization. |
| `--en-option-list-shadow` | — | Shared surface customization. |
| `--en-overlay-background` | — | Shared surface customization. |
| `--en-overlay-border-color` | — | Shared surface customization. |
| `--en-overlay-color` | — | Shared surface customization. |
| `--en-overlay-focus-color` | — | Immediate primary focus contour color. |
| `--en-overlay-focus-halo-color` | — | Supplemental focus halo color; alpha is supported. |
| `--en-overlay-focus-halo-width` | — | Supplemental outer focus halo width. |
| `--en-overlay-focus-offset` | — | Signed primary focus contour offset. |
| `--en-overlay-focus-width` | — | Immediate primary focus contour width. |
| `--en-overlay-max-block-size` | — | Shared surface customization. |
| `--en-overlay-max-inline-size` | — | Explicit menu maximum above the optional source menu maximum, also capped by the measured viewport. |
| `--en-overlay-padding` | — | Shared surface customization. |
| `--en-overlay-radius` | — | Shared surface customization. |
| `--en-popup-enter-duration` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-popup-enter-ease` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-popup-exit-duration` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-popup-exit-ease` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `hide` | — |
| `show` | — |
| `showFor` | Propose opening for a target, with optional viewport pointer coordinates. The configured for target remains the stable keyboard/fallback association. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
