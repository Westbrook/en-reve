# En Reve Showcase (`showcases/en-reve`)

## Overview
Isolated Vite comparison showcase application for `@en-reve/elements`, configured with dependency isolation and sourcemap generation.

## Interface
- `[vite.config.js:default]` — Default-exported Vite config via `defineConfig` with `isolation(...)` plugin and `build.sourcemap: true`.
- [./src/EGM.md](./src/EGM.md) — Lit `ShowcaseApp`, explicit element registration, transactional change helpers, model, templates, and token copy handler.

## Invariants
- `[vite.config.js:isolation]` Enforces showcase dependency isolation via `isolation(fileURLToPath(new URL('.', import.meta.url)))`.

## Side Effects
- None

## Verification
- Run: `npm run build` (from `showcases/en-reve`)
