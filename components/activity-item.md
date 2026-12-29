# Activity Item (`en-activity-item`)

> Authored activity content, retaining interactive children and their native semantics.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/activity-item/](/en-reve/components/activity-item/)
- **Explicit registration**: `import '@en-reve/elements/define/activity-item.js';`, `import '@en-reve/elements/define/activity-feed.js';`
- **Class import (pure, registers nothing)**: `import { EnActivityItem } from '@en-reve/elements/activity-item.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/activity-item.js';
import '@en-reve/elements/define/activity-feed.js';
```

```html
<en-activity-feed label="Activity log" style="inline-size:min(100%,28rem)">
  <en-activity-item id="demo-target" author="Ada Lovelace" label="Theme updated" datetime="2026-12-25T14:20:00Z" time-label="14:20 UTC">Adjusted control boundary luminance for WCAG 1.4.11.</en-activity-item>
</en-activity-feed>
```

## When to Use

- Delivering authored activity content, retaining interactive children and their native semantics. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `author` | `string` | `''` | Property: author | Visible fallback author. |
| `datetime` | `string` | `''` | Property: datetime | Machine-readable ISO timestamp; no time zone or relative-time inference. |
| `embedded` | `boolean` | `false` | Property: embedded | Omit the internal listitem role when the item is already inside an owned listitem. |
| `label` | `string` | `''` | Property: label | Optional concise article name; use a distinct action summary. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `time-label` | `string` | `''` | Property: timeLabel | Application-formatted visible time, localized including time zone where relevant. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `author` | `string` | `''` | Attribute: author | Visible fallback author. |
| `datetime` | `string` | `''` | Attribute: datetime | Machine-readable ISO timestamp; no time zone or relative-time inference. |
| `embedded` | `boolean` | `false` | Attribute: embedded | Omit the internal listitem role when the item is already inside an owned listitem. |
| `label` | `string` | `''` | Attribute: label | Optional concise article name; use a distinct action summary. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `timeLabel` | `string` | `''` | Attribute: time-label | Application-formatted visible time, localized including time zone where relevant. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Activity description or rich body. |
| `actions` | Named contextual controls. |
| `attachments` | Authored previews/files. |
| `author` | Visible author, replacing author. |
| `avatar` | Decorative author avatar. |
| `metadata` | Authored context; replaces the entire datetime/timeLabel timestamp fallback. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(actions)` | Contextual action container. |
| `::part(attachments)` | Attachment slot container. |
| `::part(author)` | Visible author. |
| `::part(base)` | Named article surface. |
| `::part(content)` | Activity body. |
| `::part(header)` | Author and timestamp row. |
| `::part(item)` | List-item wrapper. |
| `::part(metadata)` | Generic authored context container. |
| `::part(time)` | Native timestamp fallback; applies only when metadata has no assigned content. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-activity-background` | — | Entry fill. |
| `--en-activity-border-color` | — | Entry boundary. |
| `--en-activity-padding` | — | Entry interior spacing. |
| `--en-activity-radius` | — | Entry corners. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | Explicitly focus the article without adding every entry to the Tab order. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
