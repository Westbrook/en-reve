# tooling/theme-authoring-pilot

## Overview
Experimental CSS-function/mixin theme authoring compiler, fixture comparison, bounded manifest polling watcher, single-sample benchmark, and cross-browser/SSR/hydration verification harness (supporting `--production-authoring` mode).

## Interface
- `[benchmark.mjs:process.argv]` — CLI accepting optional `'baseline'` in `process.argv[2]` to time canonical CSS generation for baseline vs pilot and print `{ elapsedMs, bytes }` JSON.
- `[compiler.mjs:dialect]` — Exported dialect identifier from `manifest.json`.
- `[compiler.mjs:calls]` — Re-exported helper call scanner from `../css-authoring/contracts.mjs`.
- `[compiler.mjs:validateDefinitions]` — Re-exported definition validator from `../css-authoring/contracts.mjs`.
- `[compiler.mjs:validateConsumer]` — Exported function `validateConsumer(css, filename, definitions)` validating flat consumer rules, `@apply` mixins, and `--*` function calls.
- `[compiler.mjs:loadEngine]` — Exported async function `loadEngine(source = process.env.REVE_CSS_FUNCTIONS_SOURCE)` verifying and importing the audited Reve CSS functions engine.
- `[compiler.mjs:canonicalCSS]` — Exported function `canonicalCSS(css, filename = 'generated.css')` minifying CSS via Lightning CSS.
- `[compiler.mjs:compile]` — Exported function `compile(inputs, consumer, engine, filename = 'consumer.css')` expanding definitions and lowering syntax.
- `[fixture.mjs:definitionInputs]` — Exported async function loading `manifest.definitions` CSS files.
- `[fixture.mjs:consumerSource]` — Exported function generating pilot consumer CSS from typography roles and inset radius tokens.
- `[fixture.mjs:compilePilot]` — Exported function compiling `consumerSource()` and wrapping with `sizedStyles` and `canonicalCSS`.
- `[fixture.mjs:makeComparison]` — Exported function returning `{ before, after, consumer, compiled }` comparing `baselineStyles()` with `compilePilot()`.
- `[verify.mjs:--production-authoring]` — CLI flag switching verification from external pilot engine to production `packages/styles` CSS-authored outputs; also reads `EN_AUTHORING_OUTPUT`.
- `[verify.mjs:--serve]` — CLI flag keeping the local preview HTTP server running on `127.0.0.1:47907` (or `47917` with `--production-authoring`) with routes `/`, `/fixture`, `/recipes.css`, `/before.css`, `/after.css`, `/consumer.css`, `/styles.mjs`, `/results.json`, `/packages/*.js`, and `/vendor/*`.
- `[watch.mjs:rebuild]` — Exported async function `rebuild(root, consumer, engine)` snapshotting `manifest.json` definitions and compiling.
- `[watch.mjs:watchDefinitions]` — Exported function `watchDefinitions(root, consumer, engine, onResult)` polling manifest definitions every 100ms and returning an async stop function.

## Invariants
- `[compiler.mjs:validateCall]` — Requires every `--*` mixin/function call to match a known definition of the same kind, supply exact non-empty arguments excluding CSS-wide keywords (`inherit`, `initial`, `unset`, `revert`, `revert-layer`), and contain no nested `--*` helper calls.
- `[compiler.mjs:validateConsumer]` — Restricts consumer CSS to flat rules without `\`, `&`, `@`, or `--*` calls in selectors, no `!important` declarations, and no nested rules or at-rules other than leaf `@apply --name(args)`.
- `[compiler.mjs:loadEngine]` — Requires `REVE_CSS_FUNCTIONS_SOURCE` (or explicit `source`) and verifies SHA-256 digests of engine source, `@reve-tools/build-config/css`, and exact `lightningcss` version against `manifest.json`.
- `[compiler.mjs:compile]` — Rebuilds registry from complete inputs, fails if any `@function`/`@mixin`/`@apply` at-rule or `--*` call remains unexpanded after transformation, and lowers output for Chrome 120, Firefox 128, and Safari 18 with `errorRecovery: false`.
- `[verify.mjs:comparison]` — Asserts canonical `after === before`, Lit `styles.cssText` matches `after`, SSR HTML includes `styles.cssText` and `shadowrootmode="open"`, all 5 delivery modes (`before`, `after`, `js`, `ssr`, `hydrate`) match across 70 probes in light/dark and small/medium/large across Chromium/Firefox/WebKit with zero `pageerror`s, and live local `--en-radius-container-large` updates affect `#theme-0` (`64px`) without changing sibling `#theme-2`.
- `[watch.mjs:snapshot]` — Requires a non-empty `definitions` array in `manifest.json` whose entries resolve to `.css` files within `root` (rejecting `..` path traversal).

## Side Effects
- `[benchmark.mjs:console]` — Dynamically imports compiler/fixture modules and writes timing JSON to stdout.
- `[verify.mjs:server]` — Installs `@lit-labs/ssr` global DOM shim on import, defines `pilot-ssr` custom element, creates output directory, writes `before.css`, `after.css`, `styles.mjs`, `ssr.html`, `consumer.css`, and `results.json`, starts an HTTP server on `127.0.0.1`, launches Chromium/Firefox/WebKit browsers, spawns `benchmark.mjs` child processes in pilot mode, and prints summary JSON to stdout.
- `[watch.mjs:watchDefinitions]` — Starts a 100ms `setInterval` loop reading `manifest.json` and CSS files from disk and invoking `onResult`.

## Verification
- Run: `npm run test:tooling`
