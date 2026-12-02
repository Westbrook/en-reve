# Chat Composer

## Overview
Implements `EnChatComposer` (`en-chat-composer`), a slotted chat message composer supporting `en-textarea`, native `textarea`, or registered `ChatEditorAdapter` editors with IME composition guards, `Ctrl/Meta+Enter` send shortcut, and cancelable `en-action` (`'send'`) events.

## Interface
- `[element.ts:EnChatComposer]` Custom element class (`en-chat-composer`, extends `EnElement`) with properties `label` (default `'Message composer'`), `sendLabel` (attr `'send-label'`, default `'Send message'`), `sending` (`boolean`, reflected), `allowEmpty` (attr `'allow-empty'`, `boolean`), and internal state `hasSend`.
- `[element.ts:EnChatComposer.value]` Read-only getter returning the current slotted editor value or `''`.
- `[element.ts:EnChatComposer.requestSend]` Public method validating and proposing a send action, returning `boolean`.
- `[element.ts:EnChatComposer.focus]` Public method delegating focus to the slotted editor adapter.
- `[element.ts:HTMLElementTagNameMap]` Declares global tag mapping `'en-chat-composer': EnChatComposer`.

## Invariants
- `[element.ts:EnChatComposer.requestSend]` Never clears editor content; returns `false` when no editor, `sending`, `composing`, `dispatching`, `disabled`, `readOnly`, `reportValidity()` fails, or value is blank with `!allowEmpty`; re-verifies editor identity, state, and adapter registration after validation and snapshotting.
- `[element.ts:EnChatComposer.editor]` Selects the first flattened `slot[name="editor"]` element with a registered `ChatEditorAdapter`, falling back to `en-textarea` or native `textarea`.
- `[element.ts:EnChatComposer.keydown]` Invokes `requestSend()` only for owned editor events on `Ctrl+Enter` or `Meta+Enter` without `Alt`/`Shift`, when not `defaultPrevented` and not composing (`!isComposing && keyCode !== 229 && !this.composing`).

## Side Effects
- `[element.ts:EnChatComposer.connectedCallback]` Adds `compositionstart`, `compositionend`, and `keydown` event listeners to `this`.
- `[element.ts:EnChatComposer.disconnectedCallback]` Resets `composing = false` and removes `compositionstart`, `compositionend`, and `keydown` listeners from `this`.
- `[element.ts:EnChatComposer.firstUpdated]` Removes `OPTIONAL_SLOT_PRESENCE_ATTRIBUTE` from the host element and reconciles `hasSend`.
- `[element.ts:EnChatComposer.requestSend]` Invokes `editor.adapter.reportValidity()` and dispatches cancelable `en-action` (`action: 'send'`, detached snapshot data) via `dispatchAction`.
- `[element.ts:EnChatComposer.compositionEnd]` Queues a microtask via `queueMicrotask` to reset `composing = false`.
- `[element.ts:EnChatComposer.focus]` Calls `editor.adapter.focus(options)`.

## Verification
- Run: `npm run test:fast`
