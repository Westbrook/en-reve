# Fluent 2 Web Components Showcase (`showcases/fluent-web-components`)

## Overview
Isolated Vite comparison showcase application for `@fluentui/web-components`, configured with dependency isolation and `@showcase/ui` alias.

## Interface
- `[vite.config.js:default]` — Default-exported Vite config via `defineConfig` with `isolation(...)` plugin, `resolve.alias` for `'@showcase/ui'` (`'./src/ui.js'`), and `build.sourcemap: true`.
- [./src/EGM.md](./src/EGM.md) — Custom element registration entrypoint and Fluent Web Components HTML/DOM adapter.

## Invariants
- `[vite.config.js:isolation]` Enforces showcase dependency isolation via `isolation(fileURLToPath(new URL('.', import.meta.url)))`.

## Side Effects
- None

## Verification
- Run: `npm run build` (from `showcases/fluent-web-components`)
