# Combobox

## Overview
Implements the `en-combobox` form-associated single-selection filterable catalog element (`EnCombobox`) along with its Signal-based filtering/navigation model (`createComboboxModel`), shadow DOM template (`comboboxTemplate`), and three Lit reactive controllers for keyboard/pointer/focus interaction (`ComboboxInteractionController`), manual popover positioning (`ComboboxPositionController`), and delayed no-room live-region feedback (`ComboboxSpaceFeedbackController`).

## Interface
- `[index.ts:EnCombobox]` Re-exported custom element class for `<en-combobox>`.
- `[index.ts:ComboboxItem]` Re-exported catalog option type (`{ readonly value: string; readonly label: string; readonly disabled?: boolean }`).
- `[element.ts:EnCombobox]` Class extending `FormFieldElement` with reactive/accessor properties `items`, `value`, `readOnly` (`readonly`), `autocomplete`, `loading`, `loadError` (`load-error`), `toggleLabel` (`toggle-label`), `emptyText` (`empty-text`), `loadingText` (`loading-text`), `validationText` (`validation-text`), `noRoomText` (`no-room-text`), method `select()`, form callbacks `formResetCallback`, `formStateRestoreCallback`, `formDisabledCallback`, and `disconnectedCallback`; fires `en-input` and cancelable `en-change` (`reason: 'select'`).
- `[model.ts:ComboboxItem]` Plain-text catalog item interface (`value`, `label`, `disabled?`).
- `[model.ts:IndexedOption]` `ComboboxItem` extended with stable `id: string` (`option-${index}`).
- `[model.ts:createComboboxModel]` Factory returning Signal-backed computed views (`items`, `filtered`, `activeOption`, `open`, `view`) and mutators (`setItems`, `setQuery`, `show`, `close`, `activate`, `move`).
- `[template.ts:ComboboxView]` View-model interface consumed by `comboboxTemplate`.
- `[template.ts:ComboboxEvents]` Event-handler interface (`keydown`, `keepInputFocus`, `trigger`, `optionClick`, `focusout`, `input`) consumed by `comboboxTemplate`.
- `[template.ts:comboboxTemplate]` Lit template rendering field, label, combobox `<input>`, trigger `<button>`, manual popover or inline fallback popup, listbox, options, status, space-status, description, and error.
- `[interaction-controller.ts:InteractionOptions]` Callback options interface for `ComboboxInteractionController`.
- `[interaction-controller.ts:ComboboxInteractionController]` `ReactiveController` exposing `hostUpdated`, `hostDisconnected`, `sync`, and bound event handlers `keydown`, `keepInputFocus`, `trigger`, `optionClick`, `focusout`.
- `[position-controller.ts:PopupPresentation]` Union type `'pending' | 'visible' | 'suspended'`.
- `[position-controller.ts:SuspensionReason]` Union type `'no-room' | 'offscreen' | 'unmeasured'`.
- `[position-controller.ts:PositionOptions]` Callback options interface for `ComboboxPositionController`.
- `[position-controller.ts:ComboboxPositionController]` `ReactiveController` exposing `hostConnected`, `hostDisconnected`, `hostUpdated`, `sync`.
- `[space-feedback-controller.ts:SpaceState]` Union type `'clear' | 'pending' | 'no-room'`.
- `[space-feedback-controller.ts:SpaceFeedbackOptions]` Callback options interface for `ComboboxSpaceFeedbackController`.
- `[space-feedback-controller.ts:ComboboxSpaceFeedbackController]` `ReactiveController` exposing `visible` getter and methods `hostConnected`, `hostDisconnected`, `hostUpdated`, `update`, `sync`, `reset`.

## Invariants
- `[element.ts:EnCombobox.value]` `value` is strictly an accepted item ID; author writes increment `revision` and silently restore the accepted label while closing the popup and clearing the filter.
- `[element.ts:EnCombobox.onQueryInput]` Native typing/input only updates the filter query (and opens suggestions if dirty, focused, non-composing, and not `'hydrate'`), never implicitly accepting an option.
- `[element.ts:EnCombobox.chooseOption]` Option selection is blocked if disabled, readOnly, `suggestionsBlocked` (`loading || Boolean(loadError)`), composing, non-fallback popup is not presented, or option is missing/disabled; commits go through `dispatchChange` with `revision` check and `selectionDepth` tracking so nested same-ID no-ops do not clobber outer transaction drafts.
- `[element.ts:EnCombobox.validateAcceptedValue]` Sets `valueMissing` when `required && value === ''` and `customError` when `error` is set, accepted value is unknown/disabled, or draft is unresolved (`selectionDepth === 0 && query.draft !== acceptedLabel`).
- `[element.ts:EnCombobox.syncPopup]` Permanently switches to inline `fallback = true` if `popup.showPopover` is not a function or throws.
- `[model.ts:createComboboxModel]` Filtering is case-insensitive substring matching on `label`; `activeOption` is always a non-disabled item in `filtered`; `setItems` clears `active` if invalid, `setQuery` clears `active` on change, `close` clears `active`, and `move` skips disabled options and clamps within `[0, available.length - 1]`.
- `[interaction-controller.ts:ComboboxInteractionController.keydown]` Ignores keys when `defaultPrevented`, disabled, composing (`event.isComposing || options.composing() || event.keyCode === 229`), or modifier keys (`altKey`, `ctrlKey`, `metaKey`) are held; `Enter` ignores `event.repeat`.
- `[interaction-controller.ts:ComboboxInteractionController.keepInputFocus]` Only calls `event.preventDefault()` on primary mouse button (`event.button === 0`).
- `[interaction-controller.ts:ComboboxInteractionController.optionClick]` Ignores options with `aria-disabled="true"` or missing `dataset.value`.
- `[position-controller.ts:ComboboxPositionController.position]` Only measures/positions an already-open native manual popover (`:popover-open`); reads anchor/popup geometry and computed styles before writing CSS custom properties.
- `[space-feedback-controller.ts:ComboboxSpaceFeedbackController.sync]` Delays showing no-room feedback by 700ms of non-composing quiet time; preserves an already-shown message across `'pending'` remeasures and IME composition, and retains peak reserved height until `reset()`.
- `[template.ts:comboboxTemplate]` `aria-activedescendant` is emitted only when `expanded && !blocked`; trigger button is kept out of sequential Tab order (`tabindex="-1"`) and disabled when `disabled || readOnly`; popup is `inert` with `popover="manual"` unless `fallback` is true.

## Side Effects
- `[element.ts:EnCombobox.syncPopup]` Invokes `popup.showPopover()` / `popup.hidePopover()` and `setNativeSurfaceOpen()`.
- `[element.ts:EnCombobox.revealActiveOption]` Mutates `popup.scrollTop` to keep the active option within the popup viewport.
- `[element.ts:EnCombobox.validateAcceptedValue]` Calls `control.setCustomValidity(message)` on the native `<input>`.
- `[element.ts:EnCombobox.select]` Calls `this.input?.select()` on the native `<input>`.
- `[element.ts:EnCombobox.chooseOption]` Dispatches cancelable `en-change` via `dispatchChange` and updates form internals via `syncForm()`.
- `[interaction-controller.ts:ComboboxInteractionController.sync]` Attaches capturing `pointerdown` listeners to all ancestor `ShadowRoot`s and `ownerDocument` (cleaned up via `AbortController` on close/disconnect).
- `[interaction-controller.ts:ComboboxInteractionController.trigger]` Moves focus to the native input via `this.options.input()?.focus()`.
- `[interaction-controller.ts:ComboboxInteractionController.focusout]` Schedules a `queueMicrotask` to exit if focus left the shadow root.
- `[position-controller.ts:ComboboxPositionController.position]` Instantiates/stops `PopupMeasurement` and writes inline CSS custom properties `--_en-combobox-x`, `--_en-combobox-y`, `--_en-combobox-width`, `--_en-combobox-max-height`, and `--_en-combobox-visibility` on `popup.style`.
- `[space-feedback-controller.ts:ComboboxSpaceFeedbackController.sync]` Starts/clears `window.setTimeout(..., 700)`, writes/removes `--_en-combobox-space-reserve` on `region.style`, and calls `host.requestUpdate()`.

## Verification
- Run: `npm run test:fast`
