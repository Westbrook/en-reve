# Styles Scripts

## Overview
Build, export, and watch scripts for `@en-reve/styles`: compiling authored CSS definitions into Lit TypeScript modules (`author-css.mjs`), extracting portable `.css` files from compiled `dist` modules (`export-css.mjs`), and polling source trees to trigger rebuilds (`watch-css.mjs`).

## Interface
- `[author-css.mjs:authorCSS]` `export async function authorCSS(root?)`: compiles CSS entries from `css-authoring.json` and returns generated module names; direct CLI execution invokes `authorCSS()` when `process.argv[1]` matches (`[author-css.mjs:process.argv]`).
- `[export-css.mjs:families]` Top-level script iterating 31 style families (from `patterns` to `file-upload`) to emit `dist/<family>.css`.
- `[watch-css.mjs:watchStyles]` `export function watchStyles({ root, build, onResult, interval })`: starts a serialized polling watcher and returns an async stop function; direct CLI execution runs `npm run build` with `SIGINT`/`SIGTERM` handlers (`[watch-css.mjs:process.argv]`).

## Invariants
- `[author-css.mjs:inside]` All `manifest.definitions` and `entry.source` paths must remain inside the package root, otherwise throws `'CSS input outside package'`.
- `[author-css.mjs:generate]` Manifest entries must match `/^[a-z][a-z-]*$/` for `entry.module`, `/^\w+Styles$/` for `entry.export`, and have unique `module`, `source`, and `export` values, otherwise throws `'Invalid or duplicate CSS entry'`; all inputs are validated before writes, unchanged `.ts` files are skipped, changed files use `.tmp` + rename, and stale `.ts` files are removed.
- `[author-css.mjs:literal]` Compiled CSS literals escape `\\`, `` ` ``, and `${` and wrap output in `sizedStyles(css\`...\`)`.
- `[author-css.mjs:authorCSS]` On failure, deletes `src/generated/`, `dist/generated/`, `tsconfig.tsbuildinfo`, `dist/typography.css`, `dist/surfaces.css`, and `dist/foundations.css` before rethrowing.
- `[export-css.mjs:moduleName]` `color-plane` imports `../dist/color-picker.js` while all other families import `../dist/${family}.js`.
- `[watch-css.mjs:fingerprint]` / `[watch-css.mjs:watchStyles]` Hashes sorted `.css`/`.ts`/`.mjs`/`.json`/`.js` files under `src/`, `scripts/`, `../tokens/dist/`, `../../tooling/css-authoring/`, and `css-authoring.json` (skipping `generated` directories), serializing polls via `setTimeout` after each `poll()` completes.

## Side Effects
- `[author-css.mjs:generate]` / `[author-css.mjs:authorCSS]` / `[author-css.mjs:process.exitCode]` Reads `css-authoring.json` and CSS inputs, creates `src/generated/`, writes/renames/deletes `.ts` files, cleans generated artifacts on error, and sets `process.exitCode = 1` on CLI failure.
- `[export-css.mjs:writeFile]` Dynamically imports `../dist/<moduleName>.js` and writes `../dist/<family>.css` for every family.
- `[watch-css.mjs:fingerprint]` / `[watch-css.mjs:spawn]` Polls watched files on a timer, spawns `npm run build`, logs status, registers `SIGINT`/`SIGTERM` listeners, and calls `process.exit()` on signal.

## Verification
- Run: `npm run test:authoring -w @en-reve/styles`
