# Spectrum Web Components Showcase (`showcases/spectrum-web-components`)

## Overview
Isolated Vite comparison showcase application for Spectrum Web Components (`@adobe/spectrum-wc` Gen2 + `@spectrum-web-components` Gen1), configured with dependency isolation and esbuild CSS minification.

## Interface
- `[vite.config.js:default]` — Default-exported Vite config via `defineConfig` with `isolation(...)` plugin, `resolve.alias` for `'@showcase/ui'` (`'./src/ui.js'`), and `build: { sourcemap: true, cssMinify: 'esbuild' }`.
- [./src/EGM.md](./src/EGM.md) — Custom element registration entrypoint and Spectrum WC HTML/DOM adapter.

## Invariants
- `[vite.config.js:isolation]` Enforces showcase dependency isolation via `isolation(fileURLToPath(new URL('.', import.meta.url)))`.
- `[vite.config.js:build]` Uses `cssMinify: 'esbuild'` because Lightning CSS rejects an incomplete nested `@property` override in `swc.css`.

## Side Effects
- None

## Verification
- Run: `npm run build` (from `showcases/spectrum-web-components`)
