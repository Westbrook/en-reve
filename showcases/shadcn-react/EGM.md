# shadcn-react Showcase (`showcases/shadcn-react`)

## Overview
Isolated Vite + React + Tailwind comparison showcase application for shadcn/ui (`@base-ui/react`), configured with dependency isolation and local aliases.

## Interface
- `[vite.config.js:default]` — Default-exported Vite config via `defineConfig` with `isolation(...)`, `react()`, and `tailwind()` plugins, `resolve.alias` for `'@'` (`'./src'`), `'@showcase/ui'` (`'./src/ui.jsx'`), `'react'`, and `'react-dom'`, and `build.sourcemap: true`.
- [./src/EGM.md](./src/EGM.md) — Application entrypoint, shadcn/ui adapter layer, Base UI primitives, and utility helpers.

## Invariants
- `[vite.config.js:isolation]` Enforces showcase dependency isolation via `isolation(fileURLToPath(new URL('.', import.meta.url)))` and pins `'react'`/`'react-dom'` aliases to local `node_modules`.

## Side Effects
- None

## Verification
- Run: `npm run build` (from `showcases/shadcn-react`)
