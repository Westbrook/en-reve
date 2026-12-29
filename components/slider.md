# Slider (`en-slider`)

> A numeric setting with immediate range adjustment and an optional exact-value editor.
Authoritative values clamp/snap to the range lattice; invalid text drafts remain editable.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/slider/](/en-reve/components/slider/)
- **Explicit registration**: `import '@en-reve/elements/define/slider.js';`
- **Class import (pure, registers nothing)**: `import { EnSlider } from '@en-reve/elements/slider.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/slider.js';
```

```html
<en-slider id="demo-target" label="Layer opacity" min="0" max="100" value="78" show-value style="inline-size:min(100%,22rem)"></en-slider>
```

## When to Use

- Delivering a numeric setting with immediate range adjustment and an optional exact-value editor.
Authoritative values clamp/snap to the range lattice; invalid text drafts remain editable. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `editable` | `boolean` | `false` | Property: editable | Add a native exact-value editor. Typing remains a draft until change, blur or Enter. |
| `editor-label` | `string` | `'Exact value'` | Property: editorLabel | Localizable qualifier appended to the shared setting label for the number editor. |
| `error` | `string` | — | Property: error | Application-supplied error; sets custom validity until explicitly cleared. |
| `label` | `string` | `''` | Property: label | Plain-text label fallback when no label content is slotted. |
| `max` | `number` | `100` | Property: max | — |
| `min` | `number` | `0` | Property: min | — |
| `name` | `string` | `''` | Property: name | The form entry name. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Property: orientation | Range direction. Vertical places the minimum at the bottom and maximum at the top. |
| `show-value` | `boolean` | `false` | Property: showValue | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `1` | Property: step | — |
| `validation-text` | `string` | `''` | Property: validationText | Optional localized editor constraint message; empty uses the browser's native message. |
| `value` | `number` | — | Property: defaultValue | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `value-text` | `string` | `''` | Property: valueText | Human-readable accepted value with units, used by the range and optional output only. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `defaultValue` | `number` | — | Attribute: value | Reset default, reflected synchronously to the value attribute. Pristine controls follow default changes. |
| `description` | `string` | `''` | Attribute: description | Supporting text associated with the native control or group. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Disable interaction and omit the entry from form data. |
| `editable` | `boolean` | `false` | Attribute: editable | Add a native exact-value editor. Typing remains a draft until change, blur or Enter. |
| `editorLabel` | `string` | `'Exact value'` | Attribute: editor-label | Localizable qualifier appended to the shared setting label for the number editor. |
| `error` | `string` | — | Attribute: error | Application-supplied error; sets custom validity until explicitly cleared. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `label` | `string` | `''` | Attribute: label | Plain-text label fallback when no label content is slotted. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `max` | `number` | `100` | Attribute: max | — |
| `min` | `number` | `0` | Attribute: min | — |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | The form entry name. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Attribute: orientation; Reflects to attribute | Range direction. Vertical places the minimum at the bottom and maximum at the top. |
| `showValue` | `boolean` | `false` | Attribute: show-value | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `number` | `1` | Attribute: step | — |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `''` | Attribute: validation-text | Optional localized editor constraint message; empty uses the browser's native message. |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `value` | `number` | — | JavaScript property | Current numeric value; user changes are tentative during en-change. The value attribute defines the reset default. |
| `valueText` | `string` | `''` | Attribute: value-text | Human-readable accepted value with units, used by the range and optional output only. |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<number>` | Tentative, cancelable change; the property and form data expose the proposed state during dispatch. |
| `en-input` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').DraftInputDetail>` | Native editor draft; does not accept the numeric setting. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | The visible slider label. |
| `description` | Supporting text; falls back to the description attribute/property. |
| `editor-label` | Localizable qualifier for the number editor, falling back to editor-label. |
| `label` | Preferred visible label; falls back to the default slot and then label. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | The native range control. |
| `::part(description)` | Supporting text. |
| `::part(editor)` | The optional native number input. |
| `::part(editor-label)` | The accessible number-editor qualifier. |
| `::part(error)` | Associated editor validation feedback. |
| `::part(field)` | The outer field. |
| `::part(label)` | The shared visible setting label. |
| `::part(output)` | The optional accepted value. |
| `::part(row)` | Range, optional editor and output layout. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-color-action` | — | Range accent color. |
| `--en-control-background` | — | Number editor background. |
| `--en-control-radius` | — | Number editor radius. |
| `--en-input-background` | — | Number editor fill falling back to the shared control background. |
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the optional exact-value editor frame; invalid, disabled and forced colors take precedence. |
| `--en-input-color` | — | Number editor text falling back to the shared control color. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the optional exact-value editor frame on hover-capable devices. |
| `--en-input-inline-padding` | — | Number editor inline padding; takes precedence over shared control-inline-padding. |
| `--en-size-range-length` | — | Default vertical range length. |
| `--en-slider-disabled-fill-background` | — | Disabled selected-segment paint. |
| `--en-slider-disabled-fill-opacity` | — | Disabled selected-segment visibility; zero reveals the unselected rail. |
| `--en-slider-disabled-opacity` | — | Disabled opacity of the range input or interval track subtree. |
| `--en-slider-disabled-thumb-background` | — | Disabled thumb paint. |
| `--en-slider-disabled-thumb-border-color` | — | Disabled thumb boundary. |
| `--en-slider-disabled-thumb-opacity` | — | Additional disabled thumb opacity. |
| `--en-slider-disabled-thumb-shadow` | — | Disabled thumb decoration. |
| `--en-slider-disabled-track-background` | — | Disabled rail paint. |
| `--en-slider-disabled-track-shadow` | — | Disabled decorative rail boundary. |
| `--en-slider-fill-background` | — | Selected value or interval paint; native input fill is opt-in. |
| `--en-slider-hover-fill-background` | — | Enabled hover selected-segment paint. |
| `--en-slider-hover-pressed-fill-background` | — | Enabled hover-and-held selected-segment paint. |
| `--en-slider-hover-pressed-thumb-background` | — | Enabled hover-and-held thumb paint. |
| `--en-slider-hover-thumb-background` | — | Enabled hover thumb paint. |
| `--en-slider-hover-thumb-border-color` | — | Enabled hover thumb boundary. |
| `--en-slider-length` | — | Override the vertical range length for this component. |
| `--en-slider-paint-duration` | — | Thumb paint transition duration; reduced motion removes transitions. |
| `--en-slider-pressed-fill-background` | — | Enabled held selected-segment paint. |
| `--en-slider-pressed-thumb-background` | — | Enabled held thumb paint. |
| `--en-slider-pressed-thumb-border-color` | — | Enabled held thumb boundary. |
| `--en-slider-thumb-background` | — | Rest thumb plate. |
| `--en-slider-thumb-border-color` | — | Rest thumb boundary. |
| `--en-slider-thumb-border-width` | — | Thumb border width inside its painted size. |
| `--en-slider-thumb-focus-shadow` | — | Keyboard-focus decoration; retains the primary contour. |
| `--en-slider-thumb-hover-shadow` | — | Enabled hover decoration. |
| `--en-slider-thumb-press-duration` | — | Thumb-only held geometry; reduced motion retains rest geometry. |
| `--en-slider-thumb-pressed-scale` | — | Thumb-only held geometry; reduced motion retains rest geometry. |
| `--en-slider-thumb-radius` | — | Painted thumb corner radius. |
| `--en-slider-thumb-release-duration` | — | Thumb-only held geometry; reduced motion retains rest geometry. |
| `--en-slider-thumb-shadow` | — | Decorative thumb elevation; independent of the keyboard focus contour. |
| `--en-slider-thumb-size` | — | Painted thumb border-box size; independent of icon size and interaction target. |
| `--en-slider-track-background` | — | Unselected rail paint. |
| `--en-slider-track-radius` | — | Track and selected-segment corner radius. |
| `--en-slider-track-shadow` | — | Decorative inset rail boundary. |
| `--en-slider-track-size` | — | Painted rail thickness; retains the separate interaction target. |
| `--en-slider-value-percent` | — | Derived presentation state on the native control; managed by the component, never a theme pin. |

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
