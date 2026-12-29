# Chat Composer (`en-chat-composer`)

> A slotted editor and explicit send action. No draft or attachment is cleared automatically.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/chat-composer/](/en-reve/components/chat-composer/)
- **Explicit registration**: `import '@en-reve/elements/define/chat-composer.js';`
- **Class import (pure, registers nothing)**: `import { EnChatComposer } from '@en-reve/elements/chat-composer.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/chat-composer.js';
```

```html
<en-chat-composer id="demo-target" label="Review note" placeholder="Write a review comment…" style="inline-size:min(100%,28rem)"></en-chat-composer>
```

## When to Use

- Delivering a slotted editor and explicit send action. No draft or attachment is cleared automatically. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `Standard text & IME keys` | Managed natively via EditingController; active IME composition is never clobbered by reactive updates. |
| `Enter / Blur` | Commits tentative edits via synchronous cancelable en-change. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `allow-empty` | `boolean` | `false` | Property: allowEmpty | Allow an empty text request, for example when the application has selected attachments. |
| `label` | `string` | `'Message composer'` | Property: label | Accessible group name; label the slotted editor separately. |
| `send-label` | `string` | `'Send message'` | Property: sendLabel | Localized visible send action label. |
| `sending` | `boolean` | `false` | Property: sending | Block repeated send requests while leaving the editor available for the next draft. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `allowEmpty` | `boolean` | `false` | Attribute: allow-empty | Allow an empty text request, for example when the application has selected attachments. |
| `label` | `string` | `'Message composer'` | Attribute: label | Accessible group name; label the slotted editor separately. |
| `sending` | `boolean` | `false` | Attribute: sending; Reflects to attribute | Block repeated send requests while leaving the editor available for the next draft. |
| `sendLabel` | `string` | `'Send message'` | Attribute: send-label | Localized visible send action label. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | — | JavaScript property; Read only | Current slotted editor value. Write to that editor to change the draft. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ActionDetail<'send',import('@en-reve/primitives/interactions/chat-editor.js').ChatEditorSnapshot>>` | Cancelable send request. data.value and optional data.content are detached draft snapshots; acceptance does not mean delivery completed. |

## Slots

| Slot | Description |
| --- | --- |
| `attachments` | Application-owned selected files or attachment controls. |
| `editor` | One en-textarea, native textarea or explicitly registered custom editor, retaining its editing/form ownership. Forwarding is supported. |
| `send` | Optional replacement send button; reflect sending/disabled on the supplied control. |
| `status` | Application-owned pending, failure or validation feedback. |
| `tools` | Additional slotted buttons/toolbars; their actions remain application-owned. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(actions)` | Tools and send row. |
| `::part(attachments)` | Attachment container. |
| `::part(base)` | Composer group surface. |
| `::part(editor)` | Slotted editor container. |
| `::part(send)` | Send action container. |
| `::part(send-control)` | Default shared send button control. |
| `::part(status)` | Delivery feedback. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-chat-background` | — | Composer surface. |
| `--en-chat-border-color` | — | Surface boundary. |
| `--en-chat-color` | — | Composer text. |
| `--en-chat-padding` | — | Interior spacing. |
| `--en-chat-radius` | — | Surface corners. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | — |
| `requestSend` | Request send after editor validation. Returns false when unavailable, composing, empty or canceled; never clears content. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
