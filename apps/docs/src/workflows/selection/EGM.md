# Selection Workflow (`apps/docs/src/workflows/selection`)

## Overview
SSR-safe scrollable form-assignment reference workflow for `@en-reve/docs` demonstrating `en-combobox` over a frozen 40-project local catalog with disabled entries, native `FormData` submission, and generation-guarded invalid focus transfer.

## Interface
- `[index.ts:createSelectionWorkflow]` — `(opts: WorkflowOptions) => { render: () => TemplateResult; reset: () => void; dispose: () => void }` workflow controller factory.
- `[index.ts:selectionStyles]` — Re-exported Lit `CSSResult` stylesheet from `[styles.ts:selectionStyles]`.
- `[model.ts:projectItems]` — Frozen 40-entry `ReadonlyArray<{ value: string; label: string; disabled?: true }>` project catalog.
- `[model.ts:SelectionState]` — Workflow state contract (`acceptedId`, optional `submission` `{ sequence, id, label }`, `status`).
- `[model.ts:createSelectionState]` — `() => SelectionState` pure initial state factory (`acceptedId: 'project-01'`).
- `[styles.ts:selectionStyles]` — Lit `CSSResult` stylesheet for the selection workflow.
- `[template.ts:ProjectField]` — Combobox `HTMLElement` contract (`value`, `updateComplete`, `validity`, `reportValidity()`).
- `[template.ts:SelectionRefs]` — Template element ref bag (`form`, `project`).
- `[template.ts:SelectionActions]` — Form/field action handlers (`invalid`, `change`, `requestSubmit`, `submit`).
- `[template.ts:selectionTemplate]` — `(state: SelectionState, refs: SelectionRefs, actions: SelectionActions) => TemplateResult` Lit view renderer.

## Invariants
- `[index.ts:createSelectionWorkflow]` `[model.ts:projectItems]` `[model.ts:createSelectionState]` — Construction reads no DOM or form state, and `projectItems` is frozen via `Object.freeze` with 40 local items (`project-07`, `project-19`, and `project-33` marked `disabled: true`).
- `[index.ts:createSelectionWorkflow]` `[template.ts:selectionTemplate]` — `acceptedId` updates only via `afterAcceptedChange` on `@en-change` while unfinished filter text stays in the native combobox editor; `submit()` calls `event.preventDefault()`, requires `refs.project.value?.reportValidity()`, reads `FormData('project')`, and rejects unknown or disabled catalog items.
- `[index.ts:createSelectionWorkflow]` — `invalid()` ignores bubbled events from other targets, increments `validationGeneration`, and focuses `field` after `field.updateComplete` only when `!disposed`, `generation === validationGeneration`, `refs.project.value === field`, `field.isConnected`, and `field.validity?.valid === false`; `dispose()` marks `disposed = true` permanently.

## Side Effects
- `[index.ts:createSelectionWorkflow]` — Invokes `WorkflowOptions.requestUpdate()` on accepted selection updates, form submissions, and resets while `!disposed`.
- `[index.ts:createSelectionWorkflow]` — Calls `event.preventDefault()` on `@invalid` and `@submit`, awaits `field.updateComplete` before `field.focus()`, writes `refs.project.value.value = state.acceptedId` on `reset()`, invokes `reportValidity()` and `requestSubmit()`, and reads `new FormData(form)`.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
