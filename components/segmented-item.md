# Segmented Item (`en-segmented-item`)

> A noninteractive rich label and metadata for a parent-owned segmented choice.
The parent renders its native radio. Do not put links, controls or tab stops in the label.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/segmented-item/](/en-reve/components/segmented-item/)
- **Explicit registration**: `import '@en-reve/elements/define/segmented-item.js';`, `import '@en-reve/elements/define/segmented-control.js';`
- **Class import (pure, registers nothing)**: `import { EnSegmentedItem } from '@en-reve/elements/segmented-item.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/segmented-item.js';
import '@en-reve/elements/define/segmented-control.js';
```

```html
<en-segmented-control label="Alignment" value="start">
  <en-segmented-item id="demo-target" value="start">Start</en-segmented-item>
  <en-segmented-item value="center">Center</en-segmented-item>
  <en-segmented-item value="end">End</en-segmented-item>
</en-segmented-control>
```

## When to Use

- Mutually exclusive 2–5 option view or mode switches (density, alignment, chart metric) where all choices fit on one line.

## When Not to Use

- Lists with more than 5 options or long labels — use <en-select> or <en-radio-group> so labels never truncate.

## Anatomy & Child Registration

- **Semantic owner**: Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab` | Enters the group on the selected (or first enabled) option as a single Tab stop. |
| `ArrowRight / ArrowDown` | Moves focus and selection to the next enabled option (wraps cleanly). |
| `ArrowLeft / ArrowUp` | Moves focus and selection to the previous enabled option. |
| `Space` | Toggles or commits the focused option via cancelable en-change. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Property: disabled | Exclude this choice from user selection. The parent retains value authority. |
| `label` | `string` | `''` | Property: label | Plain label fallback when no label content is supplied. |
| `value` | `string` | — | Property: value | Explicit parent-owned choice identifier; changing it never selects the item. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Exclude this choice from user selection. The parent retains value authority. |
| `label` | `string` | `''` | Attribute: label; Reflects to attribute | Plain label fallback when no label content is supplied. |
| `value` | `string` | — | Attribute: value; Reflects to attribute | Explicit parent-owned choice identifier; changing it never selects the item. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Noninteractive phrasing content; unused slot falls back to label. |

## CSS Parts

_None._

## CSS Custom Properties

_None._

## Methods

_None._

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
