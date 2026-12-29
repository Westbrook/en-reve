# Alert (`en-alert`)

> A contextual status message with optional interceptable dismissal.
The status region stays mounted across updates. Initial content is visible but
announcement on insertion is not guaranteed by assistive technology.
Consumers manage focus when dismissing a message containing the focused control.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/alert/](/en-reve/components/alert/)
- **Explicit registration**: `import '@en-reve/elements/define/alert.js';`
- **Class import (pure, registers nothing)**: `import { EnAlert } from '@en-reve/elements/alert.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/alert.js';
```

```html
<en-alert id="demo-target" variant="info" style="inline-size:min(100%,28rem)"><strong>Baseline verified:</strong> All 180 SSR/DSD samples recorded 0.0000 cumulative layout shift.</en-alert>
```

## When to Use

- Delivering a contextual status message with optional interceptable dismissal.
The status region stays mounted across updates. Initial content is visible but
announcement on insertion is not guaranteed by assistive technology.
Consumers manage focus when dismissing a message containing the focused control. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Lighter Native CSS Option (`@en-reve/styles/content.css`)

For pure prose callouts, blockquotes, and vertical rhythm inside article documents without custom element hydration, pair @en-reve/styles/typography.css and content.css.

```html
import '@en-reve/tokens/default.css';
import '@en-reve/styles/typography.css';
import '@en-reve/styles/content.css';
```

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
| `announcement` | `'none' \| 'polite' \| 'assertive'` | `'polite'` | Property: announcement | Announcement policy: static callouts use none; status is the compatible default. |
| `dismiss-label` | `string` | `'Dismiss notification'` | Property: dismissLabel | Localized dismiss button label. |
| `dismissible` | `boolean` | `false` | Property: dismissible | Shows a native dismiss control. |
| `open` | `boolean` | — | Property: open | Open state, including tentative dismissal during en-change. Author writes are silent. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `variant` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Property: variant | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `announcement` | `'none' \| 'polite' \| 'assertive'` | `'polite'` | Attribute: announcement; Reflects to attribute | Announcement policy: static callouts use none; status is the compatible default. |
| `dismissible` | `boolean` | `false` | Attribute: dismissible; Reflects to attribute | Shows a native dismiss control. |
| `dismissLabel` | `string` | `'Dismiss notification'` | Attribute: dismiss-label | Localized dismiss button label. |
| `open` | `boolean` | — | Attribute: open; Reflects to attribute | Open state, including tentative dismissal during en-change. Author writes are silent. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `variant` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Attribute: variant; Reflects to attribute | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `CustomEvent<{previous: boolean, proposed: boolean, reason: 'dismiss'}>` | Cancelable, bubbling, composed tentative dismissal; open exposes proposed state during dispatch. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Message content. Supply text that communicates meaning without color. |
| `icon` | Optional decorative status icon. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Message surface. |
| `::part(close)` | The native dismiss button. |
| `::part(content)` | The polite status region. |
| `::part(icon)` | Decorative icon region. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-alert-background` | — | Message fill. |
| `--en-alert-border-color` | — | Message boundary color. |
| `--en-alert-color` | — | Message text color. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `dismiss` | Proposes dismissal; cancel en-change to restore the previous open state. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
