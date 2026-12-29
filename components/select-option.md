# Select Option (`en-select-option`)

> Declarative metadata for one en-select option. The parent renders the native option.
This descriptor is not an interactive option and owns no selection or form entry.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/select-option/](/en-reve/components/select-option/)
- **Explicit registration**: `import '@en-reve/elements/define/select-option.js';`, `import '@en-reve/elements/define/select.js';`
- **Class import (pure, registers nothing)**: `import { EnSelectOption } from '@en-reve/elements/select-option.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/select-option.js';
import '@en-reve/elements/define/select.js';
```

```html
<en-select label="Export codec" value="avif" style="inline-size:min(100%,18rem)">
  <en-select-option id="demo-target" value="avif">AVIF</en-select-option>
  <en-select-option value="webp">WebP</en-select-option>
  <en-select-option value="png">PNG</en-select-option>
</en-select>
```

## When to Use

- Choosing one (or multiple) values from a finite option set inside forms or compact toolbars.
- Standardized form participation with required validation and cancelable en-change transactions.

## When Not to Use

- 2–3 short mutually visible choices where seeing all options immediately reduces clicks — prefer <en-radio-group> or <en-segmented-control>.
- Triggering imperative commands (like Export or Delete) — use <en-menu> instead of a select dropdown.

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
| (default) | Plain option label text; normalized nonempty text replaces the label fallback. |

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
