# tooling/css-authoring

## Overview
Build-only restricted CSS authoring compiler and definition validator for `@function`, `@mixin`, `@apply`, and `--token()` recipes, plus a consumer type fixture, invalid definition test cases, and a CLI watch verifier.

## Interface
- `[compiler.mjs:compileStyles]` — Exported function `compileStyles({ definitions, css, filename, token, overrides = [] })` compiling restricted authoring CSS to standard CSS.
- `[contracts.mjs:calls]` — Exported function `calls(value, node)` extracting balanced CSS function calls.
- `[contracts.mjs:splitArgs]` — Exported function `splitArgs(value, node)` splitting top-level comma-separated CSS function arguments.
- `[contracts.mjs:validateDefinitions]` — Exported function `validateDefinitions(inputs)` validating `@function`/`@mixin` definitions into a `Map`.
- `[definition-cases.mjs:invalidDefinitionCases]` — Exported function `invalidDefinitionCases(validCSS)` returning invalid definition test tuples `[name, css, regex]`.
- `[consumer.types.ts:styles]` — Type-check fixture verifying `typographyStyles`, `surfaceStyles`, and `layoutStyles` from `@en-reve/styles` entry points match `CSSResult[]`.
- `[verify-watch.mjs:child]` — Standalone CLI verification script exercising `packages/styles/scripts/watch-css.mjs` in a disposable workspace.

## Invariants
- `[contracts.mjs:calls]` — Rejects backslashes (escapes), `/*` comments inside values, and unbalanced quotes or parentheses.
- `[contracts.mjs:validateDefinitions]` — Rejects duplicate filenames, non-top-level or conditional definitions, duplicate names, typed/default/returns signatures, non-unique or non-dashed parameters, functions without exactly one `result` declaration, mixins without exactly one non-empty `@result` block, non-ordinary/local/`!important` declarations, `--*` helper composition, functions outside `var`/`calc`/`max`/`min`/`clamp`, and `var()` calls not referencing a single declared parameter without fallback.
- `[compiler.mjs:compileStyles]` — Reserves `--token`; requires known definitions with exact counts of nonempty non-CSS-wide-keyword arguments; forbids nested `--*` helper calls (other than `--token`), invalid `--token()` names (must match `/^--en-[a-z0-9-]+$/`), unlisted `--en-*` `var()` overrides, authoring calls in selectors or at-rule params, invalid `@apply` placement, and at-rules other than `apply`/`media`/`supports`/`container`/`layer`.
- `[verify-watch.mjs:wait]` — Asserts within a 30s timeout that `watch-css.mjs` handles initial build, CSS edits preserving template literals, failed-build output removal (`ENOENT`), recovery, token dependency refresh, and restore.

## Side Effects
- `[verify-watch.mjs:root]` — Creates a temp directory in `os.tmpdir()`, copies package files, creates symlinks to `tooling/css-authoring`, workspace packages, and `node_modules`, spawns `packages/styles/scripts/watch-css.mjs`, mutates temporary `typography.css` and `packages/tokens/dist/defaults.js`, dynamically imports compiled `typography.js`, logs pass summary, sends `SIGTERM` to child, and removes the temp directory in `finally`.

## Verification
- Run: `npm run test:tooling`
