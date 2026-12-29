# Textarea (`en-textarea`)

> A labeled native multiline editor. Drafts remain native during composition and application updates.
The label slot falls back to label; internal textarea markup is private.
Use

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/textarea/](/en-reve/components/textarea/)
- **Explicit registration**: `import '@en-reve/elements/define/textarea.js';`
- **Class import (pure, registers nothing)**: `import { EnTextarea } from '@en-reve/elements/textarea.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/textarea.js';
```

```html
<en-textarea id="demo-target" label="Release notes" rows="3" value="Zero-CLS SSR/DSD hydration verified across 180 samples." style="inline-size:min(100%,24rem)"></en-textarea>
```

## When to Use

- Delivering a labeled native multiline editor. Drafts remain native during composition and application updates.
The label slot falls back to label; internal textarea markup is private.
Use with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `Enter / Blur` | Commits tentative edits via synchronous cancelable en-change. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `autocomplete` | `string` | `''` | Property: autocomplete | Native autocomplete purpose, such as email or current-password. |
| `description` | `string` | `''` | Property: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `error` | `string` | `''` | Property: error | Application-supplied error; sets custom validity until cleared. |
| `inputmode` | `string` | `''` | Property: inputMode | — |
| `label` | `string` | `''` | Property: label | Fallback visible label when no content is assigned to the label slot. |
| `maxlength` | `number \| undefined` | `undefined` | Property: maxLength | — |
| `minlength` | `number \| undefined` | `undefined` | Property: minLength | — |
| `name` | `string` | `''` | Property: name | Successful form control name. |
| `placeholder` | `string` | `''` | Property: placeholder | — |
| `readonly` | `boolean` | `false` | Property: readOnly | Preserve focus and text selection while preventing edits. |
| `required` | `boolean` | `false` | Property: required | — |
| `rows` | `number` | `3` | Property: rows | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `''` | Property: validationText | Localized constraint-message override; text alone never invalidates a control. |
| `value` | `string` | — | Property: defaultValue | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `autocomplete` | `string` | `''` | Attribute: autocomplete | Native autocomplete purpose, such as email or current-password. |
| `defaultValue` | `string` | — | Attribute: value | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `error` | `string` | `''` | Attribute: error | Application-supplied error; sets custom validity until cleared. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `inputMode` | `string` | `''` | Attribute: inputmode | — |
| `label` | `string` | `''` | Attribute: label | Fallback visible label when no content is assigned to the label slot. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `maxLength` | `number \| undefined` | `undefined` | Attribute: maxlength | — |
| `minLength` | `number \| undefined` | `undefined` | Attribute: minlength | — |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | Successful form control name. |
| `placeholder` | `string` | `''` | Attribute: placeholder | — |
| `readOnly` | `boolean` | `false` | Attribute: readonly; Reflects to attribute | Preserve focus and text selection while preventing edits. |
| `required` | `boolean` | `false` | Attribute: required; Reflects to attribute | — |
| `rows` | `number` | `3` | Attribute: rows | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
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
| `description` | Supporting text; falls back to the description attribute/property. |
| `label` | Visible field label; falls back to label. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | Native textarea. |
| `::part(control-invalid)` | Native control while associated application or reported constraint feedback is visible. |
| `::part(description)` | Supporting text. |
| `::part(error)` | Validation feedback. |
| `::part(field)` | Field layout. |
| `::part(focus-frame)` | Noninteractive field frame supporting the supplemental focus accent. |
| `::part(label)` | Visible label. |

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
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the multiline editor frame; invalid, disabled and forced colors take precedence. |
| `--en-input-color` | — | Field text falling back to the shared control color. |
| `--en-input-focus-accent-color` | — | Color of the optional bottom focus accent on the field frame. |
| `--en-input-focus-accent-width` | — | Thickness of the optional bottom focus accent on the field frame. |
| `--en-input-focus-color` | — | Color of the immediate input-family focus contour. |
| `--en-input-focus-halo-color` | — | Color of the supplemental input-family focus halo. |
| `--en-input-focus-halo-width` | — | Width of the supplemental input-family focus halo. |
| `--en-input-focus-offset` | — | Offset of the immediate input-family focus contour. |
| `--en-input-focus-width` | — | Width of the immediate input-family focus contour. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the multiline editor frame on hover-capable devices. |
| `--en-input-inline-padding` | — | Text-editor inline padding; takes precedence over shared control-inline-padding. |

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
