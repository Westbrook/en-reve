# Test Runner Planning and Troubleshooting

Use `plan-validation.mjs` and the root `test:plan` / `test:union` runners to select minimal pathways during edits and one complete union before handoff.

- Pipeline & runtime setup: `tooling/test-pipeline/README.md`
- Docs production tests: `apps/docs/tests/README.md` ([Docs guides](https://westbrook.github.io/en-reve/guides.html))

## Planning Validation

Run from `skills/en-reve-test` (use `--json` for structured output):

```sh
node ./scripts/plan-validation.mjs --files packages/elements/src/button-group/element.ts
node ./scripts/plan-validation.mjs --files packages/elements/src/button-group/element.ts --json
```

Expected human-readable output:

```text
Changed files: packages/elements/src/button-group/element.ts
Recommended edit-loop command:
  EN_EXECUTION_OUTPUT=/tmp/en-fast-<id> tooling/test-pipeline/with-toolchain.sh npm run test:fast
Recommended pathway plan:
  tooling/test-pipeline/with-toolchain.sh npm run test:plan -- --pathways=api,theme
Targeted browser config:
  packages/elements/src/patterns/tests/playwright.config.ts
```

Expected `--json` output:

```json
{
  "files": ["packages/elements/src/button-group/element.ts"],
  "pathways": ["fast", "api", "theme"],
  "browserConfigs": ["packages/elements/src/patterns/tests/playwright.config.ts"],
  "planCommand": "tooling/test-pipeline/with-toolchain.sh npm run test:plan -- --pathways=api,theme",
  "runCommand": "EN_EXECUTION_OUTPUT=/tmp/en-run-<id> tooling/test-pipeline/with-toolchain.sh npm run test:union -- --pathways=api,theme"
}
```

## Known Pathways Reference

| Pathway / Gate | Root command or `--pathways=` | Coverage scope |
| --- | --- | --- |
| `fast` | `npm run test:fast` | Package compilers/consumers, `semantic-test-types`, tooling/testing & performance Node checks; skips docs and browsers. |
| `tokens` | `npm run test:tokens` | `packages/tokens/test/*.test.mjs` token graph, pins, and DTCG snapshots. |
| `tooling` | `npm run test:tooling` | Tooling Node unit tests (metadata, visual review, releases, offline review, evidence). |
| `api` | `npm run test:api` | `check-api`, tooling Node checks, `probes/api-{contracts,events,transactions}` browser suites. |
| `theme` | `npm run test:theme` | Token/CSS-authoring/candidate tests, property & scope probes, cascade/state-paint/element theme suites. |
| `probes` | `npm run test:probes` | `probes/reference-target` vendor & browser probes plus `probes/playwright.config.ts`. |
| `release` | `npm run test:release` | `build`, `api`, primitives/forms tests, `customization`, internal/commands browsers, `attestation:release`. |
| `docs` | `--pathways=docs-workflows,docs-workflows-core` | `apps/docs/tests/workflow-core.test.ts` and built-docs `apps/docs/tests/playwright.config.ts`. |
| `union` | `npm run test:union` | Complete `correctness` graph (preview first with `npm run test:plan`; never repeat unchanged passes). |

## Troubleshooting Non-Zero Exits

- **Checkout or machine lease contention (`Another execution owns ...` / `Execution owner PID ... is gone`)**: Runners serialize via `node_modules/.cache/test-execution-owner.json` and `/tmp/en-reve-integration-machine.lock`. Never steal a live PID lease (set `EN_TEST_MACHINE_WAIT_MS=0` to fail immediately instead of waiting 60s). If the owning PID is confirmed dead, run `node tooling/testing/invoke.mjs recover-owner` to archive the dead owner cleanly.
- **Stale `EN_EXECUTION_OUTPUT` (`EEXIST` on run directory)**: Runners require a fresh, non-existing directory per outer run. Always allocate a new absolute path (for example `EN_EXECUTION_OUTPUT=/tmp/en-run-$(date +%s)`).
- **Cold Vite dev-server timeouts (`Owned development server did not announce readiness`)**: `tooling/testing/owned-vite.mjs` enforces a 60s startup deadline and `apps/docs/tests/playwright.config.ts` bounds production docs runs to `--workers=1`. Avoid concurrent package builds during browser suites, keep the shared 3-worker global budget, and pass `--workers=1` when diagnosing cold server contention.
- **Subset vs. union reporting**: Record the exact command, source commit/identity, `EN_EXECUTION_OUTPUT` receipt path, passed/failed/skipped/not-run counts, and browser matrix. Always label `--pathways=...` or `--project=...` runs as **subset evidence**; a passing subset or automated suite never certifies full `test:union`, retail browsers, or manual AT acceptance.
