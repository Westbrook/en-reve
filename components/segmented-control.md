# Segmented Control (`en-segmented-control`)

> A compact selection among two or more named alternatives. One native radio group provides a single Tab entry.
Arrow/Home/End navigation proposes selection; entering focus alone never changes the value.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/segmented-control/](/en-reve/components/segmented-control/)
- **Explicit registration**: `import '@en-reve/elements/define/segmented-control.js';`, `import '@en-reve/elements/define/segmented-item.js';`
- **Class import (pure, registers nothing)**: `import { EnSegmentedControl } from '@en-reve/elements/segmented-control.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/segmented-control.js';
import '@en-reve/elements/define/segmented-item.js';
```

```html
<en-segmented-control id="demo-target" label="Canvas view" value="design">
  <en-segmented-item value="design">Design</en-segmented-item>
  <en-segmented-item value="prototype">Prototype</en-segmented-item>
  <en-segmented-item value="inspect">Inspect</en-segmented-item>
</en-segmented-control>
```

## When to Use

- Mutually exclusive 2–5 option view or mode switches (density, alignment, chart metric) where all choices fit on one line.

## When Not to Use

- Lists with more than 5 options or long labels — use <en-select> or <en-radio-group> so labels never truncate.

## Anatomy & Child Registration

- **Semantic owner**: Form-Associated Custom Element (ElementInternals) with synchronous cancelable en-change staging/rollback and cross-shadow ARIA label forwarding.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/segmented-item.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/segmented-item.js`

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
| `description` | `string` | `''` | Property: description | Supporting text associated with the group. |
| `disabled` | `boolean` | `false` | Property: disabled | Disable every choice and omit the field from form data. |
| `error` | `string` | — | Property: error | Application-supplied error; sets custom validity until explicitly cleared. |
| `label` | `string` | `''` | Property: label | The visible legend fallback when the label slot is unused. |
| `name` | `string` | `''` | Property: name | The outer form entry name. |
| `required` | `boolean` | `false` | Property: required | Require a value matching an enabled supplied choice. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `'Please select an option.'` | Property: validationText | Localizable message used when a required group has no matching value. |
| `value` | `string` | — | Property: defaultValue | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `defaultValue` | `string` | — | Attribute: value | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text associated with the group. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Disable every choice and omit the field from form data. |
| `error` | `string` | — | Attribute: error | Application-supplied error; sets custom validity until explicitly cleared. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `items` | `readonly SegmentedItem[]` | `[]` | JavaScript property | Supply two or more choices with unique nonempty values and visible labels. Replace the array to update it. |
| `label` | `string` | `''` | Attribute: label | The visible legend fallback when the label slot is unused. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | The outer form entry name. |
| `required` | `boolean` | `false` | Attribute: required; Reflects to attribute | Require a value matching an enabled supplied choice. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `'Please select an option.'` | Attribute: validation-text | Localizable message used when a required group has no matching value. |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `string` | — | JavaScript property | Current selection. Property writes are silent; the value attribute defines the reset default. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<string>` | Tentative, cancelable change; the property and form data expose the proposed state during dispatch. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Direct en-segmented-item children; their noninteractive labels retain authored nodes. |
| `description` | Supporting text; falls back to the description attribute/property. |
| `label` | The visible group label, falling back to the label attribute. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | The visually hidden native radio. |
| `::part(description)` | Supporting text. |
| `::part(error)` | Invalid child-authoring feedback, when present. |
| `::part(field)` | The semantic fieldset. |
| `::part(label)` | The group legend. |
| `::part(option)` | One choice's target and selected/focus indicator. |
| `::part(option-disabled)` | Disabled choice, including group disability. |
| `::part(option-enabled)` | Choice available for interaction. |
| `::part(option-end)` | Last visible choice; logical trailing corners. |
| `::part(option-joined)` | A choice after the first visible choice; shared seam. |
| `::part(option-label)` | The visible choice text. |
| `::part(option-selected)` | Currently selected choice. |
| `::part(option-start)` | First visible choice; logical leading corners. |
| `::part(options)` | The connected choice layout. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-color-action-text` | — | Selected choice text. |
| `--en-color-boundary` | — | Selected choice boundary. |
| `--en-color-focus` | — | Focus indicator color. |
| `--en-color-selected` | — | Hovered choice surface. |
| `--en-color-surface` | — | Selected choice surface. |
| `--en-control-radius` | — | Shared outer control radius; inner choice corners derive from its inset. |
| `--en-font-label-strong-weight` | — | Selected choice emphasis. |
| `--en-segmented-control-frame-inset` | — | Padding inside the frame border; larger shared-scope values may grow comparable controls to preserve option targets. |
| `--en-segmented-press-duration` | — | segmented held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-segmented-pressed-background` | — | segmented held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-segmented-pressed-border-color` | — | segmented held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-segmented-pressed-color` | — | segmented held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-segmented-pressed-offset` | — | segmented held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-segmented-pressed-scale` | — | segmented held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-segmented-pressed-shadow` | — | segmented held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-segmented-release-duration` | — | segmented held-state refinement; geometry is bounded and reduced motion wins. |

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
