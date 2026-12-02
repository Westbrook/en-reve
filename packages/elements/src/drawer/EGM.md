# Drawer

## Overview
Implements the `EnDrawer` (`en-drawer`) modal edge panel by extending `EnDialog` with validated viewport-edge placement and drawer surface class styling.

## Interface
- `[drawer.ts:EnDrawer]` Class extending `EnDialog<Events>` for tag `'en-drawer'` (`HTMLElementTagNameMap['en-drawer']`), inheriting `EnDialog.properties` and adding reflected `'placement'` property (`'start' | 'end' | 'left' | 'right' | 'top' | 'bottom'`, default `'end'`).
- `[drawer.ts:EnDrawer.surfaceClass]` Protected getter overridden to return `'en-drawer'`.
- `[index.ts:EnDrawer]` Re-exports `EnDrawer`.

## Invariants
- `[drawer.ts:EnDrawer.placement]` Setter validates values against `['start', 'end', 'left', 'right', 'top', 'bottom']` and falls back to `'end'` for invalid inputs.
- `[drawer.ts:EnDrawer.surfaceClass]` Always returns `'en-drawer'` regardless of presentation mode.

## Side Effects
- `[drawer.ts:EnDrawer.placement]` Triggers Lit reactive update via `this.requestUpdate('placement', previous)` on assignment (all modal DOM/focus side effects are inherited from `EnDialog`).

## Verification
- Run: `npm run test:fast`
