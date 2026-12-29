# Progress Step (`en-progress-step`)

> Authored metadata and rich label for a parent-owned progress step.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/progress-step/](/en-reve/components/progress-step/)
- **Explicit registration**: `import '@en-reve/elements/define/progress-step.js';`, `import '@en-reve/elements/define/progress-steps.js';`
- **Class import (pure, registers nothing)**: `import { EnProgressStep } from '@en-reve/elements/progress-step.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/progress-step.js';
import '@en-reve/elements/define/progress-steps.js';
```

```html
<en-progress-steps value="step-1" style="inline-size:min(100%,24rem)">
  <en-progress-step id="demo-target" value="step-1">Configure</en-progress-step>
  <en-progress-step value="step-2">Verify</en-progress-step>
</en-progress-steps>
```

## When to Use

- Delivering authored metadata and rich label for a parent-owned progress step. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `disabled` | `boolean` | `false` | Property: disabled | Exclude this choice from user selection. The parent retains value authority. |
| `label` | `string` | `''` | Property: label | Plain label fallback when no label content is supplied. |
| `status` | `'pending' \| 'complete' \| 'error'` | — | Property: status | Explicit completion or error state; navigation never changes it automatically. |
| `value` | `string` | — | Property: value | Explicit parent-owned choice identifier; changing it never selects the item. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Exclude this choice from user selection. The parent retains value authority. |
| `label` | `string` | `''` | Attribute: label; Reflects to attribute | Plain label fallback when no label content is supplied. |
| `status` | `'pending' \| 'complete' \| 'error'` | — | Attribute: status; Reflects to attribute | Explicit completion or error state; navigation never changes it automatically. |
| `value` | `string` | — | Attribute: value; Reflects to attribute | Explicit parent-owned choice identifier; changing it never selects the item. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Noninteractive label content; falls back to label. The label attribute also provides compact summary text. |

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
