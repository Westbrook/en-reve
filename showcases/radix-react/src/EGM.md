# Radix Themes React Showcase Source (`showcases/radix-react/src`)

## Overview
Entry point and `@radix-ui/themes` adapter layer implementing the shared React comparison showcase UI contract (`Showcase.jsx`) for Radix Themes.

## Interface
- `[ui.jsx:libraryName]` — Exported string constant `"Radix Themes"`.
- `[ui.jsx:Provider]`, `[ui.jsx:Card]`, `[ui.jsx:Button]`, `[ui.jsx:Input]`, `[ui.jsx:Check]`, `[ui.jsx:Switch]`, `[ui.jsx:Badge]`, `[ui.jsx:Avatar]`, `[ui.jsx:Select]`, `[ui.jsx:Tabs]`, `[ui.jsx:Progress]`, `[ui.jsx:Slider]`, `[ui.jsx:Segments]`, `[ui.jsx:Radio]`, `[ui.jsx:Dialog]`, `[ui.jsx:Drawer]`, `[ui.jsx:Menu]`, `[ui.jsx:Popover]`, `[ui.jsx:Disclosure]`, `[ui.jsx:Number]`, `[ui.jsx:Date]`, `[ui.jsx:Color]`, `[ui.jsx:Rating]`, `[ui.jsx:Combo]`, `[ui.jsx:Breadcrumbs]`, `[ui.jsx:Link]` — React UI adapter components wrapping `@radix-ui/themes` primitives (with `Drawer` aliasing `Dialog`, native `<details>`/`<summary>` for `Disclosure`, `<datalist>` for `Combo`, and `<input type="color">` for `Color`).

## Invariants
- `[ui.jsx:Provider]` Defines CSS custom properties `--art-accent` (`var(--accent-9)`) and `--art-surface` (`var(--gray-3)`) inside `R.Theme` (`appearance="light"`).
- `[ui.jsx:Progress]` Normalizes progress to percentage `(value / max) * 100`.
- `[ui.jsx:Slider]` Adapts scalar `value`/`onChange` to array API `value={[value]}` and `onValueChange={(v) => onChange(v[0])}`.
- `[ui.jsx:Tabs]` Sets `defaultValue={items[0].id}` (requires non-empty `items`).
- `[ui.jsx:Avatar]` Derives fallback initials from the first character of each space-delimited token in `name`.
- `[ui.jsx:Number]` Converts change strings via `Number(v)` before calling `p.onChange`; `[ui.jsx:Rating]` converts `String(value)` and parses `Number(v)`.

## Side Effects
- `[main.jsx:createRoot]` Mounts `<Showcase />` into `document.getElementById("root")` on module load.
- `[ui.jsx:styles.css]` Side-effect CSS import loading `@radix-ui/themes/styles.css`.
- `[ui.jsx:Slider]` Ref callback imperatively sets `aria-label` on `node.querySelector("[role=slider]")`.

## Verification
- Run: `npm run build` (from `showcases/radix-react`)
