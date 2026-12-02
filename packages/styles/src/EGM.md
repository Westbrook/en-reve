# Styles Source

## Overview
Public Lit `CSSResult` stylesheet modules, host/slotted shadow-DOM stylesheets, token-driven layout/pattern/recipe styles, metadata re-exports, and the package barrel for `@en-reve/styles`. Covers 34 source modules composing internal style primitives and CSS-authored generated adapters (`./generated/`).

## Interface
- `[index.ts:foundationStyles]` Package barrel re-exporting all public style modules (`foundationStyles`, `typographyStyles`, `blockHostStyles`, `inlineHostStyles`, `iconHostStyles`, `sizeStyles`, `controlStyles`, `formStyles`, `selectEnhancementStyles`, `comboboxStyles`, `selectionStyles`, `surfaceStyles`, `layoutStyles`, `overlayStyles`, `overlayResponsiveQuery`, `feedbackStyles`, `mediaStyles`, `activityStyles`, `swatchStyles`, `swatchNativeStyles`, `recipeStyles`, `navigationStyles`, `navigationHostStyles`, `breadcrumbHostStyles`, `menuStyles`, `menuItemStyles`, `toolbarStyles`, `commandPaletteStyles`, `contentStyles`, `buttonStyles`, `linkStyles`, `radioStyles`, `tableStyles`, `tableHostStyles`, `paginationStyles`, `treeStyles`, `treeItemStyles`, `fileUploadStyles`, `calendarStyles`, `formNavigationStyles`, `chatStyles`, `colorPickerStyles`, `colorPlaneStyles`, `colorSliderStyles`, `colorWheelStyles`, `collaborationStyles`, `carouselStyles`, `carouselSlideStyles`, `toastStyles`, `patternStyles`, and metadata exports).
- `[foundations.ts:foundationStyles]` `blockHostStyles`, `inlineHostStyles`, `iconHostStyles`, `sizeStyles`, `foundationStyles`, and `typographyStyles` re-export.
- `[buttons.ts:buttonStyles]` / `[links.ts:linkStyles]` / `[radio.ts:radioStyles]` / `[activity.ts:activityStyles]` Leaf stylesheets for buttons, links, radios, and loading indicators.
- `[controls.ts:controlStyles]` / `[controls.ts:selectEnhancementStyles]` / `[controls.ts:formStyles]` / `[controls.ts:adornedFieldStyles]` Native form controls, progressive `base-select` enhancement, field/fieldset layout, and adorned fields.
- `[selection.ts:selectionStyles]` / `[combobox.ts:comboboxStyles]` / `[commands.ts:menuStyles]` / `[commands.ts:menuItemStyles]` / `[commands.ts:toolbarStyles]` / `[commands.ts:commandPaletteStyles]` Selection, combobox, menu, toolbar, and command palette stylesheets.
- `[overlays.ts:overlayStyles]` / `[overlays.ts:overlayResponsiveQuery]` / `[toast.ts:toastStyles]` Dialog, drawer, popover, tooltip, and toast stylesheets.
- `[surfaces.ts:surfaceStyles]` / `[surfaces.ts:layoutStyles]` / `[typography.ts:typographyStyles]` / `[content.ts:contentStyles]` / `[recipes.ts:recipeStyles]` / `[patterns.ts:patternStyles]` Surface/typography CSS-authored adapters, layout primitives, content collections, native HTML recipes, and semantic patterns.
- `[navigation.ts:navigationStyles]` / `[navigation.ts:navigationHostStyles]` / `[navigation.ts:navigationDisclosureStyles]` / `[navigation.ts:breadcrumbHostStyles]` / `[form-navigation.ts:formNavigationStyles]` / `[pagination.ts:paginationStyles]` Navigation, breadcrumbs, progress steps, validation summary, and pagination stylesheets.
- `[table.ts:tableStyles]` / `[table.ts:tableHostStyles]` / `[tree.ts:treeStyles]` / `[tree.ts:treeItemStyles]` / `[tree.ts:treeDataStyles]` / `[calendar.ts:calendarStyles]` / `[carousel.ts:carouselStyles]` / `[carousel.ts:carouselSlideStyles]` Data/collection stylesheets.
- `[color-picker.ts:colorPickerStyles]` / `[color-picker.ts:colorPlaneStyles]` / `[color-slider.ts:colorSliderStyles]` / `[color-wheel.ts:colorWheelStyles]` / `[feedback.ts:feedbackStyles]` / `[feedback.ts:mediaStyles]` / `[feedback.ts:swatchStyles]` / `[feedback.ts:swatchNativeStyles]` / `[file-upload.ts:fileUploadStyles]` / `[chat.ts:chatStyles]` / `[collaboration.ts:collaborationStyles]` / `[token-editor.ts:tokenEditorStyles]` / `[rich-text-editor.ts:richTextEditorStyles]` Domain-specific component stylesheets.
- `[metadata.ts:styleOverrideNames]` Re-exports canonical `styleOverrideNames`, `StyleOverrideName`, `styleStateProperties`, and `styleFamilies` from `@en-reve/tokens/customization.js`.
- Subdirectories:
  - `internal`: [./internal/EGM.md](./internal/EGM.md) - Internal Lit `CSSResult` fragments, focus/press/motion/sizing factories, and token/override serializers.

## Invariants
- `[foundations.ts:sizeStyles]` Defaults `:host` and `.en-foundation` to medium (`--_en-size-medium: 1`) and inherits size flags only when `[size='inherit']` or `[data-size='inherit']` is explicitly set.
- `[foundations.ts:foundationStyles]` / `[navigation.ts:breadcrumbHostStyles]` / `[content.ts:contentStyles]` Enforce `display: none !important` for `[hidden]` while preserving `hidden="until-found"`.
- `[activity.ts:activityStyles]` / `[buttons.ts:buttonStyles]` Remain leaf stylesheets without pulling in broader control/feedback/form families.
- `[controls.ts:selectEnhancementStyles]` Gates `base-select`/`::picker(select)` behind `@supports (appearance: base-select) and selector(::picker(select))` and fallback chevron behind `:has(> .en-select)`.
- `[color-picker.ts:colorPickerStyles]` / `[color-slider.ts:colorSliderStyles]` / `[color-wheel.ts:colorWheelStyles]` / `[feedback.ts:swatchNativeStyles]` Set `forced-color-adjust: none` on color samples/gradients/rings to preserve color accuracy.
- `[overlays.ts:overlayStyles]` Resets `--_en-source-overlay-max-inline-size: initial` on overlay surfaces so nested overlays cannot inherit another surface's width, and expands `.en-overlay-body` scrollport by `--_en-overlay-focus-clearance`.
- `[pagination.ts:paginationStyles]` Keeps `.en-pagination__direct:popover-open:not([data-positioned])` hidden until positioned and preserves focused controls under `< 28em` container queries.
- `[table.ts:tableStyles]` Scopes native table rules in `:where(...)`, enables sticky `caption` only when `[sticky-caption][data-en-sticky-caption-ready]` are both set, and resets positioning in `@media print`.
- `[toast.ts:toastStyles]` Clamps enter/exit durations to `clamp(0ms, ..., 500ms)`, disables motion under `prefers-reduced-motion: reduce`, and accounts for `env(safe-area-inset-*)` and `--_en-toast-keyboard-inset`.
- `[tree.ts:treeItemStyles]` / `[tree.ts:treeDataStyles]` Keeps `.en-tree-item` structural while `.en-tree-option` owns selection/focus painting, and sets `overflow-anchor: none` on virtualized viewports.
- `[metadata.ts:styleOverrideNames]` Shares canonical override/state/family classifications directly from `@en-reve/tokens/customization.js` so full-theme resets stay aligned.

## Side Effects
- None

## Verification
- Run: `npm run test:authoring -w @en-reve/styles`
