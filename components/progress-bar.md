# Progress Bar (`en-progress-bar`)

> Native task progress; omitting value produces indeterminate progress.
Provide a localized label naming the task. Progress updates do not create a live region.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/progress-bar/](/en-reve/components/progress-bar/)
- **Explicit registration**: `import '@en-reve/elements/define/progress-bar.js';`
- **Class import (pure, registers nothing)**: `import { EnProgressBar } from '@en-reve/elements/progress-bar.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/progress-bar.js';
```

```html
<en-progress-bar id="demo-target" label="Asset compilation" value="68" max="100" style="inline-size:min(100%,24rem)"></en-progress-bar>
```

## When to Use

- Communicating ongoing background work (>300ms) with accessible status labeling.

## When Not to Use

- Instant local state transitions (<150ms) where a spinner creates unnecessary visual flash.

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
| `label` | `string` | `''` | Property: label | Localized accessible task name. |
| `max` | `number` | `100` | Property: max | Total work; nonpositive or nonfinite values normalize to 100. |
| `shape` | `'bar' \| 'circle'` | `'bar'` | Property: shape | Linear bar or determinate/indeterminate circular presentation. |
| `show-label` | `boolean` | `false` | Property: showLabel | Display the label visibly above the linear progress track. |
| `show-value` | `boolean` | `false` | Property: showValue | Display the formatted progress value above the linear progress track. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `number \| undefined` | `undefined` | Property: value | Completed work. Undefined indicates an indeterminate task. |
| `value-text` | `string` | `''` | Property: valueText | Optional custom value text shown in the output and exposed as aria-valuetext. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `label` | `string` | `''` | Attribute: label | Localized accessible task name. |
| `max` | `number` | `100` | Attribute: max | Total work; nonpositive or nonfinite values normalize to 100. |
| `shape` | `'bar' \| 'circle'` | `'bar'` | Attribute: shape; Reflects to attribute | Linear bar or determinate/indeterminate circular presentation. |
| `showLabel` | `boolean` | `false` | Attribute: show-label | Display the label visibly above the linear progress track. |
| `showValue` | `boolean` | `false` | Attribute: show-value | Display the formatted progress value above the linear progress track. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `number \| undefined` | `undefined` | Attribute: value | Completed work. Undefined indicates an indeterminate task. |
| `valueText` | `string` | `''` | Attribute: value-text | Optional custom value text shown in the output and exposed as aria-valuetext. |

## Events

_None._

## Slots

_None._

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(circle)` | Decorative circular visual surrounding the accessible native progress element. |
| `::part(field)` | Outer layout wrapper when show-label or show-value is enabled. |
| `::part(label)` | Visible task label when show-label is enabled. |
| `::part(meta)` | Header row containing optional visible label and value output. |
| `::part(output)` | Formatted progress output when show-value is enabled. |
| `::part(track)` | The native progress surface. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-progress-color` | — | Completed progress color. |
| `--en-progress-size` | — | Progress track thickness. |
| `--en-progress-track-color` | — | Progress track color. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
