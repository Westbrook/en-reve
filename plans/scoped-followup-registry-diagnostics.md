# Opt-in registry and activation diagnostics (Task #9)

Status: **completed and qualified** across Node adapter unit tests, esbuild disabled-import exclusion proof, and all three Playwright browser engines (`Chromium 153.0.8010.12`, `Firefox 155.0`, `WebKit 26.6`).

## Exact boundary

- Base commit: `f6f7586f9407be986b7b9350babc12d44683b999` (`Prep for easier consumption in external pojects`).
- Qualified commit: `30c4f145440641c50bf70dc0a067ec2408267307` (clean git tree verified before and after qualification).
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

- `tooling/test-pipeline/with-toolchain.sh node --test probes/registry-diagnostics/adapter.test.mjs`: **11/11 passed**.
- `EN_DIAGNOSTICS_OUT=/tmp/en-registry-diagnostics-qualify-20261202 tooling/test-pipeline/with-toolchain.sh node probes/registry-diagnostics/qualify.mjs`: **passed** (`exitCode: 0`, `node v26.13.1`, `esbuild 0.28.2`, `playwright 1.63.0`, `typescript 7.0.2`):
  - `build-proof.json`: `disabledImportExclusion: true` (`/diagnostics.ts` absent from disabled bundle graph).
  - `conformance.json` & `review-check.json`: **passed** across `Chromium 153.0.8010.12`, `Firefox 155.0`, and `WebKit 26.6` on Ubuntu 24.04 Linux.
- Automated DOM/Playwright checks remain distinct from manual assistive-technology or physical-device acceptance.
