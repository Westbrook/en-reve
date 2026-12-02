# Web Awesome Showcase (`showcases/web-awesome`)

## Overview
Isolated Vite comparison showcase application for `@awesome.me/webawesome`, configured with dependency isolation and `@showcase/ui` alias.

## Interface
- `[vite.config.js:default]` — Default-exported Vite config via `defineConfig` with `isolation(...)` plugin, `resolve.alias` for `'@showcase/ui'` (`'./src/ui.js'`), and `build.sourcemap: true`.
- [./src/EGM.md](./src/EGM.md) — Custom element registration entrypoint and Web Awesome HTML/DOM adapter.

## Invariants
- `[vite.config.js:isolation]` Enforces showcase dependency isolation via `isolation(fileURLToPath(new URL('.', import.meta.url)))`.

## Side Effects
- None

## Verification
- Run: `npm run build` (from `showcases/web-awesome`)
