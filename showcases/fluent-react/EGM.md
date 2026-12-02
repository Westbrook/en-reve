# Fluent 2 React Showcase (`showcases/fluent-react`)

## Overview
Isolated Vite + React comparison showcase application for `@fluentui/react-components`, configured with dependency isolation and local React aliases.

## Interface
- `[vite.config.js:default]` — Default-exported Vite config via `defineConfig` with `isolation(...)` and `react()` plugins, `resolve.alias` for `'@showcase/ui'` (`'./src/ui.jsx'`), `'react'`, and `'react-dom'`, and `build.sourcemap: true`.
- [./src/EGM.md](./src/EGM.md) — Application entrypoint and `@fluentui/react-components` UI adapter components.

## Invariants
- `[vite.config.js:isolation]` Enforces showcase dependency isolation via `isolation(fileURLToPath(new URL('.', import.meta.url)))` and pins `'react'`/`'react-dom'` aliases to local `node_modules`.

## Side Effects
- None

## Verification
- Run: `npm run build` (from `showcases/fluent-react`)
