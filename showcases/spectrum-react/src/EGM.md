# React Spectrum 2 Showcase Source (`showcases/spectrum-react/src`)

## Overview
Entry point and `@react-spectrum/s2` adapter layer implementing the shared React comparison showcase UI contract (`Showcase.jsx`) for React Spectrum 2.

## Interface
- `[ui.jsx:libraryName]` — Exported string constant `"React Spectrum 2"`.
- `[ui.jsx:Provider]`, `[ui.jsx:Card]`, `[ui.jsx:Button]`, `[ui.jsx:Input]`, `[ui.jsx:Check]`, `[ui.jsx:Switch]`, `[ui.jsx:Badge]`, `[ui.jsx:Avatar]`, `[ui.jsx:Select]`, `[ui.jsx:Combo]`, `[ui.jsx:Tabs]`, `[ui.jsx:Disclosure]`, `[ui.jsx:Progress]`, `[ui.jsx:Slider]`, `[ui.jsx:Number]`, `[ui.jsx:Date]`, `[ui.jsx:Color]`, `[ui.jsx:Rating]`, `[ui.jsx:Segments]`, `[ui.jsx:Radio]`, `[ui.jsx:Dialog]`, `[ui.jsx:Drawer]`, `[ui.jsx:Menu]`, `[ui.jsx:Popover]`, `[ui.jsx:Breadcrumbs]`, `[ui.jsx:Link]` — React UI adapter components wrapping `@react-spectrum/s2` primitives (with `Drawer` aliasing `Dialog` and `Select`-backed `Rating`).

## Invariants
- `[ui.jsx:Card]` Renders a macro-styled `<div>` rather than `S.Card` because S2 `Card` is a collection item rather than a generic form surface.
- `[ui.jsx:Date]` Parses non-empty `value` via `parseDate(value)` and serializes changes via `v?.toString() || ""`.
- `[ui.jsx:Color]` Invokes `onChange(v.toString("hex"))` only when `v` is truthy.
- `[ui.jsx:Combo]` Normalizes falsy `value` to `null` (`selectedKey`) and falsy selection back to `""`.
- `[ui.jsx:Avatar]` Builds an inline SVG data URI containing initials from space-delimited `name`.
- `[ui.jsx:Menu]` Dispatches `items.find((x) => x.label === key)?.action()` on `S.Menu` `onAction` (requires unique item labels).
- `[ui.jsx:Breadcrumbs]` Renders semantic `<nav>` with `S.Link` items instead of S2 `Breadcrumbs` to avoid S2 1.7.1 collapse omitting the final item.
- `[ui.jsx:Rating]` Converts `String(value)` and parses `Number(v)`.

## Side Effects
- `[main.jsx:createRoot]` Mounts `<Showcase />` into `document.getElementById("root")` on module load.
- `[ui.jsx:page.css]` Side-effect CSS import loading `@react-spectrum/s2/page.css`.

## Verification
- Run: `npm run build` (from `showcases/spectrum-react`)
