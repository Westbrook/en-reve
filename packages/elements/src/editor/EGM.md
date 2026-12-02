# Editor

## Overview
Provides shared TypeScript contracts, versioned Lit context tokens, runtime host type guards, event types, extension/picker/token interfaces, and localized message resolution for token and rich-text editors.

## Interface
- `[context.ts:RichEditorCommandHost]` Interface extending `HTMLElement` exposing `revision`, `selectionKey`, `hasSelection`, `disabled`, `readOnly`, `composing`, `extensionOpen`, `captureBookmark()`, `restoreBookmark()`, `execute()`, `getCommandState()`, and `getSelectionRect()`.
- `[context.ts:editorExtensionContext]` Lit context token keyed by `'@en-reve/editor-extension/v1'` for `EditorExtensionHost | undefined`.
- `[context.ts:richEditorCommandContext]` Lit context token keyed by `'@en-reve/rich-editor-command/v1'` for `RichEditorCommandHost | undefined`.
- `[context.ts:isEditorExtensionHost]` Runtime type guard verifying `EditorExtensionHost` capability.
- `[context.ts:isRichEditorCommandHost]` Runtime type guard verifying `RichEditorCommandHost` capability.
- `[events.ts:EditorInputEvent]` `CustomEvent<DraftInputDetail>` type for `'en-input'`.
- `[events.ts:EditorActionEvent]` `CustomEvent<ActionDetail<string, ChatEditorData | undefined>>` type for `'en-action'`.
- `[events.ts:EditorEventMap]` Event map interface declaring `'en-input'` and `'en-action'`.
- `[extensions.ts:TokenImportContext]` Re-exported clipboard token import context type.
- `[extensions.ts:TokenRun]` `Extract<Run, { kind: 'token' }>` type alias.
- `[extensions.ts:EditorChoice]` Choice item interface (`{ id, label, description?, insert?, action?, data? }`).
- `[extensions.ts:EditorQuery]` Query input interface (`{ query, signal: AbortSignal }`).
- `[extensions.ts:EditorPickerSession]` Picker lifecycle interface (`{ query, token?, getAnchorRect(), openPicker(), signal, commit(), cancel() }`).
- `[extensions.ts:EditorExtension]` Extension definition interface (`{ id, trigger, label, match?, provide?, renderOption?, select?, open?, render? }`).
- `[extensions.ts:TokenRenderer]` Function type `(token: TokenRun) => Node`.
- `[extensions.ts:TokenOptions]` Token behavior options (`{ importToken?, extension?, part?, deleteBehavior?: 'remove' | 'edit' }`).
- `[extensions.ts:EditorExtensionHost]` `HTMLElement` interface exposing `registerExtension(extension): () => void`.
- `[extensions.ts:EditorSelectionHost]` `HTMLElement` interface exposing `captureBookmark()`, `restoreBookmark()`, `replaceBookmark()`.
- `[messages.ts:EditorMessages]` Partial localization dictionary interface for `suggestions`, `instructions`, `commands`, and `link`.
- `[messages.ts:editorMessages]` Function resolving partial `EditorMessages` against English defaults.

## Invariants
- `[context.ts:editorExtensionContext]` and `[context.ts:richEditorCommandContext]` Use versioned string context keys (`'@en-reve/editor-extension/v1'`, `'@en-reve/rich-editor-command/v1'`) for cross-bundle interoperability.
- `[context.ts:isEditorExtensionHost]` Requires element `nodeType === 1` and `typeof host.registerExtension === 'function'`.
- `[context.ts:isRichEditorCommandHost]` Requires element `nodeType === 1`, methods `['captureBookmark', 'restoreBookmark', 'execute', 'getCommandState', 'getSelectionRect']`, numeric `revision`, string `selectionKey`, and boolean flags `['hasSelection', 'disabled', 'readOnly', 'composing', 'extensionOpen']`.
- `[messages.ts:editorMessages]` Always returns complete resolved dictionaries for `suggestions`, `instructions`, `commands`, and `link` via `resolveMessages`.

## Side Effects
- None

## Verification
- Run: `npm run test:fast`
