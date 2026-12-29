# Presence Group (`en-presence-group`)

> Slot-first identity grouping. Before hydration every authored identity is readable.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/presence-group/](/en-reve/components/presence-group/)
- **Explicit registration**: `import '@en-reve/elements/define/presence-group.js';`, `import '@en-reve/elements/define/presence.js';`
- **Class import (pure, registers nothing)**: `import { EnPresenceGroup } from '@en-reve/elements/presence-group.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/presence-group.js';
import '@en-reve/elements/define/presence.js';
```

```html
<en-presence-group id="demo-target" label="Active editors">
  <en-presence name="Ada Lovelace" initials="AL" status="online"></en-presence>
  <en-presence name="Grace Hopper" initials="GH" status="away"></en-presence>
</en-presence-group>
```

## When to Use

- Delivering slot-first identity grouping. Before hydration every authored identity is readable. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/presence.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/presence.js`

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `expanded` | `boolean` | — | Property: expanded | Expand every identity. Author writes are silent, including same-value writes. |
| `label` | `string` | `'Collaborators'` | Property: label | Accessible group name. |
| `less-label` | `string` | `'Show fewer collaborators'` | Property: lessLabel | Localized collapse label. |
| `max` | `number` | `4` | Property: max | Number of identities initially visible; positive finite integers, default 4. |
| `more-label` | `string` | `'Show {count} more collaborators'` | Property: moreLabel | Localized disclosure label; {count} is the hidden identity count. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `expanded` | `boolean` | — | Attribute: expanded; Reflects to attribute | Expand every identity. Author writes are silent, including same-value writes. |
| `label` | `string` | `'Collaborators'` | Attribute: label | Accessible group name. |
| `lessLabel` | `string` | `'Show fewer collaborators'` | Attribute: less-label | Localized collapse label. |
| `max` | `number` | `4` | Attribute: max | Number of identities initially visible; positive finite integers, default 4. |
| `moreLabel` | `string` | `'Show {count} more collaborators'` | Attribute: more-label | Localized disclosure label; {count} is the hidden identity count. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('./events.js').PresenceGroupChangeEvent` | Cancelable expanded-state change; author writes supersede rollback. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Direct en-presence children; authored hidden children do not count. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Named group. |
| `::part(members)` | Wrapping identity layout. |
| `::part(overflow)` | en-button disclosure host. |
| `::part(overflow-control)` | Forwarded native overflow button. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-presence-group-gap` | — | Space between identities and disclosure. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
