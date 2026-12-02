# Performance Lab (`showcases/performance`)

## Overview
Isolated performance measurement laboratory for the comparison showcases, providing the top-level campaign CLI (`campaign.mjs`), campaign orchestration, CI lanes, historical experiment scripts, Playwright benchmark scenarios, and core measurement/analysis harness.

## Interface
- `[campaign.mjs:allowed]` — Executable Node CLI supporting subcommands `plan` (`--config`, `--id`), `run` (`--config`, `--id`), `setup` (`--id`), `report` (`--id`), `export` (`--output`, `--campaign`, `--baseline`), `restore` (`--bundle`, `--output`), `verify` (`--bundle`), `doctor`, and `certificate`.
- [./campaigns/EGM.md](./campaigns/EGM.md) — Campaign lifecycle orchestration, doctor/certificate checks, reporting, and content-addressed bundle transfer.
- [./ci/EGM.md](./ci/EGM.md) — CI lane planning (`qualification`, `sentinel`, `full`) and sequential execution helpers.
- [./experiments/EGM.md](./experiments/EGM.md) — Historical and follow-up experiment runners, variant builders, calibrations, DOM diagnostics, archivers, and report integrators.
- [./scenarios/EGM.md](./scenarios/EGM.md) — Playwright calendar, showcase journey, registry workflow, and startup interaction scenarios.
- [./src/EGM.md](./src/EGM.md) — Core measurement CLI, collector, HTTP/2 server, statistical analysis, regression checker, and specialized benchmark runners.

## Invariants
- `[campaign.mjs:tokens]` Requires every `--option` to carry a non-flag value, rejects duplicate option keys, and throws on unknown options for valid subcommands.
- `[campaign.mjs:plan|run]` Requires both `--config` and `--id`; `[campaign.mjs:report]` requires `safeId(args.id)` to be truthy.
- `[campaign.mjs:owned]` Executes `run`, `setup`, and `certificate` inside `withMachineOwner(() => withExecutionOwner(repo, work))`.

## Side Effects
- `[campaign.mjs:run|setup|certificate]` Acquires machine and execution ownership locks and dynamically imports/executes `./campaigns/run.mjs`, `./campaigns/setup.mjs`, or `./campaigns/certificate.mjs`.
- `[campaign.mjs:plan|doctor|default]` Reads `--config` JSON files, prints JSON or usage text to stdout, and sets `process.exitCode = 1` when `doctor` is not ready or an unknown command is supplied.
- `[campaign.mjs:report|export|restore|verify]` Dynamically imports and executes `./campaigns/report.mjs` or `./campaigns/transfer.mjs`.

## Verification
- Run: `npm test` (from `showcases/performance`)
