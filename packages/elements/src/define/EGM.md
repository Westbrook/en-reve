# Define

## Overview
96 per-element side-effect registration entrypoints (1:1 with `packages/elements/src/definitions`). Every file exports no symbols and immediately registers its paired `ElementDefinition` on the global `customElements` registry via `registerDefinition` from `@en-reve/primitives/interactions/registration.js`. No file deviates from this uniform pattern.

## Interface
- Zero exported symbols across all 96 modules; each file is a side-effect-only ESM entrypoint imported for registration (e.g. `[button.ts:registerDefinition]`, `[date-picker.ts:registerDefinition]`, `[data-table.ts:registerDefinition]`, `[media-viewer.ts:registerDefinition]`, `[tag.ts:registerDefinition]`).

- Complete per-element registration modules (88 modules): `accordion-item.ts`, `accordion.ts`, `action-overflow.ts`, `activity-feed.ts`, `activity-item.ts`, `alert.ts`, `avatar.ts`, `badge.ts`, `breadcrumbs.ts`, `calendar.ts`, `card.ts`, `carousel-slide.ts`, `carousel.ts`, `chart.ts`, `chat-composer.ts`, `chat-message.ts`, `checkbox-group.ts`, `checkbox.ts`, `choice-option.ts`, `color-field.ts`, `color-plane.ts`, `color-slider.ts`, `color-wheel.ts`, `combobox.ts`, `command-palette.ts`, `context-menu.ts`, `date-input.ts`, `drawer.ts`, `editor-toolbar.ts`, `editor-trigger.ts`, `file-upload.ts`, `hover-card.ts`, `icon.ts`, `link.ts`, `menu-item.ts`, `menu.ts`, `menubar.ts`, `multiselect.ts`, `navigation-group.ts`, `navigation.ts`, `number-field.ts`, `otp-field.ts`, `pagination.ts`, `popover.ts`, `presence-group.ts`, `presence.ts`, `progress-bar.ts`, `progress-step.ts`, `progress-steps.ts`, `query-builder.ts`, `questionnaire.ts`, `radio-group.ts`, `radio.ts`, `range-slider.ts`, `rating.ts`, `rich-text-editor.ts`, `search-input.ts`, `segmented-control.ts`, `segmented-item.ts`, `select-option.ts`, `select.ts`, `selection-collection.ts`, `sheet.ts`, `skeleton.ts`, `slider.ts`, `spinner.ts`, `split-view.ts`, `splitter.ts`, `stack.ts`, `swatch.ts`, `switch.ts`, `tab-panel.ts`, `tab.ts`, `tabs.ts`, `text-field.ts`, `textarea.ts`, `time-field.ts`, `toast-region.ts`, `toast.ts`, `toggle-button.ts`, `toggle-group.ts`, `token-editor.ts`, `toolbar.ts`, `tooltip.ts`, `transcript.ts`, `tree-item.ts`, `tree.ts`, `validation-summary.ts`

## Invariants
- All 96 entrypoints delegate registration exclusively to `registerDefinition(customElements, <name>Definition)` using the matching export from `../definitions/<name>.js` rather than calling `customElements.define` directly (e.g. `[button.ts:buttonDefinition]`, `[dialog.ts:dialogDefinition]`, `[color-picker.ts:colorPickerDefinition]`, `[tag.ts:tagDefinition]`).
- No file guards for missing globals or installs DOM shims; importing any module requires global `customElements` to be defined at evaluation time (e.g. `[button.ts:customElements]`, `[date-picker.ts:customElements]`, `[tag.ts:customElements]`).

## Side Effects
- Module evaluation in all 96 files unconditionally mutates the global `customElements` registry via top-level `registerDefinition(customElements, <name>Definition)`, registering the element tag and transitively any dependencies declared in its definition (e.g. `[button.ts:registerDefinition]`, `[data-table.ts:registerDefinition]`, `[color-picker.ts:registerDefinition]`, `[media-viewer.ts:registerDefinition]`, `[tag.ts:registerDefinition]`).
- Importing `[date-picker.ts:datePickerDefinition]` transitively executes `availableDatePickerCalendar(calendarDefinition)` in `../definitions/date-picker.ts`, mutating the module-level calendar loader cache in `../internal/date-picker-feature.ts`.

## Verification
- Run: `npm run test:fast`
