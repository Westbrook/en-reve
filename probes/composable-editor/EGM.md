# probes/composable-editor

## Overview
Experimental structured token-document model/history probe, a native `contenteditable` `probe-editor` custom element integrated with `en-chat-composer`, a Vite MPA dev server on port 4497, and two Playwright configurations (`*.spec.ts` and `token-editor.spec.ts`).

## Interface
- Exports `Run`, `DocumentValue`, `Selection` types and `EventTarget` subclass `EditorDocument` with `document`, `value`, `selection`, `revision`, `canUndo`, `canRedo`, `snapshot`, `reset`, `select`, `replace`, `delete`, `undo`, and `redo` `[document.ts:EditorDocument]`
- Defines custom element `probe-editor` (`ProbeEditor`) with `ChatEditorAdapter` `adapter`, `value`, `snapshot`, `end`, `insert`, and exposes `window.probe` `{composer, editor, sends, registerChatEditor}` `[fixture.ts:ProbeEditor]`
- Vite MPA server listening on `127.0.0.1:4497` with root `process.cwd()` `[server.mjs:createServer]`
- Default Playwright config matching `*.spec.ts` across `chromium`, `firefox`, `webkit` at `http://127.0.0.1:4497` `[playwright.config.ts:defineConfig]`
- Token editor Playwright config matching `token-editor.spec.ts` across `chromium`, `firefox`, `webkit` at `http://127.0.0.1:4497` with `EN_EXECUTION_OWN_SERVERS` toggle `[token-editor.config.ts:EN_EXECUTION_OWN_SERVERS]`

## Invariants
- `documentValue` requires string `text` on all runs, requires token runs to have non-empty distinct `id`, `type`, `text`, and `label`, merges adjacent text runs, drops empty text runs, and throws `TypeError` on unknown run kinds `[document.ts:documentValue]`
- Selection offsets must be finite (throws `TypeError` otherwise), clamp to `[0, value.length]`, and snap to grapheme or token boundaries via `Intl.Segmenter` `[document.ts:snap]`
- `replace` returns `'stale'` on `expectedRevision` mismatch and `'unchanged'` on identical serialized document; mutations use cancelable `dispatchChange` with `authorRevision` tracking and freeze state objects `[document.ts:replace]`
- `reset` increments `authorRevision` and `revisionValue`, resets selection to `{anchor: 0, focus: 0}`, and clears past/future undo stacks even for equal content `[document.ts:reset]`
- Vite server enforces `strictPort: true` on `127.0.0.1:4497` `[server.mjs:strictPort]`
- Both Playwright configs enforce `forbidOnly: true` and `workers: 3` `[playwright.config.ts:forbidOnly]`

## Side Effects
- Imports `@en-reve/elements/define/chat-composer.js`, registers custom element `probe-editor`, attaches DOM event listeners to `en-chat-composer` and `#insert`/`#undo`/`#redo` buttons, and assigns `window.probe` `[fixture.ts:customElements.define]`
- `ProbeEditor` registers/disposes its `ChatEditorAdapter` via `registerChatEditor` on connect/disconnect and mutates editable DOM via `document.execCommand('insertHTML'|'undo'|'redo')` `[fixture.ts:connectedCallback]`
- Starts a Vite HTTP server listening on `127.0.0.1:4497` `[server.mjs:server.listen]`

## Verification
- Run: `npm run test:probes`
