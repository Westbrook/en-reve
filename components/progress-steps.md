# Progress Steps (`en-progress-steps`)

> Ordered workflow navigation. Validation, completion and panel ownership stay with the app.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/progress-steps/](/en-reve/components/progress-steps/)
- **Explicit registration**: `import '@en-reve/elements/define/progress-steps.js';`, `import '@en-reve/elements/define/progress-step.js';`
- **Class import (pure, registers nothing)**: `import { EnProgressSteps } from '@en-reve/elements/progress-steps.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/progress-steps.js';
import '@en-reve/elements/define/progress-step.js';
```

```html
<en-progress-steps id="demo-target" value="review" style="inline-size:min(100%,28rem)">
  <en-progress-step value="draft" status="complete">Draft tokens</en-progress-step>
  <en-progress-step value="review">Visual review</en-progress-step>
  <en-progress-step value="publish">Publish build</en-progress-step>
</en-progress-steps>
```

## When to Use

- Delivering ordered workflow navigation. Validation, completion and panel ownership stay with the app. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/progress-step.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/progress-step.js`

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `complete-label` | `string` | `'Complete'` | Property: completeLabel | Localized completed-step text. |
| `completed-label` | `string` | `'All {total} steps complete'` | Property: completedLabel | Compact summary when every step is complete. {total} is replaced with the count. |
| `current-label` | `string` | `'Current'` | Property: currentLabel | Localized current-step text. |
| `disabled` | `boolean` | `false` | Property: disabled | Disable all navigation while retaining current state. |
| `error-label` | `string` | `'Needs attention'` | Property: errorLabel | Localized error-step text. |
| `label` | `string` | `'Progress'` | Property: label | Accessible navigation name. |
| `pending-label` | `string` | `'Not completed'` | Property: pendingLabel | Localized pending-step text. |
| `readonly` | `boolean` | `false` | Property: readOnly | Render an ordered status display without interactive buttons. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `summary-label` | `string` | `'Step {current} of {total}'` | Property: summaryLabel | Compact count pattern. {current} and {total} are replaced with step counts. |
| `value` | `string` | — | Property: value | Current step key. Unknown/removed keys show no current step; application writes are silent. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `completedLabel` | `string` | `'All {total} steps complete'` | Attribute: completed-label | Compact summary when every step is complete. {total} is replaced with the count. |
| `completeLabel` | `string` | `'Complete'` | Attribute: complete-label | Localized completed-step text. |
| `currentLabel` | `string` | `'Current'` | Attribute: current-label | Localized current-step text. |
| `disabled` | `boolean` | `false` | Attribute: disabled | Disable all navigation while retaining current state. |
| `errorLabel` | `string` | `'Needs attention'` | Attribute: error-label | Localized error-step text. |
| `items` | `readonly ProgressStep[]` | `[]` | JavaScript property | Unique nonblank string values and localized labels. Invalid arrays render the error part without a partial list. Replace the array to update; completion is never inferred. |
| `label` | `string` | `'Progress'` | Attribute: label | Accessible navigation name. |
| `pendingLabel` | `string` | `'Not completed'` | Attribute: pending-label | Localized pending-step text. |
| `readOnly` | `boolean` | `false` | Attribute: readonly | Render an ordered status display without interactive buttons. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `summaryLabel` | `string` | `'Step {current} of {total}'` | Attribute: summary-label | Compact count pattern. {current} and {total} are replaced with step counts. |
| `value` | `string` | — | Attribute: value | Current step key. Unknown/removed keys show no current step; application writes are silent. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<string>` | Tentative current value is exposed during dispatch. Cancel to restore it; explicit author writes win. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Direct en-progress-step descriptors; children take precedence over items. |
| `step-{value}` | Optional noninteractive label content for an item, falling back to its label. |
| `summary` | Optional noninteractive compact summary; fallback uses localized summaryLabel and current item label. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Labelled native navigation. |
| `::part(control)` | Native step button, or static surface in read-only mode. |
| `::part(disclosure)` | Native compact disclosure container for the shared step list. |
| `::part(disclosure-control)` | Compact disclosure control. |
| `::part(error)` | Invalid child-authoring feedback. |
| `::part(item)` | One list item. |
| `::part(label)` | Step label. |
| `::part(list)` | Responsive ordered step list. |
| `::part(number)` | One-based step number. |
| `::part(status)` | Textual current/completion/error state. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-button-background` | — | Shared step button fill. |
| `--en-button-radius` | — | Shared button shape. |
| `--en-progress-steps-gap` | — | Space between steps; falls back to shared action spacing. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
