# tooling

## Overview
Build, generation, verification, release-engineering, visual-review, and runtime-provisioning utilities supporting the En Reve design system packages, themes, and documentation site.

## Subdirectories & Boundaries
- `browser`: [`./browser/EGM.md`](./browser/EGM.md) — Local HTTP fixture server with import map injection and Playwright frame/layout settling helpers.
- `css-authoring`: [`./css-authoring/EGM.md`](./css-authoring/EGM.md) — Build-only restricted CSS authoring compiler/validator (`@function`, `@mixin`, `@apply`, `--token()`) and watch verifier.
- `customization`: [`./customization/EGM.md`](./customization/EGM.md) — Authored CSS custom-property source inventory, CEM customization metadata decoration, reviewed exceptions, and coverage verifier.
- `highlighting`: [`./highlighting/EGM.md`](./highlighting/EGM.md) — Cross-browser Playwright verifier for deferred syntax highlighting, CSS Custom Highlight API ranges, and theme contrast.
- `integration-gates`: [`./integration-gates/EGM.md`](./integration-gates/EGM.md) — Smoke and exact-commit integration gate orchestrator with cooperative resource locks, frozen archive checks, reproduction, and evidence bundling.
- `metadata`: [`./metadata/EGM.md`](./metadata/EGM.md) — CEM, public TypeScript snapshot, public API graph, captured compiler/event-contract certification, delivery metadata, and consumer E2E verification pipeline.
- `minify`: [`./minify/EGM.md`](./minify/EGM.md) — HTML document minifier (LightningCSS + structural AST parity) and Vite/Rollup Lit tagged-template minifier plugin.
- `offline-review`: [`./offline-review/EGM.md`](./offline-review/EGM.md) — Build verification, immutable offline theme-review bundle packager, and standalone loopback HTTP server/verifier.
- `publishing`: [`./publishing/EGM.md`](./publishing/EGM.md) — Fast-forward-only `gh-pages` static build and `/en-reve/performance/` reader publisher for the source-only Git export repository.
- `registration`: [`./registration/EGM.md`](./registration/EGM.md) — Packed `@en-reve/*` workspace import-map harness verifying selective custom-element registration across Chromium, Firefox, and WebKit.
- `releases`: [`./releases/EGM.md`](./releases/EGM.md) — CEM, public-type, and contract-graph diffing, release-draft/changelog CLI, source-identity hashing, scoped-registry fixture bundling, and offline version-review packaging/serving.
- `slider`: [`./slider/EGM.md`](./slider/EGM.md) — Cross-browser Playwright and axe-core production verifier for the `en-slider` opacity specimen.
- `sticker-sheet`: [`./sticker-sheet/EGM.md`](./sticker-sheet/EGM.md) — Cross-browser Playwright verifiers for swatch/color-field consumption, theme controls, source disclosures, WebMCP preview tools, sticky nav, and WCAG compliance.
- `swatch`: [`./swatch/EGM.md`](./swatch/EGM.md) — Cross-browser Playwright and axe-core production verifier for `en-swatch` and `#foundations`.
- `test-pipeline`: [`./test-pipeline/EGM.md`](./test-pipeline/EGM.md) — Private runtime/OpenSSL provisioning, toolchain wrapper, Node/type test runners, output routing, `npm pack` receipt parsing, and validation identity/command recording.
- `theme-authoring-pilot`: [`./theme-authoring-pilot/EGM.md`](./theme-authoring-pilot/EGM.md) — Experimental CSS-function/mixin theme authoring compiler, fixture comparator, polling watcher, benchmark, and cross-browser/SSR/hydration verifier.
- `theme-candidates`: [`./theme-candidates/EGM.md`](./theme-candidates/EGM.md) — Canonical 11-theme candidate catalogue, authoring provenance verifier, build-bound v2 review bundle preparer, and cross-browser asset/focus/candidate verifiers.
- `theme-proof`: [`./theme-proof/EGM.md`](./theme-proof/EGM.md) — Full theme regression suite orchestrator across build, customization, Node tests, contrast, probes, and six Playwright suites.
- `typography`: [`./typography/EGM.md`](./typography/EGM.md) — Cross-browser Playwright verifiers for production typography SSR parity and isolated light/shadow DOM typography, `rem` scaling, spacing overrides, and forced-colors behavior.
- `visual-review`: [`./visual-review/EGM.md`](./visual-review/EGM.md) — Visual-review capture matrix planner, Playwright runner, pixel comparator, evidence verifier, portable bundle packager/partitioner, assessment ledger, and declarative state catalogues.
