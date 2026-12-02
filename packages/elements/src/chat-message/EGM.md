# Chat Message

## Overview
Implements `EnChatMessage` (`en-chat-message`), a slotted `<article>` chat message presentation with `author`, `label`, and `outgoing` properties and explicit programmatic article focusing.

## Interface
- `[element.ts:EnChatMessage]` Custom element class (`en-chat-message`, extends `EnElement`) with properties `author` (default `'Participant'`), `label` (default `''`), and `outgoing` (`boolean`, reflected, default `false`).
- `[element.ts:EnChatMessage.focus]` Public method explicitly focusing the internal `<article>`.
- `[element.ts:HTMLElementTagNameMap]` Declares global tag mapping `'en-chat-message': EnChatMessage`.

## Invariants
- `[element.ts:EnChatMessage.render]` Computes `<article>` `aria-label` as `this.label || this.author`.

## Side Effects
- `[element.ts:EnChatMessage.focus]` Sets `article.tabIndex = -1` on the shadow `<article>` and calls `article.focus(options)`.

## Verification
- Run: `npm run test:fast`
