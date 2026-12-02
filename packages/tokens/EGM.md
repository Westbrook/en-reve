# Tokens Package

## Overview
Root directory for `@en-reve/tokens`, grouping the static token/theme artifact generator scripts and the TypeScript token compilation, theme resolution, patching, and review library.

## Subdirectories & Boundaries
- `scripts`: [./scripts/EGM.md](./scripts/EGM.md) - Top-level ESM generator emitting static JS/DTS default maps, `@property` registrations, root/per-theme CSS, and DTCG/manifest JSON into `dist/`.
- `src`: [./src/EGM.md](./src/EGM.md) - Token schema, Oklab color/contrast engine, dependency graph resolver, customization contracts, theme/pair/patch/companion compilers, and review draft models.
