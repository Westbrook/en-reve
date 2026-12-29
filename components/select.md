# Select (`en-select`)

> A labeled native single select. Direct en-select-option descriptors take precedence over items.
The parent renders private native options; descriptor nodes are metadata, not native options.
Cancel en-change to reject a provisional selection; author value writes remain authoritative.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/select/](/en-reve/components/select/)
- **Explicit registration**: `import '@en-reve/elements/define/select.js';`, `import '@en-reve/elements/define/select-option.js';`
- **Class import (pure, registers nothing)**: `import { EnSelect } from '@en-reve/elements/select.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/select.js';
import '@en-reve/elements/define/select-option.js';
```

```html
<en-select id="demo-target" label="Density preset" value="comfortable" style="inline-size:min(100%,18rem)">
  <en-select-option value="compact">Compact</en-select-option>
  <en-select-option value="comfortable">Comfortable</en-select-option>
  <en-select-option value="spacious">Spacious</en-select-option>
</en-select>
```

## When to Use

- Choosing one (or multiple) values from a finite option set inside forms or compact toolbars.
- Standardized form participation with required validation and cancelable en-change transactions.

## When Not to Use

- 2–3 short mutually visible choices where seeing all options immediately reduces clicks — prefer <en-radio-group> or <en-segmented-control>.
- Triggering imperative commands (like Export or Delete) — use <en-menu> instead of a select dropdown.

## Anatomy & Child Registration

- **Semantic owner**: Form-Associated Custom Element (ElementInternals) with synchronous cancelable en-change staging/rollback and cross-shadow ARIA label forwarding.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/select-option.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/select-option.js`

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
| `description` | `string` | `''` | Property: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `error` | `string` | `''` | Property: error | Application-supplied error; sets custom validity until cleared. |
| `label` | `string` | `''` | Property: label | Fallback visible label when no content is assigned to the label slot. |
| `name` | `string` | `''` | Property: name | Successful form control name. |
| `placeholder` | `string` | `''` | Property: placeholder | — |
| `required` | `boolean` | `false` | Property: required | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `''` | Property: validationText | Localized constraint-message override; text alone never invalidates a control. |
| `value` | `string` | — | Property: defaultValue | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `defaultValue` | `string` | — | Attribute: value | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text read with the control. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `error` | `string` | `''` | Attribute: error | Application-supplied error; sets custom validity until cleared. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `items` | `readonly SelectItem[]` | `[]` | JavaScript property | Native option descriptions; labels are rendered as text, never HTML. Values should be unique. |
| `label` | `string` | `''` | Attribute: label | Fallback visible label when no content is assigned to the label slot. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | Successful form control name. |
| `placeholder` | `string` | `''` | Attribute: placeholder | — |
| `required` | `boolean` | `false` | Attribute: required; Reflects to attribute | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `''` | Attribute: validation-text | Localized constraint-message override; text alone never invalidates a control. |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `string` | — | JavaScript property | Accepted string value. Assigning even the same value explicitly reconciles a different draft. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('../events.js').FieldChangeEvent` | Cancelable selection change; provisional value and form data are available during dispatch. |
| `en-input` | `import('../events.js').DraftInputEvent` | Current native selected draft. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Direct en-select-option descriptors; their content supplies plain option labels. |
| `description` | Supporting text; falls back to the description attribute/property. |
| `label` | Visible field label; falls back to label. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | Native select. |
| `::part(control-invalid)` | Native control while associated application or reported constraint feedback is visible. |
| `::part(description)` | Supporting text. |
| `::part(error)` | Validation feedback. |
| `::part(field)` | Field layout. |
| `::part(focus-frame)` | Noninteractive field frame supporting the supplemental focus accent. |
| `::part(label)` | Visible label. |
| `::part(option)` | Native option; picker styling depends on browser support. |
| `::part(selected-button)` | Native customizable-select button; browser-owned interaction. |
| `::part(selected-content)` | Selected label, truncated independently of the caret. |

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
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the select control frame; invalid, disabled and forced colors take precedence. |
| `--en-input-color` | — | Field text falling back to the shared control color. |
| `--en-input-focus-accent-color` | — | Color of the optional bottom focus accent on the field frame. |
| `--en-input-focus-accent-width` | — | Thickness of the optional bottom focus accent on the field frame. |
| `--en-input-focus-color` | — | Color of the immediate input-family focus contour. |
| `--en-input-focus-halo-color` | — | Color of the supplemental input-family focus halo. |
| `--en-input-focus-halo-width` | — | Width of the supplemental input-family focus halo. |
| `--en-input-focus-offset` | — | Offset of the immediate input-family focus contour. |
| `--en-input-focus-width` | — | Width of the immediate input-family focus contour. |
| `--en-input-hover-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the select control frame on hover-capable devices. |
| `--en-input-inline-padding` | — | Text-editor inline padding; takes precedence over shared control-inline-padding. |
| `--en-input-invalid-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-invalid-border-width` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-radius` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-option-background` | — | Broad option fill fallback in the enhanced native picker. |
| `--en-option-block-padding` | — | Option block inset; content and interaction targets may increase row height. |
| `--en-option-color` | — | Broad option text fallback in the enhanced native picker. |
| `--en-option-disabled-background` | — | Disabled option fill; refines the broad option override. |
| `--en-option-disabled-color` | — | Disabled option text; refines the broad option override. |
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
| `--en-option-pressed-background` | — | Pressed option fill; refines the broad option override. |
| `--en-option-pressed-color` | — | Pressed option text; refines the broad option override. |
| `--en-option-radius` | — | Option corners; otherwise derived from the effective list surface inset and radius. |
| `--en-option-rest-background` | — | Rest option fill; refines the broad option override. |
| `--en-option-rest-color` | — | Rest option text; refines the broad option override. |
| `--en-option-selected-background` | — | Selected option fill; refines the broad option override. |
| `--en-option-selected-color` | — | Selected option text; refines the broad option override. |
| `--en-option-selected-font-weight` | — | Selected option weight, independent of its checkmark and fill. |
| `--en-overlay-background` | — | Shared overlay fill fallback for the option list. |
| `--en-overlay-border-color` | — | Shared overlay boundary fallback for the option list. |
| `--en-overlay-color` | — | Shared overlay text fallback for the option list. |
| `--en-overlay-max-block-size` | — | Shared overlay height ceiling fallback for the option list. |
| `--en-overlay-padding` | — | Shared overlay inset fallback for the option list. |
| `--en-overlay-radius` | — | Shared overlay corner fallback for the option list. |
| `--en-select-appearance` | — | Enhanced picker appearance where supported; auto retains the platform picker. |
| `--en-select-press-duration` | — | select held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-select-pressed-background` | — | select held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-select-pressed-color` | — | select held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-select-pressed-offset` | — | select held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-select-pressed-scale` | — | select held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-select-pressed-shadow` | — | select held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-select-release-duration` | — | select held-state refinement; geometry is bounded and reduced motion wins. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `blur` | — |
| `checkValidity` | — |
| `focus` | — |
| `reportValidity` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
