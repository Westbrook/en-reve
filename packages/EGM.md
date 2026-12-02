# Packages

## Overview
Workspace packages directory for En Reve (`@en-reve/*`), layering design tokens, token-driven stylesheets, renderer-independent primitives, Lit custom elements, and server-side rendering / client hydration support.

## Subdirectories & Boundaries
- `elements`: [./elements/EGM.md](./elements/EGM.md) - `@en-reve/elements`: `en-*` Lit custom elements, explicit registration definitions/entrypoints, scoped registries, and delivery profiles.
- `primitives`: [./primitives/EGM.md](./primitives/EGM.md) - `@en-reve/primitives`: Signal-backed state models, browser/SSR interaction controllers, transactional events, and pure Lit templates.
- `ssr`: [./ssr/EGM.md](./ssr/EGM.md) - `@en-reve/ssr`: Per-request Lit Declarative Shadow DOM rendering, buffered projection adapters, worker-isolated scoped SSR, and client hydration islands.
- `styles`: [./styles/EGM.md](./styles/EGM.md) - `@en-reve/styles`: Token-driven Lit `CSSResult` stylesheets, native CSS helper recipes, and CSS authoring/export/watch scripts.
- `tokens`: [./tokens/EGM.md](./tokens/EGM.md) - `@en-reve/tokens`: Design-token schema, Oklab color/contrast engine, dependency graph resolution, theme/pair/patch/companion compilers, and static artifact generation scripts.
