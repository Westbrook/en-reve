# Conversation Demo (`apps/docs/src/conversation`)

## Overview
Local, SSR-hydratable conversation demo application (`en-conversation-app`) for `@en-reve/docs` with simulated assistant turns, prompt suggestions, local file-name attachments, and `spectrum-inspired` theme preset loading.

## Interface
- `[app.ts:ConversationApp]` — Exported light-DOM `LitElement` subclass exposing `prepareTheme()`, `previewCSS`, `createRenderRoot()`, `firstUpdated()`, `disconnectedCallback()`, and `render()`.

## Invariants
- `[app.ts:ConversationApp.firstUpdated]` — Aborts theme painting and re-rendering if `!this.isConnected` after awaiting `prepareTheme()`.
- `[app.ts:ConversationApp.send]` `[app.ts:ConversationApp.keydown]` — Ignores empty trimmed prompts or submissions while `busy` is true; submits on `Enter` only without `Shift` and while `!event.isComposing`; maps prompts to `ResponseKind` (`'chart' | 'poster' | 'pipeline' | 'outline' | 'general'`) via regex matching.
- `[app.ts:ConversationApp.attach]` `[app.ts:ConversationApp.render]` — Caps attachments to at most 3 file names (`.slice(0, 3)`) without reading file contents, disables attachment addition at `>= 3` and send when `!draft.trim() || busy`, and caps `#conversation-prompt` at `maxlength="4000"`.

## Side Effects
- `[app.ts:ConversationApp.createRenderRoot]` `[app.ts:ConversationApp.firstUpdated]` `[app.ts:ConversationApp.disconnectedCallback]` — Hydrates light-DOM SSR output (`data-ssr`), reads `location.search` (`progress-report`) and pre-hydration `#conversation-prompt` value, attaches/disconnects `DocumentTheme`, asynchronously loads `'spectrum-inspired'` via `loadPreset()`, and clears pending `setTimeout` timers.
- `[app.ts:ConversationApp.send]` `[app.ts:ConversationApp.reset]` `[app.ts:ConversationApp.chooseSuggestion]` `[app.ts:ConversationApp.changeAppearance]` `[app.ts:ConversationApp.copy]` `[app.ts:ConversationApp.attach]` `[app.ts:ConversationApp.removeAttachment]` — Mutates `#conversation-prompt` and file input `.value`, invokes `.focus()` and `scrollIntoView()`, schedules a 650ms `setTimeout` for simulated responses, re-applies `DocumentTheme` appearance, and writes responses to `navigator.clipboard`.
- `[main.ts:customElements.define]` — Imports SSR hydrate support and element definitions (`button`, `icon`, `badge`) and registers `'en-conversation-app'`.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
