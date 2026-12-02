# Color Picker

## Overview
Implements the inline `EnColorPicker` custom element supporting sRGB and Display-P3 colors with HEX, RGB, HSL, optional alpha, and HSV-plane editing, backed by pure color parsing, serialization, D65 XYZ conversion, gamut, HSV, and localization modules.

## Interface
- `[color.ts:RGBA]` Tuple type `[number, number, number, number]` for sRGB bytes and unit alpha.
- `[color.ts:HSL]` Tuple type `[number, number, number]` for hue (degrees), saturation (%), and lightness (%).
- `[color.ts:clamp]` Clamps a number to `[min, max]`.
- `[color.ts:normalizeHexColor]` Normalizes 3/4/6/8-digit CSS hex strings to lowercase `#rrggbb` or `#rrggbbaa`.
- `[color.ts:fromHex]` Parses a hex string into `RGBA` (falling back to `#000000`).
- `[color.ts:toHex]` Formats an `RGBA` tuple into normalized hex.
- `[color.ts:toHSL]` Converts `RGBA` to `HSL` with an optional `fallbackHue`.
- `[color.ts:fromHSL]` Converts `HSL` and optional `alpha` to `RGBA`.
- `[color-value.ts:ColorSpace]` Union type `'srgb' | 'display-p3'`.
- `[color-value.ts:ColorValue]` Immutable color model `{ readonly space: ColorSpace; readonly channels: readonly [number, number, number]; readonly alpha: number }`.
- `[color-value.ts:createColorValue]` Validates and deeply freezes a `ColorValue` (with optional `extended` out-of-gamut flag).
- `[color-value.ts:parseColor]` Parses a bounded literal CSS color subset (hex, `rgb`/`rgba`/`hsl`/`hsla`, `color(srgb|display-p3 ...)`) into a `ColorValue`.
- `[color-value.ts:serializeColor]` Deterministically serializes a `ColorValue` to hex (for exact 8-bit sRGB) or `color(<space> ...)`.
- `[color-value.ts:convertColor]` Converts a `ColorValue` between `'srgb'` and `'display-p3'` via linear-light D65 XYZ without clipping.
- `[color-value.ts:inGamut]` Tests whether a `ColorValue` fits within a target `ColorSpace`.
- `[color-value.ts:exportSRGB]` Lossily converts a `ColorValue` to clipped sRGB, returning `{ color, value, clipped }`.
- `[color-value.ts:colorPaint]` Computes `{ fallback, value }` CSS paint strings given Display-P3 support.
- `[hsv.ts:HSV]` Readonly tuple `[hue, saturation, value]`.
- `[hsv.ts:toHSV]` Converts `ColorValue` channels to `HSV` within the color's encoded space, preserving `remembered` hue/saturation.
- `[hsv.ts:fromHSV]` Converts `HSV` back to `ColorValue` channels within `model.space`.
- `[messages.ts:ColorChannel]` Union of exact channel identifiers (`'red' | 'green' | 'blue' | 'hue' | 'saturation' | 'lightness' | 'brightness' | 'alpha'`).
- `[messages.ts:ColorMessages]` Base localization override interface (`invalidColor?`, `exactValueLabel?`, `channels?`).
- `[messages.ts:ColorPickerMessages]` Extended picker localization interface adding hex/gamut/paint/conversion message overrides.
- `[element.ts:ColorFormat]` Union type `'hex' | 'rgb' | 'hsl'`.
- `[element.ts:normalizeHexColor]` Re-exports `normalizeHexColor` from `./color.js`.
- `[element.ts:EnColorPicker]` Custom element extending `EnElement` (`@tagname en-color-picker`) with properties (`value`, `colorValue`, `plane`, `format`, `showHex`, `editableChannels`, `alpha`, `disabled`, `messages`, `validationText`, `invalidMessage`, localized labels), methods (`convertToSRGB()`, `focus()`, `checkValidity()`, `reportValidity()`), and `HTMLElementTagNameMap['en-color-picker']` declaration.

## Invariants
- `[color-value.ts:createColorValue]` Rejects unknown spaces, non-3-element or non-finite channels, alpha outside `[0, 1]`, and (unless `extended = true`) channels outside `[0, 1]`; normalizes `-0` to `0` and returns `Object.freeze`d structures.
- `[color-value.ts:parseColor]` Rejects named colors, CSS variables, relative colors, mixed percentage/numeric comma RGB arguments, non-percentage HSL saturation/lightness, and out-of-range authored coordinates without clipping.
- `[color-value.ts:serializeColor]` Throws `TypeError` on invalid `ColorValue`; preserves exact 8-bit sRGB bytes as legacy hex and formats all other values as `color(<space> ...)`.
- `[color-value.ts:convertColor]` Throws `TypeError` on invalid color or destination space; converts via linear-light D65 XYZ without gamut clipping.
- `[color-value.ts:inGamut]` Permits a `1e-7` boundary tolerance (`[-1e-7, 1 + 1e-7]`) for matrix round-trip error.
- `[color-value.ts:exportSRGB]` Clips sRGB channels to `[0, 1]`, preserves alpha, and freezes the returned result.
- `[color.ts:normalizeHexColor]` Strips opaque `ff` alpha from 8-digit hex to produce 6-digit `#rrggbb`.
- `[hsv.ts:toHSV]` Retains `remembered[0]` hue when `delta === 0` and `remembered[1]` saturation when `maximum === 0`.
- `[element.ts:EnColorPicker.value]` Invalid string writes retain the previously accepted `color`, set `invalid = true` and `authorError = true`, and do not increment `revision`; valid writes increment `revision` and clear error/preview state.
- `[element.ts:EnColorPicker.colorValue]` Invalid `ColorValue` writes retain the accepted `color` and set `invalid = true` and `authorError = true`.
- `[element.ts:EnColorPicker.change]` Returns `'canceled'` when `disabled`; dispatches transactional `en-change` guarded by `getRevision: () => this.revision` and `canCommit: () => !this.disabled`; updates `hsl` only on `'committed'` or `'unchanged'`.
- `[element.ts:EnColorPicker.channel]` When outer `en-change` is `'canceled'` or `'superseded'`, calls `event.preventDefault()` and restores the child slider's `.value` to the accepted color.
- `[element.ts:EnColorPicker.acceptHex]` No-ops when `disabled`, `colorValue.space === 'display-p3'`, or `draft === color`.
- `[element.ts:EnColorPicker.render]` Gates `CSS.supports('color', 'color(display-p3 1 0 0)')` behind `paintReady` (set in `firstUpdated`) for SSR/hydration parity, renders HEX as readonly in Display-P3, and disables non-alpha sliders when in Display-P3 outside RGB format.

## Side Effects
- `[element.ts:EnColorPicker.change]` Dispatches cancelable `en-change` event via `dispatchChange`.
- `[element.ts:EnColorPicker.messageContext]` Subscribes to `colorMessagesContext` via `ScopedContext`.
- `[element.ts:EnColorPicker.value]` Directly writes `.value` on a rendered `en-color-plane` child if present.
- `[element.ts:EnColorPicker.channel]` Calls `event.stopPropagation()`, conditionally calls `event.preventDefault()`, and mutates `(event.currentTarget).value` on cancel/supersede.
- `[element.ts:EnColorPicker.render]` Schedules `queueMicrotask(() => this.acceptHex())` when IME composition ends after a pending blur (`hexBlurPending`), and intercepts child `en-input`/`en-change`/`keydown` events with `stopPropagation()`/`preventDefault()`.
- `[element.ts:EnColorPicker.focus]` Moves DOM focus to `#hex`, `en-color-plane`, or `en-color-slider`.
- `[element.ts:EnColorPicker.reportValidity]` Calls `reportValidity()` on the first invalid `en-color-slider`/`en-color-plane` child or focuses the picker.

## Verification
- Run: `npm run test:fast`
