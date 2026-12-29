# Chat Message (`en-chat-message`)

> Slotted message presentation; the application owns transcript order and announcements.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/chat-message/](/en-reve/components/chat-message/)
- **Explicit registration**: `import '@en-reve/elements/define/chat-message.js';`
- **Class import (pure, registers nothing)**: `import { EnChatMessage } from '@en-reve/elements/chat-message.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/chat-message.js';
```

```html
<en-chat-message id="demo-target" author="Ada Lovelace" style="inline-size:min(100%,26rem)">
  <span slot="metadata">Just now</span>
  Updated the Observatory border luminance for dark mode.
</en-chat-message>
```

## When to Use

- Delivering slotted message presentation; the application owns transcript order and announcements. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `author` | `string` | `'Participant'` | Property: author | Visible fallback author name; localize for the application. |
| `label` | `string` | `''` | Property: label | Accessible article name. Empty uses author. |
| `outgoing` | `boolean` | `false` | Property: outgoing | Use the outgoing message surface; does not reorder or announce content. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `author` | `string` | `'Participant'` | Attribute: author | Visible fallback author name; localize for the application. |
| `label` | `string` | `''` | Attribute: label | Accessible article name. Empty uses author. |
| `outgoing` | `boolean` | `false` | Attribute: outgoing; Reflects to attribute | Use the outgoing message surface; does not reorder or announce content. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Message body, including authored rich content and quotations. |
| `actions` | Contextual buttons/menus with application handlers. |
| `attachments` | Application-owned attachment content. |
| `author` | Author display; falls back to author. |
| `avatar` | Optional decorative or labeled avatar. |
| `metadata` | Authored time and other message context. |
| `status` | Application-owned delivery or error feedback. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(actions)` | Contextual action layout. |
| `::part(attachments)` | Attachment container. |
| `::part(base)` | Article surface. |
| `::part(content)` | Message body. |
| `::part(header)` | Author and metadata layout. |
| `::part(status)` | Delivery feedback. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-chat-background` | — | Message and composer surface. |
| `--en-chat-border-color` | — | Surface boundary. |
| `--en-chat-color` | — | Message and composer text. |
| `--en-chat-outgoing-background` | — | Outgoing message surface. |
| `--en-chat-padding` | — | Interior spacing. |
| `--en-chat-radius` | — | Surface corners. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | Focus this message's named article only when explicitly requested by the application. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
