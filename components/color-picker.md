# Color Picker (`en-color-picker`)

> Inline sRGB and Display-P3 color controls with HEX, RGB, HSL and optional alpha editing. The containing application owns popup lifetime,
form submission, optional palette/recent colors and any Apply/Cancel transaction.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/color-picker/](/en-reve/components/color-picker/)
- **Explicit registration**: `import '@en-reve/elements/define/color-picker.js';`
- **Class import (pure, registers nothing)**: `import { EnColorPicker } from '@en-reve/elements/color-picker.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/color-picker.js';
```

```html
<en-color-picker id="demo-target" label="Brand accent" value="#2457d6"></en-color-picker>
```

## When to Use

- Delivering inline sRGB and Display-P3 color controls with HEX, RGB, HSL and optional alpha editing. The containing application owns popup lifetime,
form submission, optional palette/recent colors and any Apply/Cancel transaction. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `alpha` | `boolean` | `false` | Property: alpha | Show alpha editing. Hiding the channel preserves existing transparency. |
| `alpha-label` | `string` | `'Alpha'` | Property: alphaLabel | Localized alpha switch and slider label. |
| `blue-label` | `string` | `'Blue'` | Property: blueLabel | Localized blue channel label. |
| `brightness-label` | `string` | `'Value'` | Property: brightnessLabel | Localized HSV Value label, distinct from HSL lightness. |
| `disabled` | `boolean` | `false` | Property: disabled | Disables built-in editing; consumers must also disable authored palette controls. |
| `editable-channels` | `boolean` | `false` | Property: editableChannels | Show exact numeric channel inputs in HEX mode too, keeping channel rows consistent across formats. |
| `format` | `ColorFormat` | `'hex'` | Property: format | Input presentation; changing format preserves the exact accepted value and color space. Defaults to hex. |
| `format-label` | `string` | `'Color format'` | Property: formatLabel | Localized input-format selector label. |
| `green-label` | `string` | `'Green'` | Property: greenLabel | Localized green channel label. |
| `hex-label` | `string` | `'Hex color'` | Property: hexLabel | Localized visible hex field label. |
| `hue-label` | `string` | `'Hue'` | Property: hueLabel | Localized hue channel label. |
| `invalid-message` | `string` | `'Use 3 or 6 hex digits; add alpha with 4 or 8.'` | Property: invalidMessage | Localized persistent hex guidance, emphasized for invalid input. |
| `label` | `string` | `'Color'` | Property: label | Accessible name for the complete control group. |
| `lightness-label` | `string` | `'Lightness'` | Property: lightnessLabel | Localized lightness channel label. |
| `plane` | `boolean` | `false` | Property: plane | Use a two-dimensional saturation/value plane and equivalent HSV numeric sliders in place of RGB/HSL channel sliders. Format still selects the textual summary presentation. |
| `red-label` | `string` | `'Red'` | Property: redLabel | Localized red channel label. |
| `saturation-label` | `string` | `'Saturation'` | Property: saturationLabel | Localized saturation channel label. |
| `show-hex` | `boolean` | `false` | Property: showHex | Keep the combined HEX field visible in RGB/HSL modes. Useful for a stable summary while switching formats. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `''` | Property: validationText | Fallback constraint text for every numeric channel; never sets invalidity. |
| `value` | `string` | — | Property: value | Accepted bounded CSS color string. Invalid writes retain the accepted value and expose validation feedback. Exact sRGB bytes retain hex output; P3 retains its space. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `alpha` | `boolean` | `false` | Attribute: alpha; Reflects to attribute | Show alpha editing. Hiding the channel preserves existing transparency. |
| `alphaLabel` | `string` | `'Alpha'` | Attribute: alpha-label | Localized alpha switch and slider label. |
| `blueLabel` | `string` | `'Blue'` | Attribute: blue-label | Localized blue channel label. |
| `brightnessLabel` | `string` | `'Value'` | Attribute: brightness-label | Localized HSV Value label, distinct from HSL lightness. |
| `colorValue` | `ColorValue` | — | JavaScript property | Immutable typed view of value. Writes are copied, validated and share value's revision/transaction guard. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Disables built-in editing; consumers must also disable authored palette controls. |
| `editableChannels` | `boolean` | `false` | Attribute: editable-channels | Show exact numeric channel inputs in HEX mode too, keeping channel rows consistent across formats. |
| `format` | `ColorFormat` | `'hex'` | Attribute: format | Input presentation; changing format preserves the exact accepted value and color space. Defaults to hex. |
| `formatLabel` | `string` | `'Color format'` | Attribute: format-label | Localized input-format selector label. |
| `greenLabel` | `string` | `'Green'` | Attribute: green-label | Localized green channel label. |
| `hexLabel` | `string` | `'Hex color'` | Attribute: hex-label | Localized visible hex field label. |
| `hueLabel` | `string` | `'Hue'` | Attribute: hue-label | Localized hue channel label. |
| `invalidMessage` | `string` | `'Use 3 or 6 hex digits; add alpha with 4 or 8.'` | Attribute: invalid-message | Localized persistent hex guidance, emphasized for invalid input. |
| `label` | `string` | `'Color'` | Attribute: label | Accessible name for the complete control group. |
| `lightnessLabel` | `string` | `'Lightness'` | Attribute: lightness-label | Localized lightness channel label. |
| `messages` | `ColorPickerMessages \| undefined` | — | JavaScript property | Partial property-only translations; replace the object to update. |
| `plane` | `boolean` | `false` | Attribute: plane | Use a two-dimensional saturation/value plane and equivalent HSV numeric sliders in place of RGB/HSL channel sliders. Format still selects the textual summary presentation. |
| `redLabel` | `string` | `'Red'` | Attribute: red-label | Localized red channel label. |
| `saturationLabel` | `string` | `'Saturation'` | Attribute: saturation-label | Localized saturation channel label. |
| `showHex` | `boolean` | `false` | Attribute: show-hex | Keep the combined HEX field visible in RGB/HSL modes. Useful for a stable summary while switching formats. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validationText` | `string` | `''` | Attribute: validation-text | Fallback constraint text for every numeric channel; never sets invalidity. |
| `value` | `string` | — | Attribute: value | Accepted bounded CSS color string. Invalid writes retain the accepted value and expose validation feedback. Exact sRGB bytes retain hex output; P3 retains its space. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ChangeDetail<string>>` | Single cancelable provisional color change; author writes are silent and supersede rollback. |

## Slots

| Slot | Description |
| --- | --- |
| `palette` | Optional application-owned palette controls. |
| `recent` | Optional application-owned recent color controls. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(alpha)` | Alpha slider host. |
| `::part(alpha-toggle)` | Alpha editing switch host. |
| `::part(base)` | Picker layout and named group. |
| `::part(blue)` | Blue slider host. |
| `::part(brightness)` | Forwarded brightness slider host when plane is enabled. |
| `::part(channel)` | Each labeled channel row. |
| `::part(channel-error)` | Forwarded exact channel validation messages. |
| `::part(channel-field)` | Small en-text-field host for each exact channel value. |
| `::part(channel-input)` | Forwarded exact numeric inputs. |
| `::part(channels)` | Channel controls layout. |
| `::part(conversion)` | Explicit conversion to the sRGB approximation. |
| `::part(format)` | Color format select host. |
| `::part(formats)` | Format and alpha control layout. |
| `::part(gamut-message)` | Text describing sRGB approximation and fallback. |
| `::part(gradient)` | Forwarded gradient wrappers. |
| `::part(green)` | Green slider host. |
| `::part(hex)` | Forwarded native hex text input. |
| `::part(hex-description)` | Forwarded hex guidance only. |
| `::part(hex-error)` | Forwarded hex validation only. |
| `::part(hex-field)` | Small en-text-field host for hex editing. |
| `::part(hue)` | Hue slider host. |
| `::part(lightness)` | Lightness slider host. |
| `::part(plane)` | Forwarded pointer plane surface. |
| `::part(plane-axes)` | Forwarded visible saturation/value axis description. |
| `::part(plane-control)` | Compound HSV plane host when plane is enabled. |
| `::part(plane-thumb)` | Forwarded decorative plane marker. |
| `::part(preview)` | Decorative color preview; chosen background is dynamic. |
| `::part(preview-frame)` | Checkerboard backing and layout wrapper around the preview. |
| `::part(red)` | Red slider host. |
| `::part(saturation)` | Saturation slider host. |
| `::part(slider)` | Forwarded native range inputs of the channel sliders. |
| `::part(space)` | Accepted color-space and CSS-value readout. |
| `::part(summary)` | Preview and HEX input or accepted-value readout wrapper. |
| `::part(validation-message)` | Invalid authored CSS/model feedback; accepted value is retained. |
| `::part(value)` | Accepted hex readout in RGB/HSL modes. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-color-picker-gap` | — | Space between controls; defaults to shared field spacing. |
| `--en-color-picker-inline-size` | — | Preferred width; defaults to 20rem, capped by available space. |
| `--en-color-picker-preview-radius` | — | Preview radius; defaults to shared control radius. |
| `--en-color-picker-preview-size` | — | Square preview size; defaults to 3rem. |
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the composed text and select field frames; invalid, disabled and forced colors take precedence. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the composed text and select field frames on hover-capable devices. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `checkValidity` | Whether the current hex and numeric drafts are supported; does not display feedback or change value. |
| `convertToSRGB` | Explicit single cancelable conversion to the channel-clipped sRGB approximation. |
| `focus` | Focus the hex field or first channel slider. |
| `reportValidity` | Show invalid draft feedback and focus its field; returns whether the draft is supported. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
