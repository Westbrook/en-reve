# Choice Option (`en-choice-option`)

> Parent-owned choice metadata for toggle groups, checkbox groups and multiselect.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/choice-option/](/en-reve/components/choice-option/)
- **Explicit registration**: `import '@en-reve/elements/define/choice-option.js';`, `import '@en-reve/elements/define/checkbox-group.js';`
- **Class import (pure, registers nothing)**: `import { EnChoiceOption } from '@en-reve/elements/choice-option.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/choice-option.js';
import '@en-reve/elements/define/checkbox-group.js';
```

```html
<en-checkbox-group label="Review disciplines" cards value='["a11y"]' style="inline-size:min(100%,24rem)">
  <en-choice-option id="demo-target" value="a11y" description="Verify keyboard focus, labels, and contrast.">Accessibility review</en-choice-option>
  <en-choice-option value="perf" description="Check cold LCP, INP, and zero-CLS hydration.">Performance gate</en-choice-option>
</en-checkbox-group>
```

## When to Use

- Delivering parent-owned choice metadata for toggle groups, checkbox groups and multiselect. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `description` | `string` | `''` | Property: description | Supporting text fallback; rich content uses slot="description". |
| `disabled` | `boolean` | `false` | Property: disabled | Exclude this choice from user selection. The parent retains value authority. |
| `label` | `string` | `''` | Property: label | Plain label fallback when no label content is supplied. |
| `value` | `string` | — | Property: value | Explicit parent-owned choice identifier; changing it never selects the item. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `description` | `string` | `''` | Attribute: description; Reflects to attribute | Supporting text fallback; rich content uses slot="description". |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Exclude this choice from user selection. The parent retains value authority. |
| `label` | `string` | `''` | Attribute: label; Reflects to attribute | Plain label fallback when no label content is supplied. |
| `value` | `string` | — | Attribute: value; Reflects to attribute | Explicit parent-owned choice identifier; changing it never selects the item. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Noninteractive rich label in checkbox groups; plain text metadata in other choice owners. Falls back to label. |
| `description` | Noninteractive supporting content for checkbox groups; falls back to description. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(description)` | Supporting content. |
| `::part(label)` | Rich label content. |

## CSS Custom Properties

_None._

## Methods

_None._

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
