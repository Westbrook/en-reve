# Shared Showcase Harness (`showcases/shared`)

## Overview
Shared 16-card comparison showcase application shells for React (`Showcase.jsx`) and web-component (`web-showcase.js`) comparison apps, plus the `?progress-report` Developer UI return-link helper (`progress.js`). Each showcase app binds its own `@showcase/ui` adapter module to these shells.

## Interface
- `[Showcase.jsx:Showcase]` — Default-exported React component rendering a 4-column, 16-card demo workspace inside `U.Provider`.
- `[Showcase.jsx:U]` — Expected `@showcase/ui` React adapter namespace (`Provider`, `libraryName`, `Card`, `Button`, `Input`, `Badge`, `Switch`, `Menu`, `Dialog`, `Breadcrumbs`, `Link`, `Tabs`, `Check`, `Radio`, `Disclosure`, `Color`, `Segments`, `Progress`, `Popover`, `Rating`, `Select`, `Date`, `Slider`, `Number`, `Drawer`, `Avatar`, `Combo`).
- `[progress.js:progress-report]` — URL query flag `?progress-report` checked on `location.search` to conditionally append a return anchor.
- `[web-showcase.js:u]` — Expected `@showcase/ui` web-component adapter namespace (`provider`, `libraryName`, `card`, `button`, `input`, `select`, `check`, `badge`, `toggle`, `menu`, `link`, `tabs`, `radio`, `disclosure`, `color`, `segments`, `progress`, `popover`, `slider`, `number`, `combo`, `avatar`, `dialog`, `drawer`, `value`, `checked`, `setProgress`, `open`, `close`, `setValue`, and optional `connect`).
- `[web-showcase.js:dataset.action]` — Delegated `data-action` click protocol (`reset:<id>`, `close:<id>`, `create`, `preview`, `commands`, `approve`, `export`, `portrait`, `landscape`, `reset-canvas`, `choose-portrait`, `choose-landscape`, `confirm`, `review`, `project`, `access`, `notifications`, `invite`, `send`, `share`, `copy-color`, `insert`).

## Invariants
- `[Showcase.jsx:ResetCard]` Remounts card children via an incrementing `React.Fragment` key (`revision`) and invokes optional `onReset`.
- `[Showcase.jsx:Actions]` and `[Showcase.jsx:Output]` Reset restores `canvas` to `"portrait"`, `opacity` to `82`, and `scale` to `100` (bounded to `min=25`, `max=400`, `step=25`).
- `[Showcase.jsx:ReadinessBody]` Disables `"Approve study"` unless all 4 checklist items are checked (`n === 4`) and `approved` is false; toggling any checklist item resets `approved` to false.
- `[Showcase.jsx:FeedbackBody]`, `[Showcase.jsx:ProjectBody]`, `[Showcase.jsx:AccessBody]`, `[Showcase.jsx:TeamBody]`, `[Showcase.jsx:ChatBody]` Enforce non-empty trimmed inputs, email regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, `password.length >= 8`, unique membership from `['Ada Lovelace', 'Rafael Silva', 'Jun Park']`, and non-empty chat messages.
- `[progress.js:progress-report]` Only injects the return link when `URLSearchParams(location.search).has('progress-report')` is true.
- `[web-showcase.js:card]` Maps parallel 16-element arrays `ids` and `titles`, omitting the Reset button only for `"navigation"` and `"asset"` cards; `[web-showcase.js:esc]` HTML-escapes `&`, `<`, `>`, `"`, `'` before interpolating user strings.
- `[web-showcase.js:document.addEventListener]` Ignores clicks without a `composedPath` element carrying `dataset.action` or when `el.disabled` is truthy; mirrors all React validation and readiness gating rules (`[web-showcase.js:update]`, `[web-showcase.js:confirm]`, `[web-showcase.js:reset:]`).

## Side Effects
- `[Showcase.jsx:import "./layout.css"]`, `[Showcase.jsx:import "./progress.js"]`, `[web-showcase.js:import "./layout.css"]`, `[web-showcase.js:import "./progress.js"]` Top-level side-effect imports.
- `[Showcase.jsx:BrandBody]`, `[Showcase.jsx:ShareBody]`, `[web-showcase.js:navigator.clipboard.writeText]` Writes token names (`--art-surface`, `--art-accent`, `var(--art-accent)`) or `location.href` to `navigator.clipboard.writeText`.
- `[progress.js:document.body.append]` Appends `<a class="progress-return" href="http://127.0.0.1:4177">Progress Report</a>` to `document.body` on module load when `?progress-report` is present.
- `[web-showcase.js:document.getElementById("root")]` Overwrites `#root` `innerHTML` on module load, invokes optional `[web-showcase.js:u.connect]`, attaches global `document` `input`/`change`/`click` listeners, and mutates module-level state (`canvas`, `opacity`, `scale`, `members`) and DOM nodes (`[web-showcase.js:paint]`, `[web-showcase.js:update]`).

## Verification
- Run: `npm test` (from `showcases/tools`)
