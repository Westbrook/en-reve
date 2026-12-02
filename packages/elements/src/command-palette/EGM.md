# Command Palette

## Overview
Implements `EnCommandPalette`, a modal combobox/listbox search dialog extending `EnDialog` for a finite catalog of application-owned commands, composed of a signal-based transient model, IME/pointer interaction controller, Lit template, and visual-viewport geometry controller.

## Interface
- `[index.ts:EnCommandPalette]` Re-exports `EnCommandPalette` from `./element.js`.
- `[index.ts:CommandPaletteCommand]` Re-exports `CommandPaletteCommand` from `./model.js`.
- `[element.ts:EnCommandPalette]` Custom element extending `EnDialog` (`@tagname en-command-palette`) exposing `commands` getter/setter (non-attribute), `searchLabel`, `placeholder`, `emptyText`, `triggerToggles = true`, and `HTMLElementTagNameMap['en-command-palette']` declaration.
- `[model.ts:CommandPaletteCommand]` Readonly command catalog entry (`action`, `label`, `keywords?`, `disabled?`, `shortcut?`).
- `[model.ts:CommandCandidate]` `CommandPaletteCommand` extended with a deterministic `readonly id: string`.
- `[model.ts:commandSnapshot]` Validates and deeply freezes a `readonly CommandPaletteCommand[]` array.
- `[model.ts:createCommandPaletteModel]` Factory returning a `signal-polyfill` model with computed `commands`, `query`, `view`, and mutators `setCommands()`, `setQuery()`, `reset()`, `activate()`, `move()`.
- `[template.ts:CommandPaletteView]` Readonly view model (`searchLabel`, `placeholder`, `emptyText`, `open`, `commands`, `active?`).
- `[template.ts:CommandPaletteEvents]` Event handler contract for `input`, `compositionStart`, `compositionEnd`, `keydown`, `mousedown`, `pointerDown`, `pointerMove`, `pointerCancel`, `scroll`, and `click`.
- `[template.ts:commandPaletteTemplate]` Lit template rendering the combobox `<input>`, `role="listbox"`, keyed `repeat()` options, polite `role="status"` empty message, and default `<slot>`.
- `[interaction-controller.ts:PaletteInteraction]` Callback interface bridging `CommandPaletteInteractionController` to the host (`input`, `open`, `query`, `move`, `active`, `execute`).
- `[interaction-controller.ts:CommandPaletteInteractionController]` Implements `CommandPaletteEvents` plus `composing`, `reset()`, and `disconnect()`.
- `[viewport-controller.ts:CommandPaletteViewportController]` Lit `ReactiveController` with `hostUpdated()`, `hostDisconnected()`, and `sync()` for tracking visual-viewport bounds on the open `<dialog>`.

## Invariants
- `[model.ts:commandSnapshot]` Throws `TypeError` unless `value` is an array of commands with unique non-empty trimmed `action`, non-empty trimmed `label`, and properly typed optional `disabled`, `shortcut`, and `keywords`; freezes the array, every command object, and every `keywords` array.
- `[model.ts:createCommandPaletteModel]` Filters by whitespace-split case-insensitive words matching `label` and `keywords`; `candidate` never resolves to a disabled command; `move()` clamps within `[0, available.length - 1]` without wrapping; `setQuery()` and `reset()` select the first non-disabled match; `id` is deterministically hex-encoded from `action` code points.
- `[element.ts:EnCommandPalette.willUpdate]` Calls `syncDialog()` while closing (`!this.open && this.dialog?.open`) before rendering collapsed combobox ARIA so focus restoration completes first.
- `[element.ts:EnCommandPalette.syncDialog]` Defers `super.syncDialog()` when opening until `input.getAttribute('aria-expanded') === 'true'` so native `autofocus` observes expanded combobox semantics; resets `#model` and `#interaction` when transitioning from shown to closed.
- `[element.ts:EnCommandPalette.updated]` Hydrates any pre-existing native input value into `#model.setQuery` once (`#initializedInput`) without overwriting the native editor.
- `[element.ts:EnCommandPalette.execute]` Requires `open`, `dialog?.open`, `!#interaction.composing`, `isConnected`, and an enabled matching candidate; captures `openRevision` before dispatching `en-action` and only calls `hide('action')` if not canceled, still connected/open, `openRevision` is unchanged, and the command remains enabled.
- `[interaction-controller.ts:CommandPaletteInteractionController.keydown]` Ignores defaultPrevented, closed, composing (`isComposing`, `#composing`, `keyCode === 229`), or modified (`altKey`/`ctrlKey`/`metaKey`) keys; ignores `event.repeat` on `Enter`; leaves Escape, Home/End, and text editing native.
- `[interaction-controller.ts:CommandPaletteInteractionController.click]` Suppresses activation if defaultPrevented, closed, composing, `aria-disabled="true"`, or if a primary pointer gesture moved > 8px, canceled, scrolled, or ended on a different `data-action` (while permitting `event.detail === 0` clicks).
- `[interaction-controller.ts:CommandPaletteInteractionController.reset]` Defers clearing input while `#composing` (`#resetPending = true`) until `compositionEnd` or `disconnect()`.
- `[viewport-controller.ts:CommandPaletteViewportController.sync]` Only listens while `host.isConnected && surface?.open`; coalesces geometry updates via `requestAnimationFrame` and skips DOM writes when serialized geometry is unchanged.

## Side Effects
- `[element.ts:EnCommandPalette.execute]` Dispatches cancelable `en-action` event via `dispatchAction` (`{ action, data: undefined }`) and may call `this.hide('action')` (dispatching `en-change`).
- `[element.ts:EnCommandPalette.scrollCandidate]` Schedules an `updateComplete.then()` microtask that reads `getBoundingClientRect()` and mutates `#en-command-list.scrollTop`.
- `[interaction-controller.ts:CommandPaletteInteractionController.reset]` Directly clears native `<input>.value = ''`.
- `[interaction-controller.ts:CommandPaletteInteractionController.mousedown]` Calls `event.preventDefault()` on primary mouse button down to preserve input focus; `[interaction-controller.ts:CommandPaletteInteractionController.keydown]` calls `event.preventDefault()` on `ArrowDown`, `ArrowUp`, and `Enter`.
- `[viewport-controller.ts:CommandPaletteViewportController.sync]` Attaches passive `'resize'` and `'scroll'` listeners to `window` and `window.visualViewport` (cleaned up via `AbortController` in `stop()`), schedules `requestAnimationFrame`, and sets `--_en-command-viewport-width`, `--_en-command-viewport-height`, `--_en-command-viewport-top`, and `--_en-command-viewport-left` CSS custom properties on the `<dialog>` element.

## Verification
- Run: `npm run test:fast`
