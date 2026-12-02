# Performance CI Lanes (`showcases/performance/ci`)

## Overview
CI lane planning and sequential execution helpers driving qualification, sentinel, and full performance lanes via `src/cli.mjs`.

## Interface
- `[execute.mjs:execute]` — Exported helper `execute(root, script, args, launch = spawn)` running a Node script under `root`.
- `[lane-plan.mjs:laneCommands]` — Exported function `laneCommands(lane)` returning the ordered CLI command list for a lane.
- `[run-lane.mjs:lane]`, `[run-lane.mjs:PERF_BASELINE]`, `[run-lane.mjs:PERF_INTERACTION_BASELINE]` — CLI entrypoint accepting `process.argv[2]` (`lane`, default `'qualification'`) and baseline env vars.

## Invariants
- `[execute.mjs:execute]` Rejects/throws if the child process exits with `code !== 0`.
- `[lane-plan.mjs:laneCommands]` Accepts only `'qualification'`, `'sentinel'`, or `'full'`.
- `[run-lane.mjs:PERF_BASELINE]`, `[run-lane.mjs:PERF_INTERACTION_BASELINE]` Non-qualification lanes require both baseline environment variables to be set.

## Side Effects
- `[execute.mjs:execute]` Spawns `process.execPath` on `resolve(root, script)` with `stdio: 'inherit'`.
- `[run-lane.mjs:execute]` Sequentially executes `src/cli.mjs` commands for the selected lane and, for non-qualification lanes, runs `experiments/build-current.mjs`, `src/cli.mjs functional --variant current-en-reve`, and load/interactions baseline checks.

## Verification
- Run: `npm test` (from `showcases/performance`)
