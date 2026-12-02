# shadcn-react Showcase Source (`showcases/shadcn-react/src`)

## Overview
Entry point and shadcn/ui adapter layer implementing the shared React comparison showcase UI contract (`Showcase.jsx`) using local `@base-ui/react`-backed UI primitives.

## Interface
- `[ui.jsx:libraryName]` — Exported string constant `"shadcn/ui"`.
- `[ui.jsx:Provider]`, `[ui.jsx:Card]`, `[ui.jsx:Button]`, `[ui.jsx:Input]`, `[ui.jsx:Check]`, `[ui.jsx:Switch]`, `[ui.jsx:Badge]`, `[ui.jsx:Avatar]`, `[ui.jsx:Select]`, `[ui.jsx:Combo]`, `[ui.jsx:Tabs]`, `[ui.jsx:Disclosure]`, `[ui.jsx:Progress]`, `[ui.jsx:Slider]`, `[ui.jsx:Number]`, `[ui.jsx:Date]`, `[ui.jsx:Color]`, `[ui.jsx:Rating]`, `[ui.jsx:Segments]`, `[ui.jsx:Radio]`, `[ui.jsx:Dialog]`, `[ui.jsx:Drawer]`, `[ui.jsx:Menu]`, `[ui.jsx:Popover]`, `[ui.jsx:Breadcrumbs]`, `[ui.jsx:Link]` — React UI adapter components composing local `components/ui` primitives.
- [./components/EGM.md](./components/EGM.md) — Local shadcn/ui React primitive wrappers.
- [./lib/EGM.md](./lib/EGM.md) — Tailwind class-name merge utility (`cn`).

## Invariants
- `[ui.jsx:Progress]` Normalizes progress to percentage `(value / max) * 100`.
- `[ui.jsx:Slider]` Adapts scalar `value`/`onChange` to array API `value={[value]}` and `onValueChange={(v) => onChange(v[0])}`.
- `[ui.jsx:Combo]` Normalizes falsy `value` to `null` for `Co.Combobox` and falsy selection back to `""` for `onChange`.
- `[ui.jsx:Tabs]` Sets `defaultValue={items[0].id}` (requires non-empty `items`).
- `[ui.jsx:Radio]` Derives DOM ids via `x.replaceAll(" ", "-")` and label ids with `"-label"` suffix.
- `[ui.jsx:Avatar]` Derives fallback initials from the first character of each space-delimited token in `name`.
- `[ui.jsx:Breadcrumbs]` Renders `BreadcrumbSeparator` for `i > 0`, `BreadcrumbLink` when `href` is truthy, else `BreadcrumbPage`.
- `[ui.jsx:Number]` Converts change strings via `Number(v)` before calling `p.onChange`; `[ui.jsx:Rating]` converts `String(value)` and parses `Number(v)`.

## Side Effects
- `[main.jsx:createRoot]` Mounts `<Showcase />` into `document.getElementById("root")` on module load.
- `[ui.jsx:style.css]` Side-effect CSS import loading `./style.css`.

## Verification
- Run: `npm run build` (from `showcases/shadcn-react`)
