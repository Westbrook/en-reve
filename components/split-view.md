# Split View (`en-split-view`)

> Two resizable panes. Horizontal places panes beside one another; vertical stacks them.
Set an explicit block size for vertical resizing. Requires en-splitter in the same registry.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/split-view/](/en-reve/components/split-view/)
- **Explicit registration**: `import '@en-reve/elements/define/split-view.js';`
- **Class import (pure, registers nothing)**: `import { EnSplitView } from '@en-reve/elements/split-view.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/split-view.js';
```

```html
<en-split-view id="demo-target" label="Workspace panes" value="42" style="min-block-size:9.5rem;inline-size:min(100%,30rem);border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)">
  <div slot="primary" style="padding:0.9rem"><strong>Outline</strong><p style="margin:0.35rem 0 0;font-size:0.85rem">Resize via the keyboard-accessible splitter.</p></div>
  <div slot="secondary" style="padding:0.9rem"><strong>Canvas</strong><p style="margin:0.35rem 0 0;font-size:0.85rem">Logical inline sizing adapts cleanly in RTL.</p></div>
</en-split-view>
```

## When to Use

- Delivering two resizable panes. Horizontal places panes beside one another; vertical stacks them.
Set an explicit block size for vertical resizing. Requires en-splitter in the same registry. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `ArrowRight / ArrowUp` | Increments value by one step (respects RTL inline direction on horizontal sliders/splitters). |
| `ArrowLeft / ArrowDown` | Decrements value by one step. |
| `PageUp / PageDown` | Adjusts value by a larger coarse increment. |
| `Home / End` | Jumps directly to minimum or maximum bound. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `collapse-label` | `string` | `'Collapse {pane}'` | Property: collapseLabel | Localized templates; {pane} is replaced by the pane name. |
| `collapsed` | `SplitCollapsed` | — | Property: collapsed | Authoritative visibility; size is retained independently in value. |
| `collapsible` | `'none' \| SplitPane \| 'both'` | `'none'` | Property: collapsible | Panes offered for user collapse; none by default. Restore remains reachable for an author-collapsed pane. |
| `controls-label` | `string` | `'Pane visibility'` | Property: controlsLabel | Accessible name of the visibility action group. |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `label` | `string` | `'Resize panels'` | Property: label | — |
| `max` | `number` | `90` | Property: max | — |
| `min` | `number` | `10` | Property: min | — |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Property: orientation | — |
| `primary-label` | `string` | `'Primary pane'` | Property: primaryLabel | Localized pane names used in action labels. |
| `restore-label` | `string` | `'Restore {pane}'` | Property: restoreLabel | — |
| `secondary-label` | `string` | `'Secondary pane'` | Property: secondaryLabel | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `1` | Property: step | — |
| `value` | `number` | — | Property: value | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `collapsed` | `SplitCollapsed` | — | Attribute: collapsed; Reflects to attribute | Authoritative visibility; size is retained independently in value. |
| `collapseLabel` | `string` | `'Collapse {pane}'` | Attribute: collapse-label | Localized templates; {pane} is replaced by the pane name. |
| `collapsible` | `'none' \| SplitPane \| 'both'` | `'none'` | Attribute: collapsible; Reflects to attribute | Panes offered for user collapse; none by default. Restore remains reachable for an author-collapsed pane. |
| `controlsLabel` | `string` | `'Pane visibility'` | Attribute: controls-label | Accessible name of the visibility action group. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `label` | `string` | `'Resize panels'` | Attribute: label | — |
| `max` | `number` | `90` | Attribute: max | — |
| `min` | `number` | `10` | Attribute: min | — |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Attribute: orientation; Reflects to attribute | — |
| `primaryLabel` | `string` | `'Primary pane'` | Attribute: primary-label | Localized pane names used in action labels. |
| `restoreLabel` | `string` | `'Restore {pane}'` | Attribute: restore-label | — |
| `secondaryLabel` | `string` | `'Secondary pane'` | Attribute: secondary-label | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `1` | Attribute: step | — |
| `value` | `number` | — | Attribute: value; Reflects to attribute | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ChangeDetail<number>>` | Cancelable tentative primary-pane percentage. This group owns the contained splitter's change. |
| `en-collapse` | `import('../events.js').SplitCollapseEvent` | Cancelable visibility transaction: previous/proposed are none, primary or secondary; reason is keyboard, button or programmatic. |

## Slots

| Slot | Description |
| --- | --- |
| `primary` | Primary pane content. |
| `secondary` | Secondary pane content. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Layout grid. |
| `::part(controls)` | Pane visibility actions, outside the resizable grid. |
| `::part(primary)` | Primary pane wrapper. |
| `::part(primary-action)` | Primary collapse/restore button host. |
| `::part(primary-toggle)` | Primary native button surface. |
| `::part(secondary)` | Secondary pane wrapper. |
| `::part(secondary-action)` | Secondary collapse/restore button host. |
| `::part(secondary-toggle)` | Secondary native button surface. |
| `::part(separator)` | Resize handle host. |

## CSS Custom Properties

_None._

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `collapse` | Request hiding an eligible pane without altering its expanded size. |
| `restore` | Request restoring the current pane to the retained, bounded value. |
| `toggle` | Request collapsing or restoring an eligible pane. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
