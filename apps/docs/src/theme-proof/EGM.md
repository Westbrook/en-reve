# Theme Proof Directions (`apps/docs/src/theme-proof`)

## Overview
Defines three portable theme-proof directions (`editorial`, `precision`, `studio`), their deterministic token pin builders, and a compiler helper emitting scoped light/dark CSS with public CSS Part styles.

## Interface
- `[themes.ts:directions]` — Readonly tuple `['editorial', 'precision', 'studio'] as const`.
- `[themes.ts:Direction]` — Union type `'editorial' | 'precision' | 'studio'`.
- `[themes.ts:titles]` — `Record<Direction, string>` mapping each direction to its display title.
- `[themes.ts:themeOptions]` — `(direction: Direction, mode?: ThemeMode, density?: ThemeDensity) => ThemeOptions` building typed token pins for a direction and mode.
- `[themes.ts:themeStylesheet]` — `() => string` compiling scoped CSS for all six `(direction, mode)` variants concatenated with `partStyles`.
- `[themes.ts:partStyles]` — CSS string styling `.proof-surface en-card::part(base)` `box-shadow` with a `@media (forced-colors:active)` reset.

## Invariants
- `[themes.ts:themeOptions]` — Derives deterministic palette, local-only font stacks, radii, focus ring, duration, shadow, and default density (`'spacious' | 'compact' | 'comfortable'`) from `directions.indexOf(direction)`; aliases `color.surface-raised` to `color.surface`, `color.line` to `color.boundary`, and `color.brand`/`color.focus` to `color.action`.
- `[themes.ts:themeStylesheet]` — Emits every `(direction, mode)` theme scoped to `[data-proof-theme="${direction}"][data-appearance="${mode}"]` with `colorScheme: true`.

## Side Effects
- None

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
