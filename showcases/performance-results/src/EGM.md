# Performance Results Reader Source (`showcases/performance-results/src`)

## Overview
Client-side runtime for the standalone performance-results reader app, upgrading static fallback tables into interactive `<en-data-table>` widgets with numeric-aware sorting, CSV export, sticky first columns, and base-safe hash navigation.

## Interface
- `[table-data.js:numericValue]` — Parses formatted numeric cells (stripping commas), returning `null` for `'—'`, `''`, or non-finite values.
- `[table-data.js:compareValues]` — Comparator `compareValues(a, b, numeric, direction, collator)` for interactive table sorting.
- `[table-data.js:csvCell]` — Escapes and neutralizes a cell value for safe CSV export.
- `[main.js:tables]`, `[main.js:progress-report]` — Browser entrypoint consuming `./tables.json` and optional `?progress-report` query flag.

## Invariants
- `[table-data.js:numericValue]` Treats `'—'`, `''`, and non-finite parsed numbers as `null` after stripping commas.
- `[table-data.js:compareValues]` Places missing values (`'—'`, `''`, or `null`) last in both ascending and descending sort directions.
- `[table-data.js:csvCell]` Prefixes spreadsheet formula-leading values matching `/^[=+@\t\r-]/` (excluding plain numbers) with a single quote and doubles embedded double-quotes.
- `[main.js:addEventListener]` Rewrites same-page `#hash` links on capture-phase `click`/`auxclick`/`contextmenu` so navigation remains on the current report URL under an absolute `<base>`.
- `[main.js:progress-report]` Appends the Progress Report return link only when `?progress-report` is present in `location.search`.

## Side Effects
- `[main.js:define/data-table.js]`, `[main.js:define/badge.js]` Registers `en-data-table` and `en-badge` custom elements via side-effect imports.
- `[main.js:tables]` Mounts `<en-data-table>` elements, adopts `stickyColumnSheet` into each table's `shadowRoot.adoptedStyleSheets`, toggles `.table-fallback`/`.table-interactive`/`.table-actions` visibility, and attaches `en-sort` and button click listeners.
- `[main.js:export-table]` Creates a UTF-8 BOM `Blob` URL, appends/clicks/removes a hidden download `<a>`, and revokes the URL after 1000ms.
- `[main.js:addEventListener]`, `[main.js:progress-report]` Attaches capture-phase listeners to `document` and conditionally appends `a.progress-return` (`http://127.0.0.1:4177`) to `document.body`.

## Verification
- Run: `npm test` (from `showcases/performance-results`)
