# Token Editor

## Overview
Optional multiline text and atomic-token editor (`en-token-editor`) backed by `EditorDocument`, providing custom token renderers, trigger/picker extensions, opaque selection bookmarks, undo/redo, structured clipboard support, IME composition deferral, and chat-editor adapter registration (`[element.ts:EnTokenEditor]`).

## Interface
- `[element.ts:EnTokenEditor]` Class extending `EnElement<TokenEditorEventMap>` and registered in `HTMLElementTagNameMap` as `'en-token-editor'`.
- `[element.ts:TokenEditorChangeReason]` / `[element.ts:TokenEditorChangeEvent]` / `[element.ts:TokenEditorEventMap]` / `[extensions.ts:EditorChoice]` Exported and re-exported types (`EditorInputEvent`, `EditorActionEvent`, `Run`, `DocumentValue`, `Selection`, `EditorChoice`, `EditorQuery`, `EditorPickerSession`, `EditorExtension`, `TokenRun`, `TokenRenderer`, `TokenOptions`, `EditorExtensionHost`, `EditorSelectionHost`).
- `[element.ts:EnTokenEditor.properties]` / `[element.ts:EnTokenEditor.value]` / `[element.ts:EnTokenEditor.draftValue]` / `[element.ts:EnTokenEditor.composing]` / `[element.ts:EnTokenEditor.document]` / `[element.ts:EnTokenEditor.revision]` / `[element.ts:EnTokenEditor.selection]` Reactive properties and getters/setters (`label`, `description`, `messages`, `disabled`, `readOnly`, `value`, `draftValue`, `composing`, `document`, `revision`, `selection`).
- `[element.ts:EnTokenEditor]` Public methods: `replaceSelection()`, `undo()`, `redo()`, `registerToken()`, `registerExtension()`, `captureBookmark()`, `restoreBookmark()`, `replaceBookmark()`, `openExtension()`, `editToken()`, `focus()`.
- `[element.ts:EnTokenEditor.editorExtensionContextProvider]` / `[element.ts:EnTokenEditor.messageContext]` Provides `editorExtensionContext` via `ContextProvider` and consumes `editorMessagesContext` via `ScopedContext`.
- `[element.ts:EnTokenEditor.constructor]` / `[element.ts:EnTokenEditor.nativeInput]` / `[element.ts:EnTokenEditor.complete]` Dispatches cancelable `en-change`, `en-input`, and cancelable `en-action`.

## Invariants
- `[element.ts:EnTokenEditor.document]` / `[element.ts:EnTokenEditor.compositionEnd]` `document` setter requires `value?.version === 1 && Array.isArray(value.runs)` (throws `TypeError` otherwise) and defers writes into `this.deferred` while composing until `compositionEnd`.
- `[element.ts:EnTokenEditor.registerToken]` / `[element.ts:EnTokenEditor.registerExtension]` / `[element.ts:EnTokenEditor.editToken]` Validates `options.part` against `/^[a-z][a-z0-9-]*$/`, requires `provide`, `render`, or `open`, and requires string `query`, throwing `TypeError` on violation.
- `[element.ts:EnTokenEditor.replaceSelection]` / `[element.ts:EnTokenEditor.undo]` / `[element.ts:EnTokenEditor.redo]` / `[element.ts:EnTokenEditor.openExtension]` / `[element.ts:EnTokenEditor.editToken]` Rejects mutations when `disabled`, `readOnly`, or `composing`; `replaceSelection()` also rejects stale revisions (`revision !== this.revision`).
- `[element.ts:EnTokenEditor.constructor]` Model `en-change` is prevented if host `en-change` is canceled, if `disabled`/`readOnly`, or if the element lost a live connection during dispatch.
- `[element.ts:EnTokenEditor.valid]` / `[element.ts:EnTokenEditor.complete]` / `[element.ts:EnTokenEditor.openPicker]` Extension sessions verify `valid(session)` (matching session/revision, unaborted signal, connected, editable, non-composing) before completing choices or opening external pickers.
- `[element.ts:EnTokenEditor.paint]` / `[element.ts:EnTokenEditor.readDOM]` / `[element.ts:EnTokenEditor.point]` / `[element.ts:EnTokenEditor.place]` Zero-width space (`\u200b`) caret stops inserted by `paint()` are stripped from all logical text and selection offset calculations.
- `[element.ts:EnTokenEditor.paint]` / `[element.ts:EnTokenEditor.paste]` Token renderer exceptions fall back to plain `run.text`, and structured clipboard import failures fall back to `text/plain`.

## Side Effects
- `[element.ts:EnTokenEditor.connectedCallback]` / `[element.ts:EnTokenEditor.disconnectedCallback]` Registers and disposes `ChatEditorAdapter` via `registerChatEditor()`.
- `[element.ts:EnTokenEditor.paint]` / `[element.ts:EnTokenEditor.place]` / `[element.ts:EnTokenEditor.close]` / `[element.ts:EnTokenEditor.refresh]` Imperatively replaces `contenteditable` children via `root.replaceChildren()`, updates DOM selection via `getSelection()?.setBaseAndExtent()`, and opens/closes manual popover via `showPopover()`/`hidePopover()`.
- `[element.ts:EnTokenEditor.focusIn]` / `[element.ts:EnTokenEditor.focusOut]` / `[element.ts:EnTokenEditor.trackPosition]` / `[element.ts:EnTokenEditor.position]` Adds/removes document, window, and `visualViewport` listeners (`selectionchange`, `pointerdown`, `focusin`, `scroll`, `resize`), schedules `requestAnimationFrame` positioning, and manages `observeEditorPopup` observers.
- `[element.ts:EnTokenEditor.paste]` / `[element.ts:EnTokenEditor.copy]` / `[element.ts:EnTokenEditor.drop]` Reads/writes `clipboardData` and `dataTransfer`.
- `[element.ts:EnTokenEditor.constructor]` / `[element.ts:EnTokenEditor.nativeInput]` / `[element.ts:EnTokenEditor.complete]` Dispatches `en-change`, `en-input`, and `en-action` events.

## Verification
- Run: `npm run test:fast`
