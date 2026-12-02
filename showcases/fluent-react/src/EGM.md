# Fluent 2 React Showcase Source (`showcases/fluent-react/src`)

## Overview
Entry point and `@fluentui/react-components` adapter layer implementing the shared React comparison showcase UI contract (`Showcase.jsx`) for Fluent 2 React.

## Interface
- `[ui.jsx:libraryName]` — Exported string constant `"Fluent 2 React"`.
- `[ui.jsx:Provider]`, `[ui.jsx:Card]`, `[ui.jsx:Button]`, `[ui.jsx:Input]`, `[ui.jsx:Check]`, `[ui.jsx:Switch]`, `[ui.jsx:Badge]`, `[ui.jsx:Avatar]`, `[ui.jsx:Select]`, `[ui.jsx:Combo]`, `[ui.jsx:Tabs]`, `[ui.jsx:Disclosure]`, `[ui.jsx:Progress]`, `[ui.jsx:Slider]`, `[ui.jsx:Number]`, `[ui.jsx:Date]`, `[ui.jsx:Color]`, `[ui.jsx:Rating]`, `[ui.jsx:Segments]`, `[ui.jsx:Radio]`, `[ui.jsx:Dialog]`, `[ui.jsx:Drawer]`, `[ui.jsx:Menu]`, `[ui.jsx:Popover]`, `[ui.jsx:Breadcrumbs]`, `[ui.jsx:Link]` — React UI adapter components wrapping `@fluentui/react-components` primitives (`FluentProvider` with `webLightTheme`).

## Invariants
- `[ui.jsx:Provider]` Sets CSS custom properties `--art-accent` (`var(--colorBrandBackground)`) and `--art-surface` (`var(--colorNeutralBackground3)`).
- `[ui.jsx:Check]` Coerces checked state via `!!d.checked` before invoking `onChange`.
- `[ui.jsx:Combo]` Filters `options` case-insensitively by `value` unless `!value` or `options.includes(value)`.
- `[ui.jsx:Tabs]` Initializes selected tab to `items[0].id` and reads `items.find((x) => x.id === selected).content` (requires non-empty `items` with matching `id`).
- `[ui.jsx:Number]` Invokes `onChange(d.value)` only when `d.value !== null`.
- `[ui.jsx:Breadcrumbs]` Inserts `F.BreadcrumbDivider` for `i > 0` and renders `F.BreadcrumbButton` with `as="a"` only when `href` is truthy.

## Side Effects
- `[main.jsx:createRoot]` Mounts `<Showcase />` into `document.getElementById("root")` on module load.

## Verification
- Run: `npm run build` (from `showcases/fluent-react`)
