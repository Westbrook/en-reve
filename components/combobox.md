# Combobox (`en-combobox`)

> An editable, single-selection finite catalog. Value is an accepted item ID;
native text is a temporary filter and never implicitly accepts an option.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/combobox/](/en-reve/components/combobox/)
- **Explicit registration**: `import '@en-reve/elements/define/combobox.js';`
- **Class import (pure, registers nothing)**: `import { EnCombobox } from '@en-reve/elements/combobox.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/combobox.js';

const el = document.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'ada', label: 'Ada Lovelace' },
    { value: 'grace', label: 'Grace Hopper' },
    { value: 'alan', label: 'Alan Turing' },
    { value: 'margaret', label: 'Margaret Hamilton' },
  ];
}
```

```html
<en-combobox id="demo-target" label="Assign reviewer" placeholder="Type a name…" style="inline-size:min(100%,20rem)"></en-combobox>
```

## When to Use

- Choosing one (or multiple) values from a finite option set inside forms or compact toolbars.
- Large option catalogs where type-ahead filtering accelerates selection.

## When Not to Use

- 2–3 short mutually visible choices where seeing all options immediately reduces clicks — prefer <en-radio-group> or <en-segmented-control>.
- Triggering imperative commands (like Export or Delete) — use <en-menu> instead of a select dropdown.

## Anatomy & Child Registration

- **Semantic owner**: Form-Associated Custom Element (ElementInternals) with synchronous cancelable en-change staging/rollback and cross-shadow ARIA label forwarding.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Enter / Space / ArrowDown` | Opens the option list or focuses the active option. |
| `ArrowDown / ArrowUp` | Navigates options in the popup list. |
| `Enter` | Commits the highlighted option and dispatches cancelable en-change. |
| `Escape` | Closes the popup list while keeping the previously accepted value. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `autocomplete` | `string` | `'off'` | Property: autocomplete | Native autocomplete hint; defaults to off for this finite catalog filter. |
| `description` | `string` | `''` | Property: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `empty-text` | `string` | `'No matching options.'` | Property: emptyText | — |
| `error` | `string` | `''` | Property: error | Application-supplied error; sets custom validity until cleared. |
| `label` | `string` | `''` | Property: label | Fallback visible label when no content is assigned to the label slot. |
| `load-error` | `string` | `''` | Property: loadError | External result failure; separate from the field's validation error. |
| `loading` | `boolean` | `false` | Property: loading | External pending state; suggestions cannot be accepted while true. |
| `loading-text` | `string` | `'Loading options.'` | Property: loadingText | — |
| `name` | `string` | `''` | Property: name | Successful form control name. |
| `no-room-text` | `string` | `'Suggestions cannot be shown in the available space.'` | Property: noRoomText | Localized feedback after persistent lack of usable popup space; not a validation error. |
| `placeholder` | `string` | `''` | Property: placeholder | — |
| `readonly` | `boolean` | `false` | Property: readOnly | — |
| `required` | `boolean` | `false` | Property: required | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `toggle-label` | `string` | `'Show options'` | Property: toggleLabel | — |
| `validation-text` | `string` | `'Choose an option from the list.'` | Property: validationText | Localized constraint-message override; text alone never invalidates a control. |
| `value` | `string` | — | Property: defaultValue | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `autocomplete` | `string` | `'off'` | Attribute: autocomplete | Native autocomplete hint; defaults to off for this finite catalog filter. |
| `defaultValue` | `string` | — | Attribute: value | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `emptyText` | `string` | `'No matching options.'` | Attribute: empty-text | — |
| `error` | `string` | `''` | Attribute: error | Application-supplied error; sets custom validity until cleared. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `items` | `readonly ComboboxItem[]` | — | JavaScript property | Replace the finite catalog. Item values must be unique; an authored empty value permits clearing. |
| `label` | `string` | `''` | Attribute: label | Fallback visible label when no content is assigned to the label slot. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `loadError` | `string` | `''` | Attribute: load-error | External result failure; separate from the field's validation error. |
| `loading` | `boolean` | `false` | Attribute: loading | External pending state; suggestions cannot be accepted while true. |
| `loadingText` | `string` | `'Loading options.'` | Attribute: loading-text | — |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | Successful form control name. |
| `noRoomText` | `string` | `'Suggestions cannot be shown in the available space.'` | Attribute: no-room-text | Localized feedback after persistent lack of usable popup space; not a validation error. |
| `placeholder` | `string` | `''` | Attribute: placeholder | — |
| `readOnly` | `boolean` | `false` | Attribute: readonly; Reflects to attribute | — |
| `required` | `boolean` | `false` | Attribute: required; Reflects to attribute | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `toggleLabel` | `string` | `'Show options'` | Attribute: toggle-label | — |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `'Choose an option from the list.'` | Attribute: validation-text | Localized constraint-message override; text alone never invalidates a control. |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `string` | — | JavaScript property | Accepted option ID. Author writes, including the same ID, silently restore its label. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('../events.js').FieldChangeEvent` | Cancelable accepted-ID change; provisional value and form data are available during dispatch. |
| `en-input` | `import('../events.js').DraftInputEvent` | Native query draft with value, isComposing and inputType; value is not an item ID. |

## Slots

| Slot | Description |
| --- | --- |
| `description` | Supporting text, falling back to description. |
| `label` | Visible field label, falling back to label. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | Native textbox with combobox semantics. |
| `::part(control-invalid)` | Native textbox while associated application or reported constraint feedback is visible. |
| `::part(description)` | Associated supporting text. |
| `::part(error)` | Associated validation feedback. |
| `::part(field)` | Complete field layout. |
| `::part(focus-frame)` | Noninteractive field frame supporting the supplemental focus accent. |
| `::part(label)` | Same-shadow native label. |
| `::part(listbox)` | Same-shadow suggestion list. |
| `::part(option)` | Plain-text selectable result. |
| `::part(option-active)` | Keyboard candidate; additive to option and independent of selection. |
| `::part(option-disabled)` | Unavailable option; additive to option. |
| `::part(option-indicator)` | Decorative selection checkmark. |
| `::part(option-label)` | Plain-text result label. |
| `::part(option-selected)` | Accepted option; additive to option. |
| `::part(popup)` | Native manual popover, or inline fallback surface. |
| `::part(space-status)` | Polite, persistent no-room feedback outside the popup; empty before needed. |
| `::part(status)` | Loading, failure or no-results text outside the listbox. |
| `::part(trigger)` | Native disclosure button, outside the sequential Tab order. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-combobox-trigger-press-duration` | — | combobox-trigger held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-combobox-trigger-pressed-background` | — | combobox-trigger held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-combobox-trigger-pressed-color` | — | combobox-trigger held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-combobox-trigger-pressed-offset` | — | combobox-trigger held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-combobox-trigger-pressed-scale` | — | combobox-trigger held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-combobox-trigger-pressed-shadow` | — | combobox-trigger held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-combobox-trigger-release-duration` | — | combobox-trigger held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-control-radius` | — | Textbox frame radius. |
| `--en-duration-enter` | — | Optional native surface entry paint duration (0–500ms). |
| `--en-duration-exit` | — | Optional native surface exit paint duration (0–500ms); never delays state or focus. |
| `--en-duration-focus-enter` | — | Entry duration for supplemental focus decoration; the focus contour appears immediately. |
| `--en-duration-focus-exit` | — | Exit duration for supplemental focus decoration. |
| `--en-ease-enter` | — | Native surface entry easing. |
| `--en-ease-exit` | — | Native surface exit easing. |
| `--en-ease-focus-enter` | — | Entry easing for supplemental focus decoration. |
| `--en-ease-focus-exit` | — | Exit easing for supplemental focus decoration. |
| `--en-input-background` | — | Input fill; takes precedence over the shared control default. |
| `--en-input-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-border-width` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the query input frame; invalid, disabled and forced colors take precedence. |
| `--en-input-color` | — | Input text; takes precedence over the shared control default. |
| `--en-input-focus-accent-color` | — | Color of the optional bottom focus accent on the field frame. |
| `--en-input-focus-accent-width` | — | Thickness of the optional bottom focus accent on the field frame. |
| `--en-input-focus-color` | — | Color of the immediate input-family focus contour. |
| `--en-input-focus-halo-color` | — | Color of the supplemental input-family focus halo. |
| `--en-input-focus-halo-width` | — | Width of the supplemental input-family focus halo. |
| `--en-input-focus-offset` | — | Offset of the immediate input-family focus contour. |
| `--en-input-focus-width` | — | Width of the immediate input-family focus contour. |
| `--en-input-hover-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the query input frame on hover-capable devices. |
| `--en-input-inline-padding` | — | Input inset before reserving the disclosure target. |
| `--en-input-invalid-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-invalid-border-width` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-radius` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-option-active-background` | — | Keyboard candidate paint; independent of committed selection and its persistent focus contour. |
| `--en-option-active-color` | — | Keyboard candidate paint; independent of committed selection and its persistent focus contour. |
| `--en-option-background` | — | Result row fill. |
| `--en-option-block-padding` | — | Option block inset; content and interaction targets may increase row height. |
| `--en-option-color` | — | Result row text color. |
| `--en-option-disabled-background` | — | Disabled option fill; refines the broad option override. |
| `--en-option-disabled-color` | — | Disabled option text; refines the broad option override. |
| `--en-option-focus-color` | — | Immediate primary focus contour color. |
| `--en-option-focus-halo-color` | — | Supplemental focus halo color; alpha is supported. |
| `--en-option-focus-halo-width` | — | Supplemental outer focus halo width. |
| `--en-option-focus-offset` | — | Signed primary focus contour offset. |
| `--en-option-focus-width` | — | Immediate primary focus contour width. |
| `--en-option-font-weight` | — | Ordinary option weight. |
| `--en-option-hover-background` | — | Hover option fill; refines the broad option override. |
| `--en-option-hover-color` | — | Hover option text; refines the broad option override. |
| `--en-option-inline-padding` | — | Option inline inset, independent of the trigger when set. |
| `--en-option-list-background` | — | Option-list surface fill; falls back to the shared overlay hook. |
| `--en-option-list-border-color` | — | Option-list boundary, independent of field and dialog boundaries. |
| `--en-option-list-color` | — | Option-list surface text; falls back to the shared overlay hook. |
| `--en-option-list-gap` | — | Spacing between options. |
| `--en-option-list-max-block-size` | — | Option-list height ceiling; available viewport space remains an upper bound. |
| `--en-option-list-padding` | — | Option-list surface inset, independent of dialog padding. |
| `--en-option-list-radius` | — | Option-list surface corners, independent of the trigger and dialog. |
| `--en-option-list-shadow` | — | Option-list elevation; system colors retain a visible boundary. |
| `--en-option-press-duration` | — | option held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-option-pressed-background` | — | Pressed option fill; refines the broad option override. |
| `--en-option-pressed-color` | — | Pressed option text; refines the broad option override. |
| `--en-option-pressed-offset` | — | option held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-option-pressed-scale` | — | option held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-option-pressed-shadow` | — | option held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-option-radius` | — | Option corners; otherwise derived from the effective list surface inset and radius. |
| `--en-option-release-duration` | — | option held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-option-rest-background` | — | Rest option fill; refines the broad option override. |
| `--en-option-rest-color` | — | Rest option text; refines the broad option override. |
| `--en-option-selected-background` | — | Selected option fill; refines the broad option override. |
| `--en-option-selected-color` | — | Selected option text; refines the broad option override. |
| `--en-option-selected-font-weight` | — | Selected option weight, independent of its checkmark and fill. |
| `--en-overlay-background` | — | Popup surface fill. |
| `--en-overlay-border-color` | — | Shared overlay boundary fallback for the option list. |
| `--en-overlay-color` | — | Shared overlay text fallback for the option list. |
| `--en-overlay-max-block-size` | — | Popup height ceiling, also limited by available viewport space. |
| `--en-overlay-padding` | — | Shared overlay inset fallback for the option list. |
| `--en-overlay-radius` | — | Shared overlay corner fallback for the option list. |
| `--en-popup-enter-duration` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-popup-enter-ease` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-popup-exit-duration` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-popup-exit-ease` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `blur` | — |
| `checkValidity` | — |
| `focus` | — |
| `reportValidity` | — |
| `select` | Select the displayed native text; this does not accept a catalog option. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
