# Opt-in registry and activation diagnostics (Task #9)

Status: fixture, observer, tree-shake proof, and adapter unit tests implemented and verified; multi-browser Playwright qualification pending browser/esbuild installation on the target runner.

## Exact boundary

- Base commit: `f6f7586f9407be986b7b9350babc12d44683b999` (`Prep for easier consumption in external pojects`).
- Owned probe directory: [`probes/registry-diagnostics/`](../probes/registry-diagnostics/EGM.md).
- Zero production runtime imports modified: `createRegistryDiagnostic` lives strictly in the opt-in diagnostic surface (`probes/registry-diagnostics/diagnostics.ts` / `api.ts`), never in `@en-reve/elements` production entry points.

## Implemented API and lifetime/privacy contract

- **Entry point**: `createRegistryDiagnostic(input: DiagnosticInput)` in `probes/registry-diagnostics/diagnostics.ts` (re-exported via `api.ts`) returns `{ snapshot, observe, observeSync, dispose }`.
- **Bounded inputs**: Enforces at most 16 roots, 64 instances, 128 tags, tag length `<= 96`, and valid hyphenated custom-element tag names. No page-wide DOM scanning and no global `customElements` patching.
- **Weak retention**: Stores scope, controller, roots, and element instances via `WeakRef` so disposed roots/instances are not retained in memory.
- **Milestone separation**: Tracks `load`, `define`, `activate`, `ready`, `fail`, and `cancel` as distinct milestones, ignores stale sequence completions, and redacts arbitrary error details (mapping only `AbortError` to `canceled`).
- **Disabled-path proof**: `probes/registry-diagnostics/disabled.ts` imports `createElementScope` and `createElementActivation` without `diagnostics.ts`; `build.mjs` verifies via esbuild metafile (`build-proof.json`) that `/diagnostics.ts` is absent from the disabled bundle graph.

## Clean-checkout fix applied

- Fixed `claimOutput()` in `probes/registry-diagnostics/config.mjs` to resolve the reserved immutable boundary (`artifacts/scoped-followup-registry-diagnostics`) by walking up to the nearest existing ancestor instead of calling `realpath(dirname(frozenPath))` directly, which threw `ENOENT` on clean checkouts where `artifacts/` does not yet exist.

## Verification

- `tooling/test-pipeline/with-toolchain.sh node --test probes/registry-diagnostics/adapter.test.mjs`: **11/11 passed** (configuration validation, collision/symlink preservation, immutable boundary rejection, atomic ownership, lock safety, preflight/build/browser failure receipts, port isolation, clean-checkout reservation).
- **Remaining qualification**: Run `EN_DIAGNOSTICS_OUT=/absolute/new-dir tooling/test-pipeline/with-toolchain.sh node probes/registry-diagnostics/qualify.mjs` on a clean git worktree with Playwright browsers (`chromium`, `firefox`, `webkit`) and `esbuild` (`showcases/performance/node_modules/esbuild` or `EN_DIAGNOSTICS_ESBUILD`) installed to capture multi-browser `conformance.json`, `review-check.json`, and `build-proof.json` receipts. Automated DOM checks remain distinct from manual assistive-technology or physical-device acceptance.
