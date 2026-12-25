# Airbnb-Inspired Theme Mapping

- **Source**: [`https://www.shadcn.io/design/airbnb/raw`](https://www.shadcn.io/design/airbnb/raw) (unofficial `DESIGN.md` curation of `airbnb.com`, updated May 12, 2026, curated by Dov Azencot).
- **Status**: Unofficial inspired adaptation — not affiliated with or endorsed by Airbnb.

## Directly Mapped Values (Light Mode)
- `palette.canvas` / `palette.surface` / `palette.surface-raised`: `#ffffff` (`colors.canvas`, `colors.surface-card`)
- `palette.surface-subtle`: `#f7f7f7` (`colors.surface-soft`)
- `palette.text`: `#222222` (`colors.ink`, `15.91:1` on white)
- `palette.text-muted`: `#6a6a6a` (`colors.muted`, `5.41:1` on white, `5.05:1` on `#f7f7f7`)
- `palette.line`: `#dddddd` (`colors.hairline`)
- `palette.focus`: `#222222` (`colors.ink` — crisp 2px ink focus border, no outer glow)
- `palette.danger-text`: `#c13515` (`colors.primary-error-text`, `5.54:1` on white)
- `radius.control`: `8px` (`rounded.sm`), `radius.container`: `14px` (`rounded.md`), `radius.dialog`: `20px` (`rounded.lg`)
- Single shadow tier: `rgba(0,0,0,0.02) 0 0 0 1px, rgba(0,0,0,0.04) 0 2px 6px, rgba(0,0,0,0.1) 0 4px 8px`
- Monochrome star rating (`en-rating`): `var(--en-color-text)` instead of gold/yellow (`colors.star-rating: #222222`)
- Active tabs (`en-tab[aria-selected="true"]`): `2px` ink underline, muted inactive labels
- Search inputs (`en-search-input`): `9999px` pill radius + single shadow tier

## Contrast Adaptations & Filled Gaps
- **`palette.accent` (`#ff385c` → `#e00b41`)**: Pure Rausch `#ff385c` achieves only `3.52:1` with white text. Used Airbnb's own `colors.primary-active` (`#e00b41`) for `palette.accent`, achieving `4.89:1` with `#ffffff` on primary CTAs and `5.16:1` as `color.action-text` (`#d90b3f`) on white.
- **`palette.boundary` (`#c1c1c1` → `#717171`)**: `colors.border-strong` (`#c1c1c1`) achieves only `1.80:1` on white. Darkened to `#717171` (`4.88:1` on white, `4.56:1` on `#f7f7f7`) to pass WCAG 3:1 non-text UI boundary contrast.
- **Status colors (not in `DESIGN.md`)**: Authored `palette.warning-text` (`#8c4b00`, `6.73:1`) and `palette.success-text` (`#006d44`, `6.42:1`) in light mode.
- **Dark mode (not in `DESIGN.md`)**: Airbnb web is light-only. Authored a restrained charcoal dark branch (`#121212` canvas, `#1a1a1a` surface, `#242424` raised, `#f5f5f5` ink, `#ff5a76` luminous Rausch with `#1a060a` on-action ink at `6.49:1`, and semantic dark status tokens all ≥ `6.8:1`).
- **Font substitution**: `Airbnb Cereal VF` and `Circular` are proprietary/licensed. Used `Inter` with system fallbacks as explicitly recommended in `DESIGN.md`.
- **Motion (not in `DESIGN.md`)**: Applied `transitions.dev`-aligned semantic values (`duration.enter: 250ms`, `duration.exit: 150ms`, `ease.standard: [0.22, 1, 0.36, 1]`, `motion.surface-offset: 4px`, `motion.surface-scale: 0.97`, instant `0ms` focus rings).
