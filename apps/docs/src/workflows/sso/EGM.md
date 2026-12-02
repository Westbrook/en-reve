# SSO Workflow (`apps/docs/src/workflows/sso`)

## Overview
Simulated multi-step SSO sign-in reference workflow for `@en-reve/docs`, separating Signal-backed domain state (`model.ts`), local fixture service (`service.ts`), pure Lit markup (`template.ts`), scoped CSS (`styles.ts`), and DOM/focus/form event wiring (`index.ts`).

## Interface
- `[index.ts:ssoStyles]` — Re-exported Lit `CSSResult` stylesheet from `[styles.ts:ssoStyles]`.
- `[index.ts:createSSOWorkflow]` — `(options: WorkflowOptions) => { styles, render(), reset(), dispose() }` workflow controller factory.
- `[model.ts:AccountField]` — Union type `'workspace' | 'email'`.
- `[model.ts:FieldProblem]` — Validation problem record `{ field: AccountField | 'provider'; label: string; message: string }`.
- `[model.ts:SSOState]` — Workflow state contract (`step`, `workspace`, `email`, `provider`, `status`, `submitted`, `problem`, `receipt`, `errors`, `announcement`, `scenario`, `timing`, `run`).
- `[model.ts:createSSOModel]` — `(changed, focusStep) => SSOModel` Signal-backed domain model factory.
- `[model.ts:SSOModel]` — Type alias `ReturnType<typeof createSSOModel>`.
- `[service.ts:providers]` — Readonly tuple of fictional providers (`'studio'` and `'partner'`).
- `[service.ts:Provider]` — Provider union type `'studio' | 'partner'`.
- `[service.ts:SignInInput]` — Sign-in input record `{ workspace: string; email: string; provider: Provider }`.
- `[service.ts:SignInReceipt]` — Sign-in receipt extending `SignInInput` with `attempt: number`.
- `[service.ts:SignInProblem]` — Failure descriptor `{ kind: 'denied' | 'expired' | 'unexpected'; message: string }`.
- `[service.ts:Scenario]` — Fixture scenario union `'success' | 'reject-once' | 'denied' | 'expired'`.
- `[service.ts:Timing]` — Fixture delivery timing union `'immediate' | 'delayed' | 'held'`.
- `[service.ts:SignInFixture]` — Fixture configuration `{ scenario: Scenario; timing: Timing }`.
- `[service.ts:createSSOService]` — Local fixture SSO service factory (`pending`, `attempts`, `continue`, `release`, `resetSequence`, `dispose`).
- `[styles.ts:ssoStyles]` — Lit `CSSResult` stylesheet defining scoped `.sso-*` rules using `--en-*` tokens.
- `[template.ts:SSOActions]` — Action callback contract (17 handlers) consumed by `ssoTemplate`.
- `[template.ts:SSOView]` — View model extending `SSOState` with `fixtures` and `attempts`.
- `[template.ts:ssoTemplate]` — `(view: SSOView, actions: SSOActions) => TemplateResult` pure Lit view renderer.

## Invariants
- `[index.ts:createSSOWorkflow]` — `requestForm()` returns early if `!form || disposed || submitting || model.read().status === 'pending'`, awaits `updateComplete` on `en-text-field` and `en-radio-group` children, and rechecks `disposed || !form.isConnected` before `form.requestSubmit()`; `attach()` guards focus transfer with a monotonic `focusRevision` and `mounted.isConnected`.
- `[index.ts:createSSOWorkflow]` — `invalid()` ignores events outside `form[data-sso-form]`, calls `event.preventDefault()`, and deduplicates problems by field name; `fieldKeydown()` bridges only unmodified, non-repeating, non-composing, non-prevented `Enter` keypresses; `accountChange()`, `providerChange()`, `setScenario()`, and `setTiming()` use `afterAcceptedChange` with explicit allowlists; `cancel()` requires `status === 'pending'`; `focusField()` only queries `#sso-${name}` for `'workspace' | 'email' | 'provider'`.
- `[model.ts:createSSOModel]` — `update()` and `reset()` no-op once `disposed` is true; `reset()` increments `run` to force step remounting via `keyed(view.run, ...)`; `editAccount()`/`advanceAccount()` require `step === 'account'`; `chooseProvider()` ignores changes while `status === 'pending'`; `cancel()` requires `lane.pending`; `continue()` requires `!disposed && step === 'provider'` and a `lane.begin()` token, checks `request.isCurrent()` on both resolve and catch, and always calls `request.finish()` in `finally`.
- `[service.ts:createSSOService]` — Captures fixture outcome eagerly at `continue()` call time (`'reject-once'` yields `'denied'` on `attempt === 1` and `'success'` thereafter); substitutes a disconnected `AbortController().signal` for `timing === 'held'` so held responses ignore cancellation; `resetSequence()` resets `attempts = 0` while preserving held responses.
- `[template.ts:ssoTemplate]` — Wraps active step content in `keyed(view.run, ...)`, disables `en-radio-group` while `view.status === 'pending'`, and hides the Cancel button when not pending.

## Side Effects
- `[index.ts:createSSOWorkflow]` — Mutates closure state (`root`, `disposed`, `focusIntent`, `focusRevision`, `submitting`, `problems`, `composing` `WeakSet`), schedules `queueMicrotask` callbacks, queries DOM, reads `FormData`, calls `form.requestSubmit()`, `element.focus()`, and `event.preventDefault()`.
- `[model.ts:createSSOModel]` — Mutates instance-local `Signal.State<SSOState>` via `state.set(...)` and `disposed`, invokes host `changed()`/`focusStep()` callbacks, and drives `RequestLane` and `SSOService` lifecycles.
- `[service.ts:createSSOService]` — Mutates closure-scoped `attempts` counter, allocates an `AbortController` for held timing, and schedules microtasks/700ms `setTimeout` timers via `createFixtureScheduler()`.
- `[template.ts:ssoTemplate]` — Attaches declarative Lit event listeners and a `ref` directive calling `actions.attach(element)`.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
