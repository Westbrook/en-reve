# Settings Workflow (`apps/docs/src/workflows/settings`)

## Overview
Interactive creative output settings reference workflow for `@en-reve/docs`, providing local/saved/incoming settings state, a deterministic simulated persistence and collaboration service, an application command catalog, six guided review scenarios, a Lit template, and scoped styles.

## Interface
- `[commands.ts:SettingsCommandAction]` — Union type of supported command identifiers (`'settings.save' | 'settings.restore-opacity' | 'settings.cancel-save' | 'settings.review-incoming'`).
- `[commands.ts:SettingsCommand]` — Readonly command descriptor (`action`, `label`, `keywords`, `disabled`).
- `[commands.ts:settingsCommands]` — `(state: SettingsState) => readonly SettingsCommand[]` deriving command availability and labels from workflow state.
- `[commands.ts:commandUnavailable]` — `(state: SettingsState, action: SettingsCommandAction) => string` returning user-facing explanation text for unavailable commands.
- `[index.ts:settingsStyles]` — Re-exported Lit `CSSResult` stylesheet from `[styles.ts:settingsStyles]`.
- `[index.ts:settingsScenarios]` — Re-exported readonly array of `SettingsScenario` definitions from `[scenarios.ts:settingsScenarios]`.
- `[index.ts:getSettingsScenario]` — Re-exported scenario lookup helper from `[scenarios.ts:getSettingsScenario]`.
- `[index.ts:SettingsScenario]` — Re-exported scenario metadata interface from `[scenarios.ts:SettingsScenario]`.
- `[index.ts:SettingsScenarioId]` — Re-exported scenario identifier union from `[scenarios.ts:SettingsScenarioId]`.
- `[index.ts:SettingsWorkflowOptions]` — Factory options contract (`requestUpdate`, optional `scenario`, `preparePalette`, `preloadPalette`).
- `[index.ts:createSettingsWorkflow]` — `(options: SettingsWorkflowOptions) => { render(): TemplateResult; reset(): void; dispose(): void }` workflow controller factory.
- `[model.ts:CreativeSettings]` — Readonly settings record (`opacity`, `format: 'png' | 'svg'`, `layout: 'portrait' | 'landscape'`, `background: boolean`).
- `[model.ts:SettingsSnapshot]` — Readonly revisioned snapshot (`revision: number`, `settings: CreativeSettings`).
- `[model.ts:SettingsState]` — Workflow state contract (`local`, `saved`, optional `incoming`, `phase`, `status`, `saveOutcome`, `delivery`, `incomingPending`, `shortcutEnabled`).
- `[model.ts:initialSettings]` — Frozen default `CreativeSettings` constant (`{ opacity: 64, format: 'png', layout: 'portrait', background: true }`).
- `[model.ts:copySettings]` — `(settings: CreativeSettings) => CreativeSettings` shallow copy helper.
- `[model.ts:copySnapshot]` — `(snapshot: SettingsSnapshot) => SettingsSnapshot` snapshot cloning helper.
- `[model.ts:sameSettings]` — `(left: CreativeSettings, right: CreativeSettings) => boolean` strict field equality check.
- `[model.ts:createSettingsState]` — `() => SettingsState` initial idle state factory at revision `1`.
- `[model.ts:settingsSummary]` — `(settings: CreativeSettings) => string` human-readable summary formatter.
- `[scenarios.ts:SettingsScenarioId]` — Scenario identifier union (`'explore' | 'commands' | 'validation' | 'save-retry' | 'pending-save' | 'incoming-update'`).
- `[scenarios.ts:SettingsScenarioControl]` — Scenario control visibility union (`'shortcut' | 'save-result' | 'delivery' | 'queue-incoming' | 'deliver-held'`).
- `[scenarios.ts:SettingsScenario]` — Readonly scenario definition contract (metadata, steps, expected outcomes, visible controls, initial preset).
- `[scenarios.ts:settingsScenarios]` — Readonly array of 6 scenario definitions for explore and guided review pages.
- `[scenarios.ts:getSettingsScenario]` — `(id: SettingsScenarioId) => SettingsScenario` lookup with fallback to `settingsScenarios[0]`.
- `[service.ts:SaveProblem]` — Discriminated union for simulated save failures (`{ kind: 'unavailable' } | { kind: 'conflict'; incoming: SettingsSnapshot }`).
- `[service.ts:createSettingsService]` — `() => { readonly pending; release(id?); save(settings, baseRevision, options); incoming(signal, delivery); reset(); dispose() }` local persistence/collaboration fixture service.
- `[styles.ts:settingsStyles]` — Lit `CSSResult` stylesheet scoped to `.settings-workflow`.
- `[template.ts:ValueField]` — `HTMLElement` contract exposing `value`, `checked`, and `reportValidity(): boolean`.
- `[template.ts:CommandSurface]` — `HTMLElement` contract exposing `open: boolean` and `updateComplete: Promise<unknown>`.
- `[template.ts:SettingsRefs]` — Template element ref bag (`root`, `menu`, `palette`, `commandTrigger`, `commandStatus`, `form`, `save`, `heading`, `incomingHeading`, `opacity`, `format`, `layout`, `background`).
- `[template.ts:SettingsActions]` — Action and command callback contract consumed by `settingsTemplate`.
- `[template.ts:settingsTemplate]` — `(state, refs, actions, pending, scenario?) => TemplateResult` Lit view renderer.

## Invariants
- `[commands.ts:settingsCommands]` — Disables `'settings.save'` whenever `state.phase === 'saving'` or `state.incoming` is defined (switching label to `'Retry save'` when `state.phase === 'failed'`); disables `'settings.cancel-save'` unless `state.phase === 'saving'`; disables `'settings.review-incoming'` unless `state.incoming` is defined; never disables `'settings.restore-opacity'`.
- `[model.ts:initialSettings]` `[model.ts:createSettingsState]` — `initialSettings` is frozen via `Object.freeze`; `createSettingsState()` starts at revision `1` with copied `local` and `saved` snapshots.
- `[scenarios.ts:getSettingsScenario]` — Always returns a valid `SettingsScenario`, falling back to `settingsScenarios[0]` (`'explore'`) on unknown IDs.
- `[service.ts:createSettingsService]` — Generation counter guards `save()` and `incoming()` callbacks against `reset()`/`dispose()`; `save()` fails with `'unavailable'` when `options.fail` is true and `'conflict'` when `current.revision !== baseRevision`; successful saves and incoming updates increment `revision` by `1` and return cloned snapshots.
- `[index.ts:createSettingsWorkflow]` — All state transitions, async completions, and feedback syncs no-op once `disposed` is true; `saveLane` and `incomingLane` serialize requests and require `request.isCurrent()` before applying results.
- `[index.ts:save]` `[index.ts:queueIncoming]` — `save` refuses to start when `saveLane.pending` or `state.incoming` is set, requires both `refs.opacity.value?.reportValidity()` and `refs.form.value?.reportValidity()`, resets `saveOutcome` to `'success'`, and ignores responses if `state.saved.revision !== baseRevision`; `queueIncoming` refuses while `incomingLane.pending` or `state.incoming` is set and cancels `saveLane` on arrival without overwriting local inputs or moving focus.
- `[index.ts:executeCommand]` `[index.ts:clickCommand]` `[index.ts:surfaceCommand]` — `executeCommand` recomputes `settingsCommands(state)` at execution time so stale UI cannot invoke disabled commands; `clickCommand` defers via `queueMicrotask` guarded by `!event.defaultPrevented`, `origin.isConnected`, and `commandGeneration`; `surfaceCommand` accepts `en-action` only from direct `en-menu-item` children of `refs.menu` or `refs.palette` itself when cancelable and not default-prevented, awaiting `surface.updateComplete` before executing only while closed, connected, and current.
- `[index.ts:preloadCommands]` `[index.ts:openPalette]` `[index.ts:enableShortcut]` — `preloadCommands` runs at most once and skips on `'touch'` pointers or already-upgraded palettes; `openPalette` prevents concurrent loads via `commandLoading`, cancels on `Escape`, and aborts opening if active focus moved during loading; `enableShortcut` triggers only for non-repeated, non-composing, non-prevented `Ctrl+K` or `Meta+K` (without Alt/Shift) inside `refs.root` while the palette is closed.
- `[template.ts:projectOutline]` — Handles `en-tree` `en-change` only when `event.composedPath()[0] === tree`, `event.cancelable`, and `detail.reason === 'selection'`, updating details in a microtask only if `!event.defaultPrevented`, `tree.isConnected`, and `tree.value === detail.proposed.value`.

## Side Effects
- `[index.ts:createSettingsWorkflow]` `[index.ts:reset]` `[index.ts:dispose]` — Mutates closure-local workflow state, calls `requestUpdate()`, manages `saveLane`/`incomingLane` and `createSettingsService()`, aborts `AbortController` listeners, closes `refs.menu`/`refs.palette`, and removes `[data-settings-notifications] > en-toast` nodes on reset.
- `[index.ts:syncCommandFeedback]` `[index.ts:reconcileAll]` `[index.ts:save]` `[index.ts:resolveIncoming]` `[index.ts:executeCommand]` — Directly mutates `aria-busy` on `refs.commandTrigger`, `textContent` on `refs.commandStatus`, `.value`/`.checked` on form controls, calls `reportValidity()`, invokes `notify()` on `[data-settings-notifications]`, and moves focus to `refs.incomingHeading`, `refs.heading`, or `refs.save`.
- `[index.ts:openPalette]` `[index.ts:enableShortcut]` — Attaches/aborts `document` `keydown` listeners via `AbortController`, invokes async `preparePalette()`, and sets `palette.open = true`.
- `[service.ts:createSettingsService]` — Mutates closure-local snapshot/generation state and schedules delayed or held async tasks via `createFixtureScheduler()`.
- `[template.ts:projectOutline]` — Mutates `textContent` of `[data-outline-details]` inside `.settings-project-outline` in a microtask after accepted selection.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
