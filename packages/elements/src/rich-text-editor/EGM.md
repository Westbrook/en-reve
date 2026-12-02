# Rich Text Editor

## Overview
Implements `EnRichTextEditor` (`<en-rich-text-editor>`), a ProseMirror-backed rich block editor with strict schema validation, sanitized/structured clipboard support, revision-bound range resolution/decorations, and application-owned token and picker extensions.

## Interface
- `[element.ts:EnRichTextEditor]` Custom element class extending `EnElement<RichTextEditorEventMap>` and augmenting `HTMLElementTagNameMap['en-rich-text-editor']`.
- `[element.ts:RichRangeReplacement]` / `[element.ts:RichEditorCommand]` / `[element.ts:RichCommandState]` / `[element.ts:RichTextEditorEventMap]` Public types and re-exports (`EditorInputEvent`, `EditorActionEvent`, `RichRange`, `RichRangeDecoration`, `RichRangeReplacement`, `RichDocument`, `RichNode`, `richDocumentFromRuns`, `RichEditorCommand`, `RichCommandState`, `RichTextEditorChangeReason`, `RichTextEditorChangeEvent`, `RichTextEditorEventMap`).
- `[element.ts:EnRichTextEditor.properties]` / `[element.ts:EnRichTextEditor.document]` / `[element.ts:EnRichTextEditor.value]` / `[element.ts:EnRichTextEditor.revision]` Properties and getters: `label`, `description`, `messages`, `disabled`, `readOnly` (attr `'readonly'`), `value`, `document`, `revision`, `draftValue`, `composing`, `hasSelection`, `selectionKey`, `extensionOpen`.
- `[element.ts:EnRichTextEditor.captureBookmark]` / `[element.ts:EnRichTextEditor.decorateRanges]` / `[element.ts:EnRichTextEditor.replaceRanges]` / `[element.ts:EnRichTextEditor.execute]` / `[element.ts:EnRichTextEditor.registerExtension]` / `[element.ts:EnRichTextEditor.registerToken]` / `[element.ts:EnRichTextEditor.openExtension]` / `[element.ts:EnRichTextEditor.editToken]` Public methods: `captureBookmark`, `restoreBookmark`, `captureRange`, `validateRange`, `decorateRanges`, `clearRangeDecorations`, `replaceRanges`, `getSelectionRect`, `replaceBookmark`, `getCommandState`, `execute`, `undo`, `redo`, `registerExtension`, `registerToken`, `openExtension`, `editToken`, `focus`.
- `[document.ts:richSchema]` / `[document.ts:validateRichDocument]` / `[document.ts:richSnapshot]` / `[document.ts:richText]` / `[document.ts:richHTML]` Schema and serialization helpers plus re-exports (`decodeRichDocument`, `richDocumentFromRuns`, `safeEditorLink`, `richDocumentText`, `RichDocument`, `RichNode`, `RichDocumentLimits`).
- `[clipboard.ts:clipboardRuns]` / `[clipboard.ts:clipboardHTML]` / `[clipboard.ts:runsSlice]` / `[clipboard.ts:importRichClipboard]` / `[clipboard.ts:externalRichClipboard]` Clipboard conversion and sanitization helpers.
- `[ranges.ts:RichRange]` / `[ranges.ts:RichRangeDecoration]` / `[ranges.ts:ResolvedRichRange]` / `[ranges.ts:resolveRichRange]` Range resolution types and pure resolver.

## Invariants
- `[document.ts:nodes]` / `[document.ts:marks]` / `[document.ts:richSchema]` Restricts blocks to `paragraph`, `heading` (levels 1-3), `bullet_list`, `ordered_list`, `list_item`; inlines to `text`, `hard_break`, atomic `token`; marks to `strong`, `em`, and non-inclusive `link` (`safeEditorLink`-validated, `rel="noopener noreferrer"`); `token` omits `parseDOM` so clipboard HTML never reconstructs trusted token identity.
- `[document.ts:freeze]` / `[document.ts:richSnapshot]` Recursively freezes the returned `RichDocument` (`type: 'en-rich-text'`, `version: 1`).
- `[clipboard.ts:importRichClipboard]` Validates object/content array/`openStart`/`openEnd` bounds, `node.check()`, heading level in `[1, 2, 3]`, `ordered_list` order >= 1 safe integer, `safeEditorLink` on link marks, `validateClipboardRuns` on tokens, and open depths <= `Slice.maxOpen`.
- `[clipboard.ts:externalRichClipboard]` Rejects HTML longer than `editorClipboardLimit`, parses inside a detached inert `HTMLDocument`, discards `SCRIPT`/`STYLE`/`IFRAME`/`OBJECT`/`EMBED`/`SVG`/`MATH`/`TEMPLATE`/`NOSCRIPT`/`HEAD`, copies only allowlisted tags with safe `href` and positive safe-integer `OL` `start`, and aborts if depth > 40 or node count > 20000.
- `[ranges.ts:resolveRichRange]` Returns `undefined` for mismatched `revision`, invalid/inverted/non-safe-integer offsets, mismatched `expectedText`, or endpoints splitting an atomic token or grapheme cluster via `Intl.Segmenter`.
- `[element.ts:EnRichTextEditor.document]` Author document writes validate via `validateRichDocument`, increment `authorVersion`, close active sessions, defer while composing, and reset ProseMirror history.
- `[element.ts:EnRichTextEditor.decorateRanges]` Rejects empty or duplicate decoration IDs and invalid ranges without changing focus, selection, or undo history.
- `[element.ts:EnRichTextEditor.replaceRanges]` Requires editable state, nonempty list, valid nonoverlapping/noncoincident ranges, and schema-valid resulting document applied in one `closeHistory` transaction.
- `[element.ts:EnRichTextEditor.registerExtension]` / `[element.ts:EnRichTextEditor.registerToken]` Throws `TypeError` unless `provide`, `render`, or `open` is defined; throws `TypeError` if `options.part` fails `/^[a-z][a-z0-9-]*$/`.
- `[element.ts:EnRichTextEditor.commit]` Rejects doc-changing transactions when `disabled` or `readOnly`, validates proposed snapshots, and gates commits through cancelable `dispatchChange` with staging and rollback.
- `[element.ts:EnRichTextEditor.execute]` Rejects `'link'` without `safeEditorLink(value)` and rejects commands when `!editable`.
- `[element.ts:EnRichTextEditor.mount]` Guards async `import('prosemirror-view')` with `mountGeneration` and `ownerDocument` checks and retries at most once if a token renderer mutates state during mount (throwing on second retry).

## Side Effects
- `[element.ts:EnRichTextEditor]` Provides `editorExtensionContext` and `richEditorCommandContext` via `ContextProvider` and consumes `editorMessagesContext` via `ScopedContext`.
- `[element.ts:EnRichTextEditor.connectedCallback]` Registers the editor via `registerChatEditor` and schedules `mount()` after `updateComplete` if already updated.
- `[element.ts:EnRichTextEditor.mount]` / `[element.ts:EnRichTextEditor.observeNativeSelection]` Dynamically imports `'prosemirror-view'`, clears `.mount` DOM children, instantiates `EditorView`, subscribes to `ownerDocument` `selectionchange`, and dispatches `en-editor-state`.
- `[element.ts:EnRichTextEditor.disconnectedCallback]` Increments `mountGeneration`, unregisters chat editor, removes `selectionchange` listener, closes active session (aborting `AbortController`), and calls `view.destroy()`.
- `[element.ts:EnRichTextEditor.commit]` / `[element.ts:EnRichTextEditor.complete]` / `[element.ts:EnRichTextEditor.keydown]` / `[element.ts:EnRichTextEditor.notify]` Dispatches custom events: cancelable `en-change`, `en-input`, cancelable `en-action`, cancelable `en-toolbar-request` (on `Alt+F10`), and bubbling/composed `en-editor-state`.
- `[element.ts:EnRichTextEditor.copy]` / `[element.ts:EnRichTextEditor.paste]` Reads/writes `event.clipboardData`, calls `event.preventDefault()`, and commits ProseMirror transactions.
- `[element.ts:EnRichTextEditor.start]` / `[element.ts:EnRichTextEditor.close]` / `[element.ts:EnRichTextEditor.refresh]` / `[element.ts:EnRichTextEditor.track]` / `[element.ts:EnRichTextEditor.position]` Extension sessions manage `AbortController`, `EditorQueryTask`, manual popover `showPopover()`/`hidePopover()`, ARIA attributes on `view.dom`, `requestAnimationFrame` positioning, and document/window/`visualViewport`/`ResizeObserver` listeners.
- `[element.ts:EnRichTextEditor.restoreNativeDirection]` / `[element.ts:EnRichTextEditor.observeNativeSelection]` / `[element.ts:EnRichTextEditor.mount]` Mutates native `Selection` via `setBaseAndExtent`, queues microtasks to reconcile direction, and schedules `setTimeout(..., 0)` on `compositionend` to flush deferred document writes.

## Verification
- Run: `npm run test:fast`
