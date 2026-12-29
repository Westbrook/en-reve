# Tree Item (`en-tree-item`)

> A finite hierarchy item owned by en-tree. Selection and expansion belong to the parent.
Label and decorative slots must contain noninteractive content.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/tree-item/](/en-reve/components/tree-item/)
- **Explicit registration**: `import '@en-reve/elements/define/tree-item.js';`, `import '@en-reve/elements/define/tree.js';`
- **Class import (pure, registers nothing)**: `import { EnTreeItem } from '@en-reve/elements/tree-item.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/tree-item.js';
import '@en-reve/elements/define/tree.js';

const el = document.querySelector('#demo-tree');
if (el && 'expanded' in el) el.expanded = ['src'];
```

```html
<en-tree id="demo-tree" label="Workspace" style="inline-size:min(100%,20rem)">
  <en-tree-item id="demo-target" value="src">src
    <en-tree-item slot="children" value="index">index.ts</en-tree-item>
  </en-tree-item>
</en-tree>
```

## When to Use

- Delivering a finite hierarchy item owned by en-tree. Selection and expansion belong to the parent.
Label and decorative slots must contain noninteractive content. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `ArrowDown / ArrowUp` | Moves roving focus across visible tree nodes. |
| `ArrowRight / ArrowLeft` | Expands or collapses branch nodes (flips automatically in dir="rtl"). |
| `Home / End` | Jumps to the first or last visible node. |
| `Enter / Space` | Selects or activates the focused tree item. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `branch` | `boolean` | `false` | Property: branch | Keep an empty authored folder expandable; application owns loading its child nodes. |
| `disabled` | `boolean` | `false` | Property: disabled | Discoverable by arrows, but cannot be selected or expanded by user action. |
| `key` | `string` | — | Property: key | Unique nonblank identity within the owning tree; key wins over value in authored markup. |
| `label` | `string` | `''` | Property: label | Plain label fallback, replaced by the label slot. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | `''` | Property: value | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `branch` | `boolean` | `false` | Attribute: branch; Reflects to attribute | Keep an empty authored folder expandable; application owns loading its child nodes. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Discoverable by arrows, but cannot be selected or expanded by user action. |
| `key` | `string` | — | Attribute: key | Unique nonblank identity within the owning tree; key wins over value in authored markup. |
| `label` | `string` | `''` | Attribute: label | Plain label fallback, replaced by the label slot. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | `''` | Attribute: value; Reflects to attribute | — |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| `children` | Direct en-tree-item descendants; no forwarding or structural wrappers. |
| `label` | Noninteractive item label, replacing the label attribute. |
| `prefix` | Decorative leading content, excluded from the accessible name. |
| `suffix` | Decorative trailing content, excluded from the accessible name. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The focusable treeitem and its contained child group. |
| `::part(drag-handle)` | Optional pointer/touch grip when the owning tree is reorderable. |
| `::part(group)` | Descendant group. |
| `::part(indicator)` | Decorative expansion pointer target; hidden on leaves. |
| `::part(label)` | Item label container. |
| `::part(option)` | The painted label row; focus and selection remain distinct. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-option-background` | — | Shared row background override. |
| `--en-option-block-padding` | — | Row block padding. |
| `--en-option-color` | — | Shared row foreground override. |
| `--en-option-focus-color` | — | Immediate focused row contour color. |
| `--en-option-focus-halo-color` | — | Supplemental focused row halo color. |
| `--en-option-focus-halo-width` | — | Supplemental focused row halo width. |
| `--en-option-focus-offset` | — | Signed focused row contour offset. |
| `--en-option-focus-width` | — | Immediate focused row contour width. |
| `--en-option-inline-padding` | — | Row inline padding. |
| `--en-option-radius` | — | Item row radius. |
| `--en-option-selected-background` | — | Selected row background. |
| `--en-option-selected-color` | — | Selected row foreground. |
| `--en-space-4` | — | Indentation of each nested child group. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | Focus the semantic treeitem without accessing private markup. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
