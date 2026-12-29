# Toast (`en-toast`)

> A persistent-by-default notification. A containing en-toast-region owns announcements.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/toast/](/en-reve/components/toast/)
- **Explicit registration**: `import '@en-reve/elements/define/toast.js';`
- **Class import (pure, registers nothing)**: `import { EnToast } from '@en-reve/elements/toast.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/toast.js';
```

```html
<en-toast id="demo-target" variant="success" open>Saved candidate theme to disk.</en-toast>
```

## When to Use

- Delivering a persistent-by-default notification. A containing en-toast-region owns announcements. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `announcement` | `string` | `''` | Property: announcement | Plain announcement text. Empty uses default-slot text, excluding actions. |
| `dismiss-label` | `string` | `'Dismiss notification'` | Property: dismissLabel | Localized accessible close label. |
| `duration` | `number` | `0` | Property: duration | Requested expiry in milliseconds; positive values receive a five-second and content-reading minimum. Zero (default) persists. Actions prevent expiry. |
| `interrupt` | `boolean` | `false` | Property: interrupt | Bypass ordinary waiting messages when the region is capped; does not change announcement urgency. |
| `open` | `boolean` | — | Property: open | Open state. Explicit property writes are silent; dismiss() proposes a cancelable change. |
| `priority` | `'polite'\|'assertive'\|'off'` | `'polite'` | Property: priority | Announcement urgency in the containing region; use assertive sparingly. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `swipe` | `boolean` | `false` | Property: swipe | Opt-in horizontal pointer swipe. Vertical scrolling and interactive/focused content are protected. |
| `variant` | `'info'\|'success'\|'warning'\|'danger'` | `'info'` | Property: variant | Visual semantic state; does not make an announcement urgent. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `announcement` | `string` | `''` | Attribute: announcement | Plain announcement text. Empty uses default-slot text, excluding actions. |
| `dismissLabel` | `string` | `'Dismiss notification'` | Attribute: dismiss-label | Localized accessible close label. |
| `duration` | `number` | `0` | Attribute: duration | Requested expiry in milliseconds; positive values receive a five-second and content-reading minimum. Zero (default) persists. Actions prevent expiry. |
| `effectiveDuration` | `number` | — | JavaScript property; Read only | Full uninterrupted countdown budget in milliseconds, before hover/focus pauses. Actions still prevent expiry. |
| `interrupt` | `boolean` | `false` | Attribute: interrupt; Reflects to attribute | Bypass ordinary waiting messages when the region is capped; does not change announcement urgency. |
| `messageText` | `string` | — | JavaScript property; Read only | Plain message text used by the containing announcement region. |
| `open` | `boolean` | — | Attribute: open; Reflects to attribute | Open state. Explicit property writes are silent; dismiss() proposes a cancelable change. |
| `priority` | `'polite'\|'assertive'\|'off'` | `'polite'` | Attribute: priority | Announcement urgency in the containing region; use assertive sparingly. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `swipe` | `boolean` | `false` | Attribute: swipe; Reflects to attribute | Opt-in horizontal pointer swipe. Vertical scrolling and interactive/focused content are protected. |
| `variant` | `'info'\|'success'\|'warning'\|'danger'` | `'info'` | Attribute: variant; Reflects to attribute | Visual semantic state; does not make an announcement urgent. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<boolean>` | Tentative open=false dismissal. Reasons dismiss, escape, swipe or timeout; cancellation restores open and explicit author writes win. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Message content; communicate status in words, not only color. |
| `actions` | Application-owned buttons or links. Their presence prevents timeout. |
| `icon` | Decorative status icon; replaces the shared default glyph. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(actions)` | Action layout. |
| `::part(base)` | Notification surface. |
| `::part(close)` | Shared en-button control. |
| `::part(content)` | Message body. |
| `::part(icon)` | Leading decorative status cue. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-toast-background` | — | Surface fill, falling back to shared surface color. |
| `--en-toast-border-color` | — | Notification border color. |
| `--en-toast-color` | — | Message text color. |
| `--en-toast-danger-background` | — | Danger background; falls back to general toast paint. |
| `--en-toast-danger-border-color` | — | Danger border-color; falls back to general toast paint. |
| `--en-toast-danger-color` | — | Danger color; falls back to general toast paint. |
| `--en-toast-danger-icon-color` | — | Danger icon-color; falls back to general toast paint. |
| `--en-toast-enter-duration` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-toast-enter-ease` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-toast-exit-duration` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-toast-exit-ease` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-toast-icon-color` | — | Default status icon color. |
| `--en-toast-info-background` | — | Info background; falls back to general toast paint. |
| `--en-toast-info-border-color` | — | Info border-color; falls back to general toast paint. |
| `--en-toast-info-color` | — | Info color; falls back to general toast paint. |
| `--en-toast-info-icon-color` | — | Info icon-color; falls back to general toast paint. |
| `--en-toast-padding` | — | Interior spacing, falling back to panel spacing. |
| `--en-toast-radius` | — | Corners, falling back to panel radius. |
| `--en-toast-shadow` | — | Surface elevation. |
| `--en-toast-stack-offset` | — | Decorative separation of waiting stack layers. |
| `--en-toast-success-background` | — | Success background; falls back to general toast paint. |
| `--en-toast-success-border-color` | — | Success border-color; falls back to general toast paint. |
| `--en-toast-success-color` | — | Success color; falls back to general toast paint. |
| `--en-toast-success-icon-color` | — | Success icon-color; falls back to general toast paint. |
| `--en-toast-warning-background` | — | Warning background; falls back to general toast paint. |
| `--en-toast-warning-border-color` | — | Warning border-color; falls back to general toast paint. |
| `--en-toast-warning-color` | — | Warning color; falls back to general toast paint. |
| `--en-toast-warning-icon-color` | — | Warning icon-color; falls back to general toast paint. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `dismiss` | Propose dismissal through the single en-change contract. |
| `focus` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
