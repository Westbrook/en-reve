# File Upload

## Overview
Implements the form-associated `EnFileUpload` (`en-file-upload`) custom element with native file input, multi-surface drag-and-drop ownership (`FileDropController`), transactional `en-change` selection, `en-reject` validation reporting, and accessible file list management.

## Interface
- `[element.ts:EnFileUpload]` Form-associated (`static formAssociated = true`) class extending `EnElement` for tag `'en-file-upload'` (`HTMLElementTagNameMap['en-file-upload']`) with properties: `error`, `files`, `for`, `dropTarget`, `dragging` (read-only), `name`, `accept`, `multiple`, `disabled`, `required`, `maxFileSize` (attr `'max-file-size'`), `label`, `description`, `chooseLabel` (attr `'choose-label'`), `dropLabel` (attr `'drop-label'`), `validationText` (attr `'validation-text'`), `constraintsText` (attr `'constraints-text'`), `removeLabel`, `rejectionText`.
- `[element.ts:EnFileUpload.focus]` Focuses/blurs native file input (`focus()`, `blur()`) and exposes form-associated getters/methods: `labels`, `willValidate`, `form`, `validity`, `validationMessage`, `checkValidity()`, `reportValidity()`, `formDisabledCallback()`, `formResetCallback()`, `formStateRestoreCallback()`.
- `[element.ts:FileSelectionReason]` Union type `'select' | 'drop' | 'remove'`; also re-exports `FileRejection` and `FileRejectionDetail`.
- `[index.ts:EnFileUpload]` Re-exports `EnFileUpload`, `FileSelectionReason`, `FileRejection`, and `FileRejectionDetail`.
- `[drop-controller.ts:FileDropController]` `ReactiveController` managing drag/drop event ownership across the host and an optional external drop target.
- `[drop-controller.ts:Host]` Type alias `HTMLElement & ReactiveControllerHost`.
- `[template.ts:FileUploadView]` View interface for `fileUploadTemplate`.
- `[template.ts:fileUploadTemplate]` Lit template rendering field, label/description slots, dropzone, native `<input type="file">`, file list with `en-button`/`en-icon` removal actions, and status error region.

## Invariants
- `[element.ts:EnFileUpload.files]` Stores and exposes a deduplicated, `Object.freeze`-frozen `readonly File[]`; author writes increment `#revision`, clear `#error`, and emit no `'en-change'`.
- `[element.ts:EnFileUpload.propose]` Validates proposed files with `fileRejections`; rejected batches apply no partial selection (retaining previous files) and dispatch non-cancelable `'en-reject'` with frozen `{ files, rejections }`; valid batches execute through cancelable `dispatchChange` with staging, rollback, and `canCommit` re-validation.
- `[element.ts:EnFileUpload.onDrop]` Ignores non-file drags, empty drops, and directory entries (`webkitGetAsEntry?.()?.isDirectory`) so unsupported drops never clear an existing selection.
- `[element.ts:EnFileUpload.firstUpdated]` Preserves pre-upgrade DSD native input selections when `!this.#revision && nativeFiles.length`.
- `[element.ts:EnFileUpload.select]` Calls `event.stopPropagation()` on native `<input>` `'change'` events so only `'en-change'` is exposed publicly.
- `[drop-controller.ts:FileDropController.handle]` Assigns file drops to the nearest owned surface in `event.composedPath()`; duplicate ownership on a surface (`set.size !== 1`) rejects the drop (`event.preventDefault()`, `dropEffect = 'none'`, `clear()`) rather than picking by registration order.
- `[drop-controller.ts:FileDropController.refresh]` Attaches to an external target only when `target !== this.host && target.isConnected && target.ownerDocument === this.host.ownerDocument`.

## Side Effects
- `[element.ts:EnFileUpload.setDragDepth]` Toggles the reflected `'dragging'` attribute on the host element.
- `[element.ts:EnFileUpload.propose]` Dispatches bubbling, composed `'en-reject'` `CustomEvent` on rejection or cancelable `'en-change'` via `dispatchChange` on valid selection.
- `[element.ts:EnFileUpload.syncNative]` Mutates shadow `<input type="file">` `.files` via `DataTransfer` (or clears `.value = ''` if `DataTransfer` assignment is unsupported).
- `[element.ts:EnFileUpload.removeFile]` Moves focus via `updateComplete` microtask to an adjacent `.en-file-remove` button or native `<input>` when removing the focused button returns focus to host/body.
- `[element.ts:EnFileUpload.#form]` Calls `attachInternals()` and uses `FormController` to sync `FormData` and constraint validity; constructor registers host `'invalid'` listener to reveal validation messages.
- `[drop-controller.ts:FileDropController]` Mutates module-level `WeakMap` `owners`, creates/disconnects `MutationObserver` on root (and external target root), attaches/removes `'dragend'`/`'drop'` listeners on `ownerDocument`, and attaches/removes `'dragenter'`/`'dragover'`/`'dragleave'`/`'drop'` listeners on owned surfaces.

## Verification
- Run: `npm run test:fast`
