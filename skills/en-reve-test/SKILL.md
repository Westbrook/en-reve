---
name: en-reve-test
description: Plan and run reproducible functional tests for En Reve components, reusable layers and application consumers. Use for behavior regressions and integration qualification; performance acquisition and manual accessibility acceptance have separate protocols.
---

# Test En Reve functionality

## Responsibility

Own: Functional test authoring, execution and scoped results.

Accessibility semantics, WCAG and AT review belong to `en-reve-accessibility`; performance campaigns retain their own protocol. Report product defects; use `en-reve-component` when implementing an authorized fix.

Load another skill only when that separate responsibility is needed for the user's request. References provide contracts; they are not an instruction to execute another entire workflow.

Read `AGENTS.md`, the owning component's guide/tests and `tooling/test-pipeline/README.md`. Locate the actual checkout and source revision before selecting tests; never treat another checkout's build or an unowned server as the current fixture.

## Plan and run with owned resources

Use the validation planner to map changed files or pathways to the cheapest affected gate and generate a guaranteed-fresh, non-existing `EN_EXECUTION_OUTPUT` directory:

```sh
node ./scripts/plan-validation.mjs [--pathways <csv>] [--files <csv>] [--root <path>] [--json]
```

Start with the cheapest semantic/type and pure-model checks (`test:fast` checks compiler, consumer, test, and tooling boundaries before docs or browsers; `check:types` is snapshot freshness, not consumer compilation). Use focused package gates during edits (`test:tokens`, `test:tooling`, `test:api`, `test:theme`, `test:probes`, `test:release`) and one required union once the candidate settles. Use packed-consumer pathways when changing exports, metadata discovery, or framework delivery.

Always invoke through `tooling/test-pipeline/with-toolchain.sh` with a fresh `EN_EXECUTION_OUTPUT`. Respect checkout/machine leases; never bypass a lease, kill unrelated servers, or edit sources while an owned run is acquiring evidence. Keep timed performance campaigns isolated (`showcases/performance/CAMPAIGNS.md`).

For pathway mappings, lease/timeout troubleshooting, and reporting templates, see [runner and troubleshooting](./references/runner-and-troubleshooting.md).

## Exercise observable state transitions

Select cases matching the changed contract rather than mechanically applying every case to presentation-only elements:

- Accepted interaction, cancelable rejection, equal/external author write, nested proposal, and silent programmatic update.
- Native editing draft, composition guard, selection/caret, reset, disabled omission, and `FormData` at the documented transaction phase.
- Async pending, failed/retried/canceled, and stale completion (distinguish proposal acceptance from transport success).
- Connection, disconnect/reconnect, changed slotted content, and dynamic trigger binding with cleanup and restored focus.
- Stable keys, reordering, virtualized focus retention, `scrollToKey`, and sequential Tab navigation from an offscreen retained item.
- Initial SSR, delayed/failed hydration, and pre-upgrade native editing where supported.

Use Playwright roles/names and real keyboard/pointer input for public behavior; never couple consumer tests to private shadow classes or arbitrary sleeps. After relevant checks pass, stop repeating broad gates without changed inputs. Report exact command, source/build identity, passed/failed/skipped/not-run scope, and evidence location; a filtered run is subset evidence and a skipped capability is not a pass.
