# Styles Internal

## Overview
Internal Lit `CSSResult` fragments, pure style-factory helpers, token/override CSS serializers, sizing/target-size calculators, and focus/press/surface motion generators shared across `@en-reve/styles` leaf and aggregate stylesheets.

## Interface
- `[breadcrumbs.ts:breadcrumbLayoutStyles]` `CSSResult` for shared flex list layout of `.en-breadcrumbs__list`, `.en-recipe-breadcrumbs`, and their items.
- `[button-rules.ts:buttonAppearanceStyles]` / `[button-rules.ts:buttonFocusStyles]` / `[button-rules.ts:buttonForcedHoverStyles]` `CSSResult` rules for `.en-button` variants, state custom properties, press motion, focus, and forced-colors hover.
- `[choice-label.ts:choiceLabelStyles]` `CSSResult` painting `.en-label` inside `.en-choice` for checkbox, radio, and switch states under `forced-colors: none`.
- `[control-shared.ts:controlSurfaceStyles]` Shared control helpers (`controlBlockSizeStyles`, `controlSurfaceStyles`, `controlEnvelopeStyles`, `controlDisabledStyles`, `controlTouchBlockStyles`, `controlTouchInlineStyles`, `controlReducedMotionStyles`, `controlForcedColorStyles`, `controlForcedDisabledStyles`).
- `[control-size.ts:textControlBlockSize]` `segmentedFramePadding`, `controlFrameInset`, and `textControlBlockSize(coarse?, segmented?)`.
- `[description.ts:descriptionStyles]` `CSSResult` for `.en-description` supporting text, slotted/fallback spacing, and forced-colors.
- `[field-presentation.ts:fieldPresentation]` `fieldBorderWidth`, `fieldInvalidWidth`, `fieldRadius`, `fieldPresentation(base, invalid)`, and `fieldBottomPaint(enabled)`.
- `[focus-core.ts:focusStylesFor]` `FocusFamily`, `FocusStyleOptions`, `focusValues`, `focusExtent`, `focusClearance`, `focusScrollStylesFor`, `focusStylesFor`, and `focusVisibleStylesFor`.
- `[focus.ts:focusStyles]` `focusStyles`, `fieldFocusStyles`, and re-exports from `focus-core.ts`.
- `[inset-action.ts:insetActionContext]` / `[inset-action.ts:insetButtonStyles]` Geometry context and button adaptation for inset actions.
- `[joined-buttons.ts:joinedButtonStyles]` `CSSResult` for horizontal/vertical `.en-button-group` and `:host([joined]) .en-choice-group` border overlap and inner radius zeroing.
- `[link-rules.ts:linkAppearanceStyles]` `linkAppearanceStyles`, `linkDisabledStyles`, and `linkForcedColorStyles`.
- `[option-paint.ts:optionPaint]` `(s: OptionPaint) => CSSResult` generating option state paint cascade and optional press motion.
- `[press-recipes.ts:pressRecipes]` `Record<string, PressRecipe>` defining press motion/shadow/paint overrides across 14 control families.
- `[press.ts:pressStyles]` `PressMotion`, `PressRecipe`, `pressTransitions`, `pressMotion`, and `pressStyles`.
- `[radio-rules.ts:radioRules]` `CSSResult` styling native `.en-radio` appearance, checked dot `::before`, disabled state, press motion, and forced-colors.
- `[range.ts:rangeStyles]` `CSSResult` styling `.en-range` track/fill/thumb variables, RTL/vertical fill direction, WebKit/Moz pseudo-elements, focus, press scale, and forced-colors.
- `[select-chevron.ts:selectChevron]` Data-URI SVG chevron matching the 24px 1.5px-stroke combobox chevron.
- `[sizing.ts:sizedStyles]` `(styles: CSSResult) => CSSResult` prepending `:host, .en-foundation` declarations for only the `--_en-sized-*` roles referenced in `styles.cssText`.
- `[surface-motion.ts:nativeSurfaceMotion]` / `[surface-motion.ts:modalSurfaceMotion]` `surfaceTransitions`, `nativeSurfaceMotion`, and `modalSurfaceMotion`.
- `[target-size.ts:pointerTargetSize]` / `[target-size.ts:controlTargetSize]` Coarse-pointer-aware minimum target sizing helpers.
- `[token-values.ts:tokenCSS]` `rawTokenCSS(name)` and `tokenCSS(name)` serializing `var(...)` with defaults from `@en-reve/tokens/defaults.js`.
- `[values.ts:token]` `rawToken(name)`, `token(name)`, and `override(name, fallback)` wrapping trusted CSS token/override names via `unsafeCSS`.

## Invariants
- `[token-values.ts:rawTokenCSS]` Throws `Error('Missing stylesheet token default: ' + name)` if `defaultCSSValue(name)` is falsy.
- `[token-values.ts:tokenCSS]` Maps sizing role base tokens to finite `--_en-sized-*` custom properties so dimensions never recursively multiply inherited values; `[values.ts:rawToken]`, `[values.ts:token]`, and `[values.ts:override]` pass only static trusted names to `unsafeCSS`.
- `[sizing.ts:sizedStyles]` Emits `--_en-sized-*` `calc()` declarations only for roles whose `var(--_en-sized-<name>,` appears in `styles.cssText`, returning `styles` unchanged when no sizing roles are consumed.
- `[target-size.ts:pointerTargetSize]` Uses `max(--en-size-target-min, --en-size-target-touch)` on coarse pointers so touch capability only adds a floor and never shrinks the ordinary target.
- `[control-size.ts:segmentedFramePadding]` / `[control-size.ts:textControlBlockSize]` Clamps segmented frame inset to `max(0px, ...)` and reserves `controlFrameInset` only when `segmented` is true.
- `[press.ts:pressMotion]` / `[button-rules.ts:buttonAppearanceStyles]` Clamp press/release durations to `clamp(0ms, ..., 200ms)`, scale to `clamp(.9, ..., 1)`, and offset to `clamp(-2px, ..., 2px)`; suppress motion under `[data-press='none']` and `prefers-reduced-motion: reduce`.
- `[focus-core.ts:focusVisibleStylesFor]` / `[focus.ts:fieldFocusStyles]` Floor extent at `0px`, animate halos only when `restSelector` is provided and `halo !== false`, remove transitions under `prefers-reduced-motion: reduce`, and force `Highlight` outline/border with no box-shadow under `forced-colors: active`.
- `[choice-label.ts:choiceLabelStyles]` Applies only under `@media (forced-colors: none)` with equal selector weight (`disabled > pressed > focus-visible > hover > rest`).
- `[option-paint.ts:optionPaint]` Resets all `--_en-option-*-background` and `--_en-option-*-color` slots to `initial` on `s.base` so nested options cannot inherit parent state.
- `[range.ts:rangeStyles]` Gates custom track/thumb appearance inside `@supports selector(input::-webkit-slider-thumb)` and `@supports selector(input::-moz-range-thumb)` so unsupported engines retain native range and host focus.
- `[surface-motion.ts:nativeSurfaceMotion]` / `[surface-motion.ts:modalSurfaceMotion]` Gate surface transitions behind `@supports (transition-behavior: allow-discrete) and (overlay: auto)`, clamp durations/offsets/scales, keep `dialog.en-drawer` unscaled (`scale: 1`), and disable transitions/animations under `prefers-reduced-motion: reduce` and `forced-colors: active`.

## Side Effects
- None

## Verification
- Run: `npm run test:authoring -w @en-reve/styles`
