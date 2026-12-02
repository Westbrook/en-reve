# React Spectrum 2 Showcase (`showcases/spectrum-react`)

## Overview
Isolated Vite + React comparison showcase application for `@react-spectrum/s2`, configured with dependency isolation, style macros, Lightning CSS minification, and local React aliases.

## Interface
- `[vite.config.js:default]` — Default-exported Vite config via `defineConfig` with `isolation(...)`, `macros.vite()`, and `react()` plugins, `resolve.alias` for `'@showcase/ui'` (`'./src/ui.jsx'`), `'react'`, and `'react-dom'`, and `build: { sourcemap: true, cssMinify: 'lightningcss', cssCodeSplit: false }`.
- [./src/EGM.md](./src/EGM.md) — Application entrypoint and `@react-spectrum/s2` UI adapter components.

## Invariants
- `[vite.config.js:isolation]` Enforces showcase dependency isolation via `isolation(fileURLToPath(new URL('.', import.meta.url)))` and pins `'react'`/`'react-dom'` aliases to local `node_modules`.
- `[vite.config.js:build]` Disables CSS code splitting (`cssCodeSplit: false`) and minifies CSS with `'lightningcss'`.

## Side Effects
- None

## Verification
- Run: `npm run build` (from `showcases/spectrum-react`)
