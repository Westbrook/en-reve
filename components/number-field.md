# Number Field (`en-number-field`)

> Native number editing plus keyboard-operable decrement/increment buttons.
Accepted value is a string, including the empty string; bounds and stepping use native number semantics.
Label slots prefer consumer content and fall back to the corresponding label properties.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/number-field/](/en-reve/components/number-field/)
- **Explicit registration**: `import '@en-reve/elements/define/number-field.js';`
- **Class import (pure, registers nothing)**: `import { EnNumberField } from '@en-reve/elements/number-field.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/number-field.js';
```

```html
<en-number-field id="demo-target" label="Grid columns" value="12" min="1" max="24" step="1"></en-number-field>
```

## When to Use

- Delivering native number editing plus keyboard-operable decrement/increment buttons.
Accepted value is a string, including the empty string; bounds and stepping use native number semantics.
Label slots prefer consumer content and fall back to the corresponding label properties. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Native text/numeric <input> or <textarea> owned by EditingController (preserving live drafts, cursor selection, and IME composition) + ElementInternals Form-Associated Custom Element (FACE) + shadowRootOptions.referenceTarget = "control".
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Standard text & IME keys` | Managed natively via EditingController; active IME composition is never clobbered by reactive updates. |
| `ArrowUp / ArrowDown` | Increments or decrements the numeric value by step. |
| `Enter / Blur` | Commits tentative edits via synchronous cancelable en-change. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `autocomplete` | `string` | `''` | Property: autocomplete | Native autocomplete purpose, such as email or current-password. |
| `decrement-label` | `string` | `'Decrease value'` | Property: decrementLabel | — |
| `description` | `string` | `''` | Property: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `error` | `string` | `''` | Property: error | Application-supplied error; sets custom validity until cleared. |
| `increment-label` | `string` | `'Increase value'` | Property: incrementLabel | — |
| `inputmode` | `string` | `''` | Property: inputMode | — |
| `label` | `string` | `''` | Property: label | Fallback visible label when no content is assigned to the label slot. |
| `max` | `number \| undefined` | `undefined` | Property: max | — |
| `min` | `number \| undefined` | `undefined` | Property: min | — |
| `name` | `string` | `''` | Property: name | Successful form control name. |
| `placeholder` | `string` | `''` | Property: placeholder | — |
| `readonly` | `boolean` | `false` | Property: readOnly | Preserve focus and text selection while preventing edits. |
| `required` | `boolean` | `false` | Property: required | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `1` | Property: step | — |
| `validation-text` | `string` | `''` | Property: validationText | Localized constraint-message override; text alone never invalidates a control. |
| `value` | `string` | — | Property: defaultValue | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `autocomplete` | `string` | `''` | Attribute: autocomplete | Native autocomplete purpose, such as email or current-password. |
| `decrementLabel` | `string` | `'Decrease value'` | Attribute: decrement-label | — |
| `defaultValue` | `string` | — | Attribute: value | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `error` | `string` | `''` | Attribute: error | Application-supplied error; sets custom validity until cleared. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `incrementLabel` | `string` | `'Increase value'` | Attribute: increment-label | — |
| `inputMode` | `string` | `''` | Attribute: inputmode | — |
| `label` | `string` | `''` | Attribute: label | Fallback visible label when no content is assigned to the label slot. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `max` | `number \| undefined` | `undefined` | Attribute: max | — |
| `min` | `number \| undefined` | `undefined` | Attribute: min | — |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | Successful form control name. |
| `placeholder` | `string` | `''` | Attribute: placeholder | — |
| `readOnly` | `boolean` | `false` | Attribute: readonly; Reflects to attribute | Preserve focus and text selection while preventing edits. |
| `required` | `boolean` | `false` | Attribute: required; Reflects to attribute | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `1` | Attribute: step | — |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `''` | Attribute: validation-text | Localized constraint-message override; text alone never invalidates a control. |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `string` | — | JavaScript property | Accepted string value. Assigning even the same value explicitly reconciles a different draft. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('../events.js').FieldChangeEvent` | Cancelable accepted-value change; provisional value and form data are available during dispatch. |
| `en-input` | `import('../events.js').DraftInputEvent` | Current native editing draft and composition state. |

## Slots

| Slot | Description |
| --- | --- |
| `decrement-label` | Accessible decrement action name; falls back to decrement-label. |
| `description` | Supporting text; falls back to the description attribute/property. |
| `increment-label` | Accessible increment action name; falls back to increment-label. |
| `label` | Visible field label; falls back to label. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | Native number input. |
| `::part(control-invalid)` | Native control while associated application or reported constraint feedback is visible. |
| `::part(decrement)` | Decrease button. |
| `::part(description)` | Supporting text. |
| `::part(error)` | Validation feedback. |
| `::part(field)` | Field layout. |
| `::part(focus-frame)` | Noninteractive field frame supporting the supplemental focus accent. |
| `::part(increment)` | Increase button. |
| `::part(label)` | Visible label. |
| `::part(stepper)` | Group containing input and step buttons. |
| `::part(stepper-invalid)` | Group perimeter while associated application or reported constraint feedback is visible. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-control-background` | — | Control background. |
| `--en-control-min-size` | — | Minimum control block size. |
| `--en-control-radius` | — | Control corner radius. |
| `--en-duration-focus-enter` | — | Entry duration for supplemental focus decoration; the focus contour appears immediately. |
| `--en-duration-focus-exit` | — | Exit duration for supplemental focus decoration. |
| `--en-ease-focus-enter` | — | Entry easing for supplemental focus decoration. |
| `--en-ease-focus-exit` | — | Exit easing for supplemental focus decoration. |
| `--en-field-gap` | — | Gap between label, control and supporting text. |
| `--en-input-background` | — | Field fill falling back to the shared control background. |
| `--en-input-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-border-width` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the compound number-field frame; invalid, disabled and forced colors take precedence. |
| `--en-input-color` | — | Field text falling back to the shared control color. |
| `--en-input-focus-accent-color` | — | Color of the optional bottom focus accent on the field frame. |
| `--en-input-focus-accent-width` | — | Thickness of the optional bottom focus accent on the field frame. |
| `--en-input-focus-color` | — | Color of the immediate input-family focus contour. |
| `--en-input-focus-halo-color` | — | Color of the supplemental input-family focus halo. |
| `--en-input-focus-halo-width` | — | Width of the supplemental input-family focus halo. |
| `--en-input-focus-offset` | — | Offset of the immediate input-family focus contour. |
| `--en-input-focus-width` | — | Width of the immediate input-family focus contour. |
| `--en-input-hover-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the compound number-field frame on hover-capable devices. |
| `--en-input-inline-padding` | — | Text-editor inline padding; takes precedence over shared control-inline-padding. |
| `--en-input-invalid-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-invalid-border-width` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-radius` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-number-step-press-duration` | — | number-step held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-number-step-pressed-background` | — | number-step held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-number-step-pressed-offset` | — | number-step held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-number-step-pressed-scale` | — | number-step held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-number-step-pressed-shadow` | — | number-step held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-number-step-release-duration` | — | number-step held-state refinement; geometry is bounded and reduced motion wins. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `blur` | — |
| `checkValidity` | — |
| `focus` | — |
| `reportValidity` | — |
| `select` | Select editable text using native selection behavior where the input type supports it. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
