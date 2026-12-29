# Rating (`en-rating`)

> A discrete score with native radio keyboard behavior. Zero represents an explicitly cleared rating.
The clear choice shares a row with the stars when space permits. Stars keep their target sizes and reflow when available width is insufficient.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/rating/](/en-reve/components/rating/)
- **Explicit registration**: `import '@en-reve/elements/define/rating.js';`
- **Class import (pure, registers nothing)**: `import { EnRating } from '@en-reve/elements/rating.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/rating.js';
```

```html
<en-rating id="demo-target" label="Review clarity" value="4" max="5"></en-rating>
```

## When to Use

- Delivering a discrete score with native radio keyboard behavior. Zero represents an explicitly cleared rating.
The clear choice shares a row with the stars when space permits. Stars keep their target sizes and reflow when available width is insufficient. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Form-Associated Custom Element (ElementInternals) with synchronous cancelable en-change staging/rollback and cross-shadow ARIA label forwarding.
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
| `description` | `string` | `''` | Property: description | Supporting text associated with the native control or group. |
| `disabled` | `boolean` | `false` | Property: disabled | Disable interaction and omit the entry from form data. |
| `error` | `string` | — | Property: error | Application-supplied error; sets custom validity until explicitly cleared. |
| `label` | `string` | `''` | Property: label | Plain-text label fallback when no label content is slotted. |
| `max` | `number` | `5` | Property: max | Maximum discrete score, constrained to 1–10. |
| `name` | `string` | `''` | Property: name | The form entry name. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `number` | — | Property: defaultValue | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `defaultValue` | `number` | — | Attribute: value | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text associated with the native control or group. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Disable interaction and omit the entry from form data. |
| `error` | `string` | — | Attribute: error | Application-supplied error; sets custom validity until explicitly cleared. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `label` | `string` | `''` | Attribute: label | Plain-text label fallback when no label content is slotted. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `max` | `number` | `5` | Attribute: max | Maximum discrete score, constrained to 1–10. |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | The form entry name. |
| `optionLabel` | `(value: number, max: number) => string` | `(value, max) => value === 0 ? 'No rating' : `${value} of ${max} stars`` | JavaScript property | Localizable accessible label formatter for each score. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `number` | — | JavaScript property | Current numeric value; user changes are tentative during en-change. The value attribute defines the reset default. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<number>` | Tentative, cancelable change; the property and form data expose the proposed state during dispatch. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | The visible rating label. |
| `description` | Supporting text; falls back to the description attribute/property. |
| `label` | Preferred visible rating label; falls back to the default slot and then the label attribute. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(clear-option)` | The visible no-rating choice. |
| `::part(control)` | A native score radio. |
| `::part(description)` | Supporting text. |
| `::part(error)` | Associated application or constraint validation feedback. |
| `::part(field)` | The native fieldset. |
| `::part(label)` | The fieldset legend. |
| `::part(option)` | One score target, including the clear choice. |
| `::part(options)` | All score choices, with the clear choice before the stars. |
| `::part(star)` | The decorative star indicator. |
| `::part(star-filled)` | A decorative star included in the current score; refines the star Part, including while disabled. |
| `::part(star-option)` | A square positive-score target; excludes the clear choice. |
| `::part(star-options)` | The compact, wrapping row of positive score choices. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-color-action-text` | — | Selected rating color. |
| `--en-rating-press-duration` | — | rating held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-rating-pressed-background` | — | rating held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-rating-pressed-color` | — | rating held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-rating-pressed-offset` | — | rating held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-rating-pressed-scale` | — | rating held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-rating-pressed-shadow` | — | rating held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-rating-release-duration` | — | rating held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-rating-star-radius` | — | Positive-score target and focus contour radius; defaults to the control radius. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `checkValidity` | — |
| `focus` | — |
| `reportValidity` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
