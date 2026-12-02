# Astryx React Showcase Source (`showcases/astryx-react/src`)

## Overview
Entry point and `@astryxdesign/core` adapter layer implementing the shared React comparison showcase UI contract (`Showcase.jsx`) for Astryx.

## Interface
- `[ui.jsx:libraryName]` — Exported string constant `"Astryx"`.
- `[ui.jsx:Provider]`, `[ui.jsx:Card]`, `[ui.jsx:Button]`, `[ui.jsx:Input]`, `[ui.jsx:Check]`, `[ui.jsx:Switch]`, `[ui.jsx:Badge]`, `[ui.jsx:Avatar]`, `[ui.jsx:Select]`, `[ui.jsx:Combo]`, `[ui.jsx:Tabs]`, `[ui.jsx:Disclosure]`, `[ui.jsx:Progress]`, `[ui.jsx:Slider]`, `[ui.jsx:Number]`, `[ui.jsx:Date]`, `[ui.jsx:Color]`, `[ui.jsx:Rating]`, `[ui.jsx:Segments]`, `[ui.jsx:Radio]`, `[ui.jsx:Dialog]`, `[ui.jsx:Drawer]`, `[ui.jsx:Menu]`, `[ui.jsx:Popover]`, `[ui.jsx:Breadcrumbs]`, `[ui.jsx:Link]` — React UI adapter components wrapping `@astryxdesign/core` primitives (with native `<input type="color">` for `Color` and `Select`-backed `Combo`/`Rating`).

## Invariants
- `[ui.jsx:useValue]` Supports controlled/uncontrolled state by falling back to local state when `value === undefined` and calling both `setLocal(v)` and `onChange?.(v)`.
- `[ui.jsx:Provider]` Sets CSS custom properties `--art-accent` (`var(--color-accent)`) and `--art-surface` (`var(--color-background-muted)`) inside `A.Theme` (`neutralTheme`, `mode="light"`).
- `[ui.jsx:Button]` Derives `label` from string `children`, else `p["aria-label"] || "Action"`, and maps `secondary` to variant `"secondary"` vs `"primary"`.
- `[ui.jsx:Select]` Defaults uncontrolled value to `defaultValue || options[0]` (requires non-empty `options` when `defaultValue` is omitted).
- `[ui.jsx:Tabs]` Initializes selected tab to `items[0].id` and reads `items.find((x) => x.id === value).content` (requires non-empty `items` with matching `id`).
- `[ui.jsx:Rating]` Converts value via `String(value)` for `Select` and passes `Number(v)` to `onChange`.
- `[ui.jsx:Breadcrumbs]` Sets `isCurrent={!href}` and `href={href || undefined}`.

## Side Effects
- `[main.jsx:createRoot]` Mounts `<Showcase />` into `document.getElementById("root")` on module load.
- `[ui.jsx:reset.css]`, `[ui.jsx:astryx.css]`, `[ui.jsx:theme.css]` Side-effect CSS imports loading `@astryxdesign/core/reset.css`, `@astryxdesign/core/astryx.css`, and `@astryxdesign/theme-neutral/theme.css`.

## Verification
- Run: `npm run build` (from `showcases/astryx-react`)
