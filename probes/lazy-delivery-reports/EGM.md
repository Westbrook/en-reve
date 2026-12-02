# probes/lazy-delivery-reports

## Overview
Python report and descriptive scenario-index utilities for lazy-delivery rollout evidence: computes hash-bound sample-mean editor readiness-cost indices without adding gates or uncertainty, and renders output-only static HTML presentations for editor, color, and census waves using existing packed `en-table` report assets.

## Interface
- CLI entrypoint accepting required `--analysis` and `--out` flags to compute a descriptive editor scenario index `[editor-scenario.py:main]`
- Core scenario index functions `digest(value)`, `calculate(analysis, events)`, and `load_bound(analysis_path)` plus constants `USAGE`, `ARMS`, `CONFIGS`, and `COMPARISONS` `[editor-scenario.py:calculate]`
- CLI entrypoint accepting required `--kind` (`editor`|`color`|`census`), `--packed`, `--out`, and repeatable `--input name=/path` and `--raw label=/path` flags `[report-wave.py:main]`
- Wave presentation helpers `editor(data)`, `color(data)`, `color_full(analysis)`, `census(data)`, `table(...)`, `details(...)`, `display(value)`, `assignments(values)`, `inside(root, name)`, and client-side `SORTER` script `[report-wave.py:editor]`

- Top-level helper functions in `report-wave.py`: `bound_fields`, `get`, `unpack` `[report-wave.py:bound_fields]`

## Invariants
- Scenario calculation requires `schemaVersion == 1`, `subject == 'editor-contextual-toolbar'`, `validation.valid is True`, non-qualification complete manifest/summary, exact 7 browser/profile cells in `CONFIGS`, unique complete `started`/`ok` raw events with `requestedRegistry == 'production-global'`, `actualRegistry == 'global'`, empty errors/failures, finite non-negative `startupMs` and `firstSelectionMs`, and `>= 100` unique `matchedSuccessfulBlocks` per cell across all 3 `ARMS` `[editor-scenario.py:calculate]`
- Raw timing inputs (`manifest.json`, `samples.jsonl`, `summary.json`) must match `analysis.inputSha256` and embedded manifest/summary identities, and both raw inputs and analysis file hashes are re-verified after calculation to detect concurrent changes `[editor-scenario.py:load_bound]`
- Scenario output path `--out` must be a fresh non-existing file outside protected analysis, raw input, `preparation.path`, and `preparation.sources` snapshot/origin directories, and JSON is serialized with `allow_nan=False` `[editor-scenario.py:main]`
- Report assignments require unique lowercase `[a-z][a-z0-9-]*` names resolving to existing paths, and `inside(root, name)` rejects paths escaping or equaling their declared root `[report-wave.py:assignments]`
- Report inputs must match the allowed keys and exact schemas/kinds for `editor`, `color`, and `census` waves `[report-wave.py:main]`
- Packed report assets require `manifest.status == 'complete'`, either a single Stage B report variant (entry `boot.js`) or `reportAssets.specifier == '@en-reve/elements/define/table.js'`, exact `receiptSha256`, and exact asset file-set and per-file SHA-256 verification before and after copying `[report-wave.py:main]`
- Editor timing and retention `preparation.sha256` must match when both are present; `--out` must not exist and must lie outside all protected packed/input/raw/source/preparation/distribution roots; all copied inputs and attested raw files are hash-verified before and after copy/generation `[report-wave.py:main]`
- HTML presentation escapes values with `html.escape(..., quote=True)`, serializes JSON with `allow_nan=False`, and renders `None` as `'—'` rather than zero `[report-wave.py:display]`

## Side Effects
- Reads analysis JSON, raw `manifest.json`/`samples.jsonl`/`summary.json` from `analysis.inputDirectory`, and hashes `editor-scenario.py` itself for `methodSourceSha256` `[editor-scenario.py:load_bound]`
- Creates parent directories, exclusively creates and writes the JSON scenario index at `--out`, and prints the output path to stdout `[editor-scenario.py:main]`
- Reads JSON inputs, declared raw files, sibling raw files (`events.jsonl`, `started.json`, `identity-before.json`, `attempts.jsonl`, `acquisition.json`, `producer.sha256.json`, `optional-assets.json`), and packed report assets `[report-wave.py:main]`
- Creates `--out` and `--out/evidence`, copies packed report assets to `--out/report-assets` via `shutil.copytree`, copies all input/raw/manifest/receipt files into `--out/evidence` via `shutil.copyfile`, writes `--out/index.html` and `--out/report-receipt.json`, and prints the `index.html` path to stdout `[report-wave.py:main]`

## Verification
- Run: `npm run test:probes`
