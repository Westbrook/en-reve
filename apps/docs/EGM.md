# En Reve Docs Package (`apps/docs`)

## Overview
Documentation, specimen, API reference, theme-review workbench, and reference workflow application (`@en-reve/docs`), configured via an async multi-page Vite build (`vite.config.ts`) that coordinates generated build inputs, SSR assembly, Lit template minification, and deployment path rewriting.

## Interface
- `[vite.config.ts:default]` — Default-exported `defineConfig(async () => ...)` returning the multi-page Vite configuration for `apps/docs`.
- Subdirectories:
  - [./scripts/EGM.md](./scripts/EGM.md) — Build-time docs preparation, API reference/example/guide/scenario generation, stylesheet inlining, deployment path rewriting, and Vite+SSR static build pipeline.
  - [./src/EGM.md](./src/EGM.md) — Docs client and SSR applications (`en-sticker-app`, `en-workflows-app`, `en-api-reference-app`, `en-api-example-app`, `en-theme-review-app`, `en-showcase-app`, `en-conversation-app`), 59-specimen registry, and reference workflows.

## Invariants
- `[vite.config.ts:server.strictPort]` — Pins the dev server to `127.0.0.1:4180` with `strictPort: true` and `fs.allow: ['../..']`.
- `[vite.config.ts:build.rolldownOptions.output.strictExecutionOrder]` — Enables `strictExecutionOrder: true` so Lit installs its hydration hook before `LitElement` evaluates when selective example definitions split the module graph.
- `[vite.config.ts:build.cssTarget]` — Pins `cssTarget` to `['chrome123', 'firefox120', 'safari17.5']` to preserve native `light-dark()` and inherited `color-scheme` in syntax themes.
- `[vite.config.ts:optimizeDeps.exclude]` — Excludes `'microlighter'` from dev dependency optimization and scopes `build.dynamicImportVarsOptions` to `**/node_modules/microlighter/**` so grammar chunks emit properly.
- `[vite.config.ts:build.outDir]` — Resolves `base` via `deploymentBase(process.env.EN_DOCS_BASE_PATH)`, emits ES2022 with sourcemaps to `process.env.EN_DOCS_OUTPUT ?? '../../dist'`, and sets `emptyOutDir: true`.

## Side Effects
- `[vite.config.ts:prepareDocs]` — Awaits `prepareDocs()` during config evaluation to generate and enumerate `apiExamplePages` and `settingsScenarioPages` alongside 21 static HTML entry points for `build.rolldownOptions.input`.
- `[vite.config.ts:plugins]` — Registers Vite plugins `deploymentPaths()`, `webAppPlugin()`, `prepareDocsPlugin()`, `litHighlighting()`, and `minifyLitTemplates(...)` (scoped to `./src/` and `../../packages/`).

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
