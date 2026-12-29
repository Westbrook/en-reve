# Tree (`en-tree`)

> A finite vertical hierarchy with parent-owned single or multiple selection and expanded keys.
Focus is independent of selection. Enter/Space or a row click select; chevrons
and logical left/right arrows expand. Unknown author keys remain available for later children.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/tree/](/en-reve/components/tree/)
- **Explicit registration**: `import '@en-reve/elements/define/tree.js';`, `import '@en-reve/elements/define/tree-item.js';`
- **Class import (pure, registers nothing)**: `import { EnTree } from '@en-reve/elements/tree.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/tree.js';
import '@en-reve/elements/define/tree-item.js';

const el = document.querySelector('#demo-target');
if (el && 'expanded' in el) el.expanded = ['tokens'];
```

```html
<en-tree id="demo-target" label="Package layers" style="inline-size:min(100%,20rem)">
  <en-tree-item value="tokens">tokens
    <en-tree-item slot="children" value="default-css">default.css</en-tree-item>
    <en-tree-item slot="children" value="theme-ts">theme.ts</en-tree-item>
  </en-tree-item>
  <en-tree-item value="elements">elements</en-tree-item>
</en-tree>
```

## When to Use

- Delivering a finite vertical hierarchy with parent-owned single or multiple selection and expanded keys.
Focus is independent of selection. Enter/Space or a row click select; chevrons
and logical left/right arrows expand. Unknown author keys remain available for later children. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Composite roving-tabindex coordinator managing single-tab-stop Arrow/Home/End keyboard focus and ARIA relationships across child items.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/tree-item.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/tree-item.js`

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `ArrowDown / ArrowUp` | Moves roving focus across visible tree nodes. |
| `ArrowRight / ArrowLeft` | Expands or collapses branch nodes (flips automatically in dir="rtl"). |
| `Home / End` | Jumps to the first or last visible node. |
| `Enter / Space` | Selects or activates the focused tree item. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `label` | `string` | `''` | Property: label | Accessible name of the hierarchy. |
| `multiple` | `boolean` | — | Property: multiple | Enable independent multiple selection. Switching off retains the first selected key. |
| `reorderable` | `boolean` | `false` | Property: reorderable | Enable drag handles and an equivalent Move interface. |
| `selected-key` | `string` | — | Property: selectedKey | Selected key; in multiple mode reads the first selection and writes replace it. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | — | Property: value | — |
| `virtualize` | `boolean` | `false` | Property: virtualize | Window data-backed expanded rows; full rendering is the default. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `expanded` | `readonly string[]` | — | JavaScript property | — |
| `expandedKeys` | `readonly string[]` | — | JavaScript property | Expanded branch identities, independent of selection. |
| `items` | `readonly NormalizedTreeDataItem[] \| undefined` | — | JavaScript property | Complete immutable hierarchy. Undefined uses slotted items; an array selects data mode. |
| `label` | `string` | `''` | Attribute: label | Accessible name of the hierarchy. |
| `loadChildren` | `TreeLoadChildren \| undefined` | — | JavaScript property | Application-owned async data loader. Replacing it aborts outstanding requests. |
| `multiple` | `boolean` | — | Attribute: multiple; Reflects to attribute | Enable independent multiple selection. Switching off retains the first selected key. |
| `reorderable` | `boolean` | `false` | Attribute: reorderable; Reflects to attribute | Enable drag handles and an equivalent Move interface. |
| `selectedKey` | `string` | — | Attribute: selected-key | Selected key; in multiple mode reads the first selection and writes replace it. |
| `selectedKeys` | `readonly string[]` | — | JavaScript property | Immutable selected keys; in single mode only the first key is retained. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | — | Attribute: value; Reflects to attribute | — |
| `values` | `readonly string[]` | — | JavaScript property | — |
| `virtualize` | `boolean` | `false` | Attribute: virtualize; Reflects to attribute | Window data-backed expanded rows; full rendering is the default. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ChangeDetail<TreeSelectionSnapshot, 'selection' \| 'expansion'>>` | One synchronous cancelable tentative snapshot {selectedKey, selectedKeys, expandedKeys}, with legacy value/values/expanded aliases; cancellation restores still-owned state while author writes and accepted nested changes win. |
| `en-load-state-change` | `TreeLoadStateChangeEvent` | Noncancelable branch loading, loaded, empty, error or canceled-to-idle status. |
| `en-reorder` | `CustomEvent<import('@en-reve/primitives/interactions/tree-operations.js').TreeMove>` | Cancelable structural proposal before mutation; author hierarchy writes supersede the default move. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Direct en-tree-item roots, with unique nonempty values across the tree. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The named tree and empty-tree focus target. |
| `::part(branch-controls)` | Retry action and polite lazy-loading announcements. |
| `::part(branch-loading)` | Noninteractive indented loading placeholder beneath its parent. |
| `::part(branch-status)` | Empty and retry guidance within a data row. |
| `::part(drag-handle)` | Pointer/touch reorder grip. |
| `::part(drag-preview)` | Floating pointer preview with item count and destination. |
| `::part(drop-indicator)` | Single straight insertion line at the destination sibling gap. |
| `::part(group)` | Data-mode native child group. |
| `::part(indicator)` | Data-mode branch disclosure indicator. |
| `::part(item)` | Data-mode semantic tree item and keyboard focus target. |
| `::part(label)` | Data-mode plain-text item label. |
| `::part(move-controls)` | Equivalent keyboard/touch destination controls. |
| `::part(move-status)` | Polite operation announcements. |
| `::part(option)` | Data-mode visual row. |
| `::part(viewport)` | Data-mode scrollport; windowing is opt-in. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-tree-viewport-size` | — | Virtual data viewport fallback block size when the host is unsized; defaults to 24rem. A sized host takes precedence. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | Focus the current visible entry, or the empty hierarchy. |
| `getBranchState` | Immutable status for a known branch; no network or error policy is built in. |
| `loadBranch` | Load/retry/refresh an expanded visible data branch. Invalid or pending requests return false. |
| `moveItems` | Propose a structural move. Cancellation or authoritative application edits win. |
| `openMove` | Open the accessible destination/position controls for the supplied keys or current selection. |
| `scrollToKey` | Reveal an expanded-visible data key without changing selection, expansion or focus. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
