# Shared Workflow Infrastructure (`apps/docs/src/workflows/shared`)

## Overview
Framework-agnostic infrastructure shared across `@en-reve/docs` reference workflows, providing a `Result` union, a single-flight `RequestLane` with abort and staleness tracking, a deterministic `FixtureScheduler`, and workflow/service contracts.

## Interface
- `[fixture-scheduler.ts:FixtureDelivery]` — Union type for deterministic fixture timing (`{ kind: 'immediate' } | { kind: 'delayed'; milliseconds: number } | { kind: 'held' }`).
- `[fixture-scheduler.ts:FixtureRequestOptions]` — Request options interface (`action`, `signal: AbortSignal`, optional `delivery: FixtureDelivery`).
- `[fixture-scheduler.ts:PendingFixtureRequest]` — Queued fixture request descriptor (`id`, `action`, `delivery` kind).
- `[fixture-scheduler.ts:FixtureScheduler]` — Scheduler interface exposing `pending`, `respond<Value>(produce, options)`, `release(id?)`, `reset()`, and `dispose()`.
- `[fixture-scheduler.ts:createFixtureScheduler]` — Factory function creating an instance-local `FixtureScheduler`.
- `[request-lane.ts:WorkflowRequest]` — Active lane request token (`id`, `signal`, `isCurrent()`, `finish()`).
- `[request-lane.ts:RequestLane]` — Single-flight lane interface exposing `pending`, `begin()`, `cancel()`, and `dispose()`.
- `[request-lane.ts:createRequestLane]` — Factory function creating an instance-local single-flight `RequestLane`.
- `[result.ts:Result]` — Discriminated union `{ ok: true; value: Value } | { ok: false; problem: Problem }`.
- `[result.ts:success]` — `(value) => { ok: true; value }` constructor helper.
- `[result.ts:failure]` — `(problem) => { ok: false; problem }` constructor helper.
- `[workflow.ts:WorkflowOptions]` — Host update callback contract (`requestUpdate(): void`).
- `[workflow.ts:WorkflowController]` — Generic controller contract (`render(): Rendered`, `reset(): void`, `dispose(): void`).
- `[workflow.ts:WorkflowModel]` — Generic model contract (`read(): Readonly<Snapshot>`, `actions`, `reset(): void`, `dispose(): void`).
- `[workflow.ts:ServiceContext]` — Request context contract (`id`, `signal`) passed to service adapters.

## Invariants
- `[fixture-scheduler.ts:createFixtureScheduler]` — `respond()` rejects immediately with an `AbortError` if `disposed` or `options.signal.aborted` is true, defaults `delivery` to `{ kind: 'immediate' }`, and rejects with `RangeError` for non-finite or negative `delayed` milliseconds.
- `[fixture-scheduler.ts:createFixtureScheduler]` — Each request settles at most once (guarded by `settled` in `cleanup()`), `deliver()` rechecks `disposed || options.signal.aborted` before calling `produce()`, and `release(id?)` delivers only `'held'` requests (defaulting to the first held request in map order).
- `[fixture-scheduler.ts:createFixtureScheduler]` — `reset()` cancels all pending requests while keeping the scheduler usable; `dispose()` permanently sets `disposed = true` and calls `reset()`.
- `[request-lane.ts:createRequestLane]` — `begin()` enforces single-flight execution by returning `undefined` when `disposed` or an active request is already pending; `isCurrent()` holds only while `!disposed && active === current && !current.controller.signal.aborted`.
- `[request-lane.ts:createRequestLane]` — `finish()` clears `active` only when `active === current`; `cancel()` clears `active` before calling `previous?.controller.abort()`; `dispose()` permanently sets `disposed = true` and calls `cancel()`.

## Side Effects
- `[fixture-scheduler.ts:createFixtureScheduler]` — Mutates closure-scoped `requests` Map, sequence counter, and `disposed` flag; attaches/removes `'abort'` listeners on `options.signal`; schedules async delivery via `queueMicrotask` (`'immediate'`) or `setTimeout`/`clearTimeout` (`'delayed'`).
- `[request-lane.ts:createRequestLane]` — Mutates closure-scoped sequence, `disposed`, and `active` state; allocates `AbortController` instances and calls `controller.abort()` on `cancel()`/`dispose()`.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
