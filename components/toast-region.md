# Toast Region (`en-toast-region`)

> A slotted notification collection. Initial messages are readable; newly opened messages announce without moving focus.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/toast-region/](/en-reve/components/toast-region/)
- **Explicit registration**: `import '@en-reve/elements/define/toast-region.js';`, `import '@en-reve/elements/define/toast.js';`
- **Class import (pure, registers nothing)**: `import { EnToastRegion } from '@en-reve/elements/toast-region.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/toast-region.js';
import '@en-reve/elements/define/toast.js';
```

```html
<en-toast-region id="demo-target" label="Workspace notifications" placement="inline" style="inline-size:min(100%,26rem)">
  <en-toast variant="info" open>Compiled light and dark token pairs cleanly.</en-toast>
</en-toast-region>
```

## When to Use

- Delivering a slotted notification collection. Initial messages are readable; newly opened messages announce without moving focus. with built-in theme token inheritance and SSR/DSD hydration parity.
- Composing accessible creative and collaborative interfaces without coupling to internal shadow markup.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/toast.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/toast.js`

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `clear-history-label` | `string` | `'Clear recent history'` | Property: clearHistoryLabel | — |
| `history` | `boolean` | `false` | Property: history | Opt-in plain-text waiting and recently closed notification history. |
| `history-label` | `string` | `'Notification history'` | Property: historyLabel | — |
| `history-limit` | `number` | `20` | Property: historyLimit | Retain at most this many recent snapshots in memory (default 20, maximum 1000); zero disables retention. |
| `label` | `string` | `'Notifications'` | Property: label | Accessible region name, localized by the consumer. |
| `max` | `number` | — | Property: max | Maximum full toasts; zero, absent or invalid means unlimited. Positive fractions round down. |
| `placement` | `'inline'\|'block-start'\|'block-end'\|'block-start-start'\|'block-start-center'\|'block-start-end'\|'block-end-start'\|'block-end-center'\|'block-end-end'` | `'inline'` | Property: placement | Inline by default; fixed positions use logical edges and safe areas. |
| `recent-label` | `string` | `'Recently closed'` | Property: recentLabel | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `stack-label` | `string` | `'Additional notifications are waiting.'` | Property: stackLabel | Localized description of the collapsed waiting stack. |
| `waiting-label` | `string` | `'Waiting'` | Property: waitingLabel | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `clearHistoryLabel` | `string` | `'Clear recent history'` | Attribute: clear-history-label | — |
| `history` | `boolean` | `false` | Attribute: history | Opt-in plain-text waiting and recently closed notification history. |
| `historyItems` | `readonly ToastHistoryEntry[]` | — | JavaScript property; Read only | Immutable snapshots, newest dismissal first. Authored message elements remain application-owned. |
| `historyLabel` | `string` | `'Notification history'` | Attribute: history-label | — |
| `historyLimit` | `number` | `20` | Attribute: history-limit | Retain at most this many recent snapshots in memory (default 20, maximum 1000); zero disables retention. |
| `label` | `string` | `'Notifications'` | Attribute: label | Accessible region name, localized by the consumer. |
| `max` | `number` | — | Attribute: max; Reflects to attribute | Maximum full toasts; zero, absent or invalid means unlimited. Positive fractions round down. |
| `placement` | `'inline'\|'block-start'\|'block-end'\|'block-start-start'\|'block-start-center'\|'block-start-end'\|'block-end-start'\|'block-end-center'\|'block-end-end'` | `'inline'` | Attribute: placement; Reflects to attribute | Inline by default; fixed positions use logical edges and safe areas. |
| `queuedCount` | `number` | — | JavaScript property; Read only | Number of open, non-hidden messages currently waiting for a visible slot. |
| `recentLabel` | `string` | `'Recently closed'` | Attribute: recent-label | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `stackLabel` | `string` | `'Additional notifications are waiting.'` | Attribute: stack-label | Localized description of the collapsed waiting stack. |
| `waitingLabel` | `string` | `'Waiting'` | Attribute: waiting-label | — |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | en-toast children; forwarding through slots is supported. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(announcements)` | Persistent polite announcer. |
| `::part(base)` | Named, focusable collection and scroll surface. |
| `::part(history)` | Optional waiting/recent disclosure. |
| `::part(history-list)` | Plain-text waiting and recent lists. |
| `::part(history-summary)` | Named disclosure toggle. |
| `::part(stack-summary)` | Localized description of waiting messages. |
| `::part(urgent)` | Persistent assertive announcer. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-toast-region-gap` | — | Gap between messages. |
| `--en-toast-region-layer` | — | Stacking level for fixed placement. |
| `--en-toast-region-max-size` | — | Maximum block size before scrolling. |
| `--en-toast-region-width` | — | Width of a fixed region. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `clearHistory` | Clear retained snapshots without dismissing active/waiting messages or replaying announcements. |
| `dismissAll` | Propose dismissal of each open notification, including waiting and not-yet-inserted messages; each may independently veto. |
| `focus` | — |
| `notify` | Add a plain-text message: prepend interruptions, append ordinary notifications. For rich content/actions, slot an authored en-toast instead. Returns the element immediately; insertion waits for the initial render. Pending additions participate in dismissAll; disconnect cancels insertion. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
