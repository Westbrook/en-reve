# Radio (`en-radio`)

> A native radio option. Place related options in en-radio-group for cross-shadow selection and arrow-key navigation.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/radio/](/en-reve/components/radio/)
- **Explicit registration**: `import '@en-reve/elements/define/radio.js';`, `import '@en-reve/elements/define/radio-group.js';`
- **Class import (pure, registers nothing)**: `import { EnRadio } from '@en-reve/elements/radio.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/radio.js';
import '@en-reve/elements/define/radio-group.js';
```

```html
<en-radio-group label="Publish cadence" value="weekly">
  <en-radio id="demo-target" value="weekly" label="Weekly release"></en-radio>
  <en-radio value="manual" label="Manual approval"></en-radio>
</en-radio-group>
```

## When to Use

- Delivering a native radio option. Place related options in en-radio-group for cross-shadow selection and arrow-key navigation. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Lighter Native CSS Option (`@en-reve/styles/radio.css`)

For plain HTML forms that do not need custom-element roving state or cancelable en-change transactions, native <fieldset> + <input type="radio"> inputs can consume @en-reve/styles/radio.css.

```html
import '@en-reve/tokens/default.css';
import '@en-reve/styles/radio.css';

// <fieldset><legend>Profile</legend><label><input class="en-radio" type="radio" name="p" value="srgb"> sRGB</label></fieldset>
```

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
| `checked` | `boolean` | — | Property: defaultChecked | Reset default, reflected synchronously to the checked attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Property: description | Supporting text associated with the native input. |
| `disabled` | `boolean` | `false` | Property: disabled | Disable interaction and omit the field from form data. |
| `error` | `string` | — | Property: error | Application-supplied error; sets custom validity until explicitly cleared. |
| `label` | `string` | `''` | Property: label | Plain-text label fallback when no label content is slotted. |
| `name` | `string` | `''` | Property: name | The form entry name. |
| `required` | `boolean` | `false` | Property: required | Require checked state for native form validation. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `''` | Property: validationText | Localized required-constraint message; does not itself invalidate the control. |
| `value` | `string` | `'on'` | Property: value | Submitted value while checked; defaults to on. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `checked` | `boolean` | — | JavaScript property | Current checked state; user changes are tentative during en-change. The checked attribute defines the reset default. |
| `defaultChecked` | `boolean` | — | Attribute: checked | Reset default, reflected synchronously to the checked attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text associated with the native input. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Disable interaction and omit the field from form data. |
| `error` | `string` | — | Attribute: error | Application-supplied error; sets custom validity until explicitly cleared. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `label` | `string` | `''` | Attribute: label | Plain-text label fallback when no label content is slotted. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | The form entry name. |
| `required` | `boolean` | `false` | Attribute: required; Reflects to attribute | Require checked state for native form validation. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `''` | Attribute: validation-text | Localized required-constraint message; does not itself invalidate the control. |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `string` | `'on'` | Attribute: value | Submitted value while checked; defaults to on. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<boolean>` | Tentative, cancelable change; the property and form data expose the proposed state during dispatch. Grouped options route selection to their group. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | The visible option label. |
| `description` | Supporting text; falls back to the description attribute/property. |
| `label` | Preferred visible option label; falls back to the default slot and then the label attribute. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | The native radio. |
| `::part(control-invalid)` | Native control while associated application or reported constraint feedback is visible. |
| `::part(description)` | Supporting text. |
| `::part(error)` | Associated application or constraint validation feedback. |
| `::part(field)` | The option field. |
| `::part(label)` | The associated option label. |
| `::part(label-text)` | Label content referenced by the native control; plain labels may be visually omitted with display:none. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-choice-label-color` | — | Optional visible label text color and fallback for label state hooks; descriptions and errors keep their own paint. |
| `--en-choice-label-disabled-color` | — | Optional disabled label color; native fieldset and group disabling take precedence over enabled states. |
| `--en-choice-label-focus-color` | — | Optional label color while the native input is focus-visible; ordinary focus does not activate it. |
| `--en-choice-label-hover-color` | — | Optional enabled label hover color. |
| `--en-choice-label-pressed-color` | — | Optional enabled control or associated label held color. |
| `--en-choice-size` | — | Optional family presentation; see the customization registry. |
| `--en-color-action` | — | Default selected radio color when no radio-specific override is set. |
| `--en-radio-press-duration` | — | radio held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-radio-pressed-border-color` | — | radio held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-radio-pressed-offset` | — | radio held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-radio-pressed-scale` | — | radio held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-radio-pressed-shadow` | — | radio held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-radio-release-duration` | — | radio held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-radio-selected-color` | — | Optional checked rim and dot color. Disabled, focus and forced-color states retain their own roles. |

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
