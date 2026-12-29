# Presence (`en-presence`)

> Application-owned identity and availability, with visible status text.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/presence/](/en-reve/components/presence/)
- **Explicit registration**: `import '@en-reve/elements/define/presence.js';`
- **Class import (pure, registers nothing)**: `import { EnPresence } from '@en-reve/elements/presence.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/presence.js';
```

```html
<en-presence id="demo-target" name="Ada Lovelace" initials="AL" status="online"></en-presence>
```

## When to Use

- Delivering application-owned identity and availability, with visible status text. with built-in theme token inheritance and SSR/DSD hydration parity.
- Composing accessible creative and collaborative interfaces without coupling to internal shadow markup.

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
| `href` | `string` | `''` | Property: href | Navigation destination. Empty leaves the identity informational. |
| `initials` | `string` | `''` | Property: initials | Optional localized initials. |
| `name` | `string` | `''` | Property: name | Identity text; also used to generate decorative initials. |
| `rel` | `string` | `''` | Property: rel | Native link relationship tokens. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `src` | `string` | `''` | Property: src | Optional avatar image URL. |
| `status` | `string` | `'offline'` | Property: status | Application-supplied online, away, busy or offline status. Unknown values render offline. |
| `status-label` | `string` | `''` | Property: statusLabel | Localized status text override. Empty uses English status names. |
| `target` | `string` | `''` | Property: target | Native link browsing-context target. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `href` | `string` | `''` | Attribute: href | Navigation destination. Empty leaves the identity informational. |
| `initials` | `string` | `''` | Attribute: initials | Optional localized initials. |
| `name` | `string` | `''` | Attribute: name | Identity text; also used to generate decorative initials. |
| `rel` | `string` | `''` | Attribute: rel | Native link relationship tokens. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `src` | `string` | `''` | Attribute: src | Optional avatar image URL. |
| `status` | `string` | `'offline'` | Attribute: status | Application-supplied online, away, busy or offline status. Unknown values render offline. |
| `statusLabel` | `string` | `''` | Attribute: status-label | Localized status text override. Empty uses English status names. |
| `target` | `string` | `''` | Attribute: target | Native link browsing-context target. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| `avatar` | Decorative identity image; this slot is hidden from accessibility APIs. |
| `name` | Visible identity, replacing name. |
| `status` | Localized visible status, replacing statusLabel. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(avatar)` | Decorative avatar container. |
| `::part(base)` | Identity surface; a native anchor when href is nonempty. |
| `::part(indicator)` | Decorative status marker. |
| `::part(link)` | Native navigation anchor (only when href is set). |
| `::part(name)` | Visible name. |
| `::part(status)` | Visible availability label. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-presence-background` | — | Identity surface fill. |
| `--en-presence-border-color` | — | Identity surface boundary. |
| `--en-presence-busy-color` | — | Busy status paint; text also identifies status. |
| `--en-presence-gap` | — | Avatar/text gap. |
| `--en-presence-hover-background` | — | Linked identity hover fill. |
| `--en-presence-hover-border-color` | — | Linked identity hover boundary. |
| `--en-presence-online-color` | — | Available status paint; text also identifies status. |
| `--en-presence-padding` | — | Identity interior spacing. |
| `--en-presence-radius` | — | Identity corners. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | Focus the native link, when present. Informational identities do not gain a Tab stop. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
