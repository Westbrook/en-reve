# Tokens Companion Presentations

## Overview
Defines the shared companion presentation contract and CSS emission helpers (`presentation.ts`) alongside 18 target maps and presentation registries (`astryx.ts`, `collections.ts`, `controls.ts`, `display.ts`, `feedback.ts`, `fluent.ts`, `navigation.ts`, `observatory.ts`, `radix.ts`, `sleeve.ts`, `slider.ts`, `source-alert.ts`, `source-shapes.ts`, `specialized.ts`, `spectrum-tabs.ts`, `spectrum.ts`, `typography.ts`, `web-awesome-details.ts`) that compile typed token role lookups into scoped CSS rules for documented custom element Parts and native CSS helper recipes.

## Interface
- `[presentation.ts:CompanionPresentationContext]` / `[presentation.ts:CompanionPresentationDefinition]` / `[presentation.ts:CompanionPresentationRegistry]` Core companion presentation interfaces (including `mode: 'light' | 'dark'` on `CompanionPresentationContext`).
- `[presentation.ts:declarations]` / `[presentation.ts:authorPaint]` / `[presentation.ts:nativeSurface]` Pure CSS formatting, `@media (forced-colors: none)` wrapping, and zero-specificity native tag-guard helpers.
- `[astryx.ts:astryxTargets]` / `[astryx.ts:astryxPresentations]` / `[astryx.ts:sourceSizedRoles]` / `[astryx.ts:sourceSizedValue]` Target map, presentation registry, and sized-role `calc(...)` helpers.
- `[collections.ts:collectionsTargets]` / `[collections.ts:collectionsPresentations]` Calendar, date-picker, table, data-table, and carousel presentations.
- `[controls.ts:controlTargets]` / `[controls.ts:controlPresentations]` Form field, text/textarea/number/combobox/select, button/link, checkbox/radio/switch, segmented-control, and rating presentations.
- `[display.ts:displayTargets]` / `[display.ts:displayPresentations]` Card, dialog, drawer, popover, hover-card, tooltip, and menu presentations.
- `[feedback.ts:feedbackTargets]` / `[feedback.ts:feedbackPresentations]` Badge, avatar, alert, tag, toast, progress, spinner, skeleton, code, keycap, progress-steps, presence, and activity presentations.
- `[fluent.ts:fluentTargets]` / `[fluent.ts:fluentPresentations]` Fluent-style field, number-field, checkbox, switch, and native-field presentations.
- `[navigation.ts:navigationTargets]` / `[navigation.ts:navigationPresentations]` Tabs, accordion, breadcrumbs, menu-item, listbox, and tree presentations.
- `[observatory.ts:observatoryTargets]` / `[observatory.ts:observatoryPresentations]` Atmospheric canvas (`--en-canvas-background`), multi-stop refractive glass surfaces with top-edge specular rim highlights and `prefers-reduced-transparency` opaque fallbacks, and tactile telemetry controls.
- `[radix.ts:radixTargets]` / `[radix.ts:radixPresentations]` Radix-style translucent material card, inline code, and keycap presentations.
- `[sleeve.ts:sleeveTargets]` / `[sleeve.ts:sleevePresentations]` Mid-century record-sleeve canvas band (`--en-canvas-background`), tilted stamp segmented controls and tabs, crisp offset-shadow actions, Swiss-framed surfaces, and stamp badges/fields.
- `[slider.ts:sliderTargets]` / `[slider.ts:sliderPresentations]` Filled slider presentations for `en-slider`, `en-range-slider`, and `.en-range`.
- `[source-alert.ts:sourceAlertTargets]` / `[source-alert.ts:sourceAlertPresentations]` Outlined, outlined-trailing, plate, and callout alert presentations.
- `[source-shapes.ts:sourceShapeTargets]` / `[source-shapes.ts:sourceShapePresentations]` Shared source shapes (`filled-radio`, `enclosed-tabs`, `inset-card`, `themed-code`, `compact-keycap`, `enclosed-accordion`, `padded-dialog`, `padded-popover`).
- `[specialized.ts:specializedTargets]` / `[specialized.ts:specializedPresentations]` Color controls, swatch, file-upload, date/time/color/otp fields, token/rich-text editors, and splitter/split-view presentations.
- `[spectrum-tabs.ts:spectrumTabsTargets]` / `[spectrum-tabs.ts:spectrumTabsPresentations]` Spectrum static-line tabs presentations.
- `[spectrum.ts:spectrumTargets]` / `[spectrum.ts:spectrumPresentations]` Spectrum control/choice sizing, neutral-focus field, and neutral-selected checkbox presentations.
- `[typography.ts:typographyTargets]` / `[typography.ts:typographyPresentations]` Quote, prose, and description-list helper presentations.
- `[web-awesome-details.ts:webAwesomeDetailsTargets]` / `[web-awesome-details.ts:webAwesomeDetailsPresentations]` Outlined disclosure presentations for `en-accordion-item`, `.en-accordion-item`, and `details.en-recipe-disclosure`.

## Invariants
- `[presentation.ts:declarations]` Filters out `undefined` values so omitted optional roles preserve component defaults.
- `[presentation.ts:authorPaint]` Gates author paint behind `@media (forced-colors: none)` so forced-colors system paint remains authoritative, paired with explicit `@media (forced-colors: active)` fallbacks where needed.
- `[presentation.ts:nativeSurface]` Keeps native element tag guards inside `:where(tag)` so type guards add zero specificity, and excludes nested full-theme boundaries via `:not([data-en-theme])` (`[controls.ts:ratingPart]`, `[source-alert.ts:part]`, `[web-awesome-details.ts:surfaces]`).
- `[astryx.ts:sourceSizedValue]` Returns `undefined` when `${stem}Medium` is undefined; otherwise defaults omitted Small/Large roles to Medium.
- `[controls.ts:controlPresentations]` / `[navigation.ts:navigationPresentations]` / `[source-shapes.ts:sourceShapePresentations]` / `[spectrum-tabs.ts:spectrumTabsPresentations]` / `[web-awesome-details.ts:webAwesomeDetailsPresentations]` Preserve `--en-size-target-min` / `--en-size-target-touch` coarse-pointer floors, gate hover paint behind `@media (hover: hover)`, and disable transitions under `@media (prefers-reduced-motion: reduce)`.
- `[display.ts:overlayPaint]` Suppresses self-referential `--en-shadow-dialog` / `--en-shadow-overlay` declarations; `[display.ts:modal]` and `[source-shapes.ts:sourceShapePresentations]` hide empty modal footers and exclude `[presentation="responsive"]` / `.en-drawer` from ordinary dialog sizing.
- `[radix.ts:radixPresentations]` Clamps translucent card blur to `clamp(0px, ${blur}, 64px)` with opaque fallbacks for unsupported `backdrop-filter` and `prefers-reduced-transparency: reduce`, and clamps keycap edge/ring scales.
- `[slider.ts:surface]` / `[specialized.ts:field]` Emit private fallback custom properties only on documented Parts/surfaces with zero-specificity defaults so public local `--en-*` hooks keep precedence.

## Side Effects
- None

## Verification
- Run: `npm test -w @en-reve/tokens`
