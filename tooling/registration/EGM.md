# tooling/registration

## Overview
Playwright verification script that packs local `@en-reve/*` workspaces, serves them via a native browser import map, and validates selective custom-element registration and interaction across Chromium, Firefox, and WebKit.

## Interface
- `[verify-packed.mjs:EN_REVE_REGISTRATION_EVIDENCE_DIR]` — Environment variable overriding evidence output directory (defaults to `./results/`).
- `[verify-packed.mjs:filesBelow]` — Recursively lists relative file paths below a directory.
- `[verify-packed.mjs:browserTarget]` — Resolves `browser`/`import`/`default` export conditions from `package.json`.
- `[verify-packed.mjs:addPackage]` — Registers package exports into the import map and records package metadata.
- `[verify-packed.mjs:packageWorkspace]` — Packs a workspace package with `npm pack --offline`, extracts it with `tar`, and calls `addPackage`.
- `[verify-packed.mjs:openPage]` — Opens a Playwright page with `customElements.define` instrumentation and request/`pageerror` listeners.
- `[verify-packed.mjs:registered]` — Evaluates `window.registeredTags` in the page.
- `[verify-packed.mjs:exerciseSplit]` — Exercises `en-split-view`/`en-splitter` keyboard and pointer resizing in horizontal or vertical orientation.

## Invariants
- `[verify-packed.mjs:addPackage]` — Throws if a declared non-wildcard published export is missing from the unpacked archive.
- `[verify-packed.mjs:addInstalledDependencies]` — Throws on missing non-optional browser dependencies and asserts no conflicting installations of the same dependency in the import map.
- `[verify-packed.mjs:server]` — Asserts resolved request path stays within `publicRoot + sep` (returns 404 otherwise).
- `[verify-packed.mjs:results]` — Requires `@en-reve/tokens/default.css` in the import map; across 3 engines x 7 scenarios (`selective`, `related-pair`, `unrelated-pair`, `compatible`, `conflicting-child`, `conflicting-parent`, `catalog-subset`) asserts zero registration on class/catalog imports, exact dependency closure (`en-splitter`, `en-button`, `en-split-view`), no catalog/barrel requests on selective or pair imports, unique JS module requests, idempotent compatible registration, atomic collision preflight preserving foreign elements, split-view/checkbox interactions, and zero `pageerror`s; sets `process.exitCode = 1` unless `results.length === 21` and all pass.

## Side Effects
- `[verify-packed.mjs:packageWorkspace]` — Spawns `npm pack` and `tar -xzf` subprocesses writing into a temp directory under `os.tmpdir()`.
- `[verify-packed.mjs:addInstalledDependencies]` — Copies installed `node_modules` packages into `publicRoot/vendor/`.
- `[verify-packed.mjs:server]` — Writes `publicRoot/index.html` and starts a loopback HTTP server on `127.0.0.1:0`.
- `[verify-packed.mjs:results]` — Launches Chromium, Firefox, and WebKit via Playwright, logs per-scenario JSON records to stdout, writes `<output>/packed.json`, removes the temp directory in `finally`, and may set `process.exitCode = 1`.

## Verification
- Run: `npm run test:tooling`
