# Chat Workflow (`apps/docs/src/workflows/chat`)

## Overview
Contextual creative-control chat reference workflow for `@en-reve/docs` modeling plain-text conversation turns, IME-safe draft composition, collaborator scene revisions, permission/target changes, and a finite-schema image-opacity adjustment card requiring explicit preview validation before application.

## Interface
- `[index.ts:createChatWorkflow]` — `(opts: { requestUpdate(): void }) => { styles: CSSResult; render: () => TemplateResult; reset: () => void; dispose: () => void }` workflow controller factory.
- `[index.ts:chatStyles]` — Re-exported Lit `CSSResult` stylesheet from `[styles.ts:chatStyles]`.
- `[model.ts:Scene]` — Editable scene state `{ targetPresent: boolean; canEdit: boolean; opacity: number; revision: number }`.
- `[model.ts:Adjustment]` — Validated adjustment contract (`capability: 'image.opacity.write'`, `action: 'set-image-opacity'`, `target: { kind: 'image'; id: 'cover-image' }`, `value: number`, `baseRevision: number`).
- `[model.ts:Problem]` — Validation/transport failure descriptor (`code`, `message`).
- `[model.ts:ReplyScenario]` — Fixture reply scenario union (`'success' | 'fail-once' | 'invalid-action' | 'invalid-target' | 'invalid-value' | 'invalid-capability'`).
- `[model.ts:DeliveryMode]` — Fixture delivery timing union (`'immediate' | 'delayed' | 'held'`).
- `[model.ts:AdjustmentPhase]` — Card lifecycle union (`'suggested' | 'preview' | 'applying' | 'failed' | 'stale' | 'blocked' | 'applied' | 'canceled'`).
- `[model.ts:ContextCard]` — Adjustment context card state (`sourceId`, `payload`, `phase`, optional `preview` and `problem`).
- `[model.ts:Turn]` — Conversation turn record (`id`, `speaker`, `text`, optional `delivery`, `submittedDraftRevision`, `resolution`, `referencesAdjustment`).
- `[model.ts:ChatState]` — Workflow state contract (`draft`, `draftRevision`, `composing`, `scene`, `turns`, `card`, `nextTurn`, `status`, `unread`, `nextReply`, `nextApply`, `delivery`).
- `[model.ts:initialDraft]` — Default composer prompt string.
- `[model.ts:initialChatState]` — `() => ChatState` pure initial state factory.
- `[model.ts:validateAdjustment]` — `(payload: unknown, scene: Scene) => Result<Adjustment, Problem>` schema, permission, target, and revision validator.
- `[model.ts:scriptedAdjustment]` — `(scene: Scene, scenario: ReplyScenario) => unknown` fixture payload generator.
- `[model.ts:refreshAdjustment]` — `(payload: unknown, scene: Scene) => Result<Adjustment, Problem>` base-revision rebasing helper.
- `[model.ts:changeProposedValue]` — `(payload: unknown, value: number) => unknown` proposed opacity updater.
- `[model.ts:unresolved]` — `(card: ContextCard | undefined) => boolean` predicate returning true unless `applied` or `canceled`.
- `[model.ts:previewValue]` — `(card: ContextCard | undefined) => number | undefined` integer `[0, 100]` extractor.
- `[styles.ts:chatStyles]` — Lit `CSSResult` stylesheet for the chat workflow.
- `[template.ts:Composer]` — `HTMLElement` contract with mutable `value: string`.
- `[template.ts:NumericField]` — `HTMLElement` contract exposing `reportValidity(): boolean`.
- `[template.ts:ChatRefs]` — Template element ref bag (`root`, `composer`, `heading`, `slider`).
- `[template.ts:ChatActions]` — Action callback contract consumed by the chat template.
- `[template.ts:chatTemplate]` — `(state, refs, actions, pending) => TemplateResult` Lit view renderer.

## Invariants
- `[index.ts:createChatWorkflow]` — Construction is pure and keeps `ChatState` inside an instance-local `Signal.State<ChatState>` without DOM reads or module-level mutable state; once `dispose()` runs, `write()` and async continuations become no-ops.
- `[model.ts:validateAdjustment]` `[model.ts:refreshAdjustment]` — Enforces `capability === 'image.opacity.write'`, `action === 'set-image-opacity'`, `target` `{ kind: 'image', id: 'cover-image' }` with `scene.targetPresent`, integer `value` in `[0, 100]`, safe integer `baseRevision >= 1`, `scene.canEdit`, and `baseRevision === scene.revision` (`'stale'` on mismatch); `refreshAdjustment` updates only `baseRevision`.
- `[index.ts:createChatWorkflow]` — `apply()` requires an existing `card.preview` in `'preview'` or `'failed'` phase, checks `refs.slider.value.reportValidity()` and `validateAdjustment()`, and re-verifies `request.isCurrent()`, `card.sourceId`/`previewSnapshot` identity, and `validateAdjustment(result.value, current.scene)` after awaiting delivery; `propose()` resets `phase` to `'suggested'` and clears `preview`.
- `[model.ts:unresolved]` `[index.ts:createChatWorkflow]` — At most one unresolved adjustment card exists at any time; assistant replies never overwrite an unresolved card.
- `[index.ts:createChatWorkflow]` `[template.ts:chatTemplate]` — `send()` blocks while `composing` is true or non-retry `draft.trim()` is empty, binds `.value=${initialDraft}` without clobbering active edits, and clears `refs.composer.value.value = ''` only when `!state.composing`, `draftRevision === submittedDraftRevision`, and `draft === turn.text`.
- `[index.ts:createChatWorkflow]` — `sourceElement` matches `.chat-turn` nodes by comparing `element.id === id` in JavaScript rather than interpolating untrusted text into CSS selectors.

## Side Effects
- `[index.ts:createChatWorkflow]` — Mutates the instance-local `Signal.State<ChatState>` via `signal.set()` and calls `requestUpdate()` on state and fixture transitions.
- `[index.ts:createChatWorkflow]` — Writes `refs.composer.value.value` on matching send completion or `reset()`, calls `refs.slider.value.reportValidity()`, inspects `:focus-within`, and invokes `.focus()` on the composer, context heading, and `.chat-turn` elements.
- `[index.ts:createChatWorkflow]` `[template.ts:chatTemplate]` — Schedules microtasks via `queueMicrotask` (IME `compositionEnd` and `@en-action` send dispatch) and immediate, 600ms delayed, or held tasks via `createFixtureScheduler`.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
