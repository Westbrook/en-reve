# Progress Steps

## Overview
Implements the `en-progress-steps` custom element (`EnProgressSteps`) for ordered workflow step navigation from authored `en-progress-step` children or an `items` array, with responsive compact `<details>` disclosure, focus recovery, and cancelable step selection.

## Interface
- `[element.ts:ProgressStep]` Data interface `{ readonly value: string; readonly label: string; readonly status?: 'pending' | 'complete' | 'error'; readonly disabled?: boolean }`.
- `[element.ts:EnProgressSteps]` Custom element class (`HTMLElementTagNameMap['en-progress-steps']`) extending `EnElement` with properties `value` (getter/setter), `items`, `label`, `disabled`, `readOnly` (`readonly`), `currentLabel`, `completeLabel`, `errorLabel`, `pendingLabel`, `summaryLabel`, `completedLabel`.
- `[element.ts:EnProgressSteps.render]` Exposes default slot, `step-{value}` / form-slot label slots, `summary` slot, and CSS parts `base`, `disclosure`, `disclosure-control`, `list`, `item`, `control`, `number`, `label`, `status`, `error`.
- `[index.ts:EnProgressSteps]` Re-exports `EnProgressSteps` and type `[index.ts:ProgressStep]`.

## Invariants
- `[element.ts:EnProgressSteps.steps]` Direct `en-progress-step` children (via `FormChildrenController`, excluding `hidden`) take precedence over `items`; invalid `items` throw in `normalizeProgressItems`, populate `dataError`, and render an empty step list plus `part="error"`.
- `[element.ts:EnProgressSteps.value]` Setter increments `revision`, coerces `null`/`undefined` to `''`, and updates silently without emitting `'en-change'`.
- `[element.ts:EnProgressSteps.allowed]` and `[element.ts:EnProgressSteps.choose]` Reject step activation when child validation has an error, `disabled`, `readOnly`, or the target step is missing/disabled; `choose` dispatches cancelable `'en-change'` with `revision`, staging/rollback, and `canCommit`, closing compact disclosure unless canceled.
- `[element.ts:EnProgressSteps.recoverResponsiveFocus]` and `[element.ts:EnProgressSteps.observeSize]` Keep focus visible across compact/wide container transitions by setting `details.open = true` when a focused step button enters compact mode and moving focus from `<summary>` to a step button or `<nav>` when leaving compact mode.
- `[element.ts:EnProgressSteps.willUpdate]` and `[element.ts:EnProgressSteps.updated]` Recover focus to the nearest enabled button or `<nav>` if the previously focused step button is disconnected or disabled after an update.

## Side Effects
- `[element.ts:EnProgressSteps.observeSize]` / `[element.ts:EnProgressSteps.connectedCallback]` / `[element.ts:EnProgressSteps.firstUpdated]` / `[element.ts:EnProgressSteps.disconnectedCallback]` Attaches and disconnects a `ResizeObserver` on `this` and instantiates `FormChildrenController`.
- `[element.ts:EnProgressSteps.closeDisclosure]` / `[element.ts:EnProgressSteps.recoverResponsiveFocus]` / `[element.ts:EnProgressSteps.observeSize]` / `[element.ts:EnProgressSteps.updated]` Mutates `details.open` and calls `.focus({ preventScroll: true })`.
- `[element.ts:EnProgressSteps.choose]` Dispatches cancelable `'en-change'` on `this`.

## Verification
- Run: `npm run test:fast`
