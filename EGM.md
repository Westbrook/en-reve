# En Reve Blueprint

## System Overview
En Reve (`en-reve-workspace`) is a layered design system for creativity and collaboration tools built with Lit custom elements (`en-*`), Signals (`signal-polyfill` / `signal-utils`), token-driven CSS, and server-side rendering / hydration (`@en-reve/*`). Its source tree separates layered runtime packages (`packages/`), the multi-page documentation and reference workflow application (`apps/`), build/generation/qualification utilities (`tooling/`), focused integration and performance probes (`probes/`), isolated cross-framework comparison applications (`showcases/`), and portable agent skills (`skills/`).

## Subdirectories & System Boundaries
- `packages`: [./packages/EGM.md](./packages/EGM.md) - Core layered `@en-reve/*` packages: design tokens and theme compilers (`@en-reve/tokens`), token-driven Lit and portable CSS stylesheets (`@en-reve/styles`), Signal-backed state models, interaction controllers, and templates (`@en-reve/primitives`), `en-*` custom elements with explicit/lazy/scoped registration (`@en-reve/elements`), and per-request DSD SSR and client hydration (`@en-reve/ssr`).
- `apps`: [./apps/EGM.md](./apps/EGM.md) - `@en-reve/docs` multi-page Vite+SSR documentation site, 59-specimen sticker sheet, API reference/examples, theme-review workbench, showcase, conversation demo, and reference workflows (`assets`, `chat`, `selection`, `settings`, `sso`).
- `tooling`: [./tooling/EGM.md](./tooling/EGM.md) - Build-only CSS authoring compiler, CEM/type-snapshot/public-API metadata pipeline, customization coverage verifier, HTML/Lit template minifiers, offline review packager, `gh-pages` publisher, release/changelog diffing, visual-review capture/comparison, integration gates, and private runtime test-pipeline wrappers.
- `probes`: [./probes/EGM.md](./probes/EGM.md) - Focused Playwright, Node, and Python integration, consumer-contract, multi-framework consumption (HTML, React, Vue, Svelte), lazy-delivery, scoped-registry, SSR hydration, `referenceTarget`, and performance qualification suites.
- `showcases`: [./showcases/EGM.md](./showcases/EGM.md) - Isolated comparison applications (`en-reve`, `astryx-react`, `fluent-react`, `fluent-web-components`, `radix-react`, `shadcn-react`, `spectrum-react`, `spectrum-web-components`, `web-awesome`), shared 16-card shells, build/isolation verification tools, performance measurement lab, and standalone dated-report reader.
- `skills`: Portable versioned agent skills distributed with the docs build:
  - `en-reve-accessibility`: [./skills/en-reve-accessibility/SKILL.md](./skills/en-reve-accessibility/SKILL.md) - Semantics, keyboard, focus, preference checks, and manual AT evidence boundaries.
  - `en-reve-app`: [./skills/en-reve-app/SKILL.md](./skills/en-reve-app/SKILL.md) - Consuming application composition, application-owned state, and responsive delivery.
  - `en-reve-component`: [./skills/en-reve-component/SKILL.md](./skills/en-reve-component/SKILL.md) - Authoring components across reusable layers, explicit registration, SSR, and public contracts.
  - `en-reve-consume`: [./skills/en-reve-consume/SKILL.md](./skills/en-reve-consume/SKILL.md) - Consumer component discovery, explicit registration, forms, events, SSR, and verification.
  - `en-reve-document`: [./skills/en-reve-document/SKILL.md](./skills/en-reve-document/SKILL.md) - Documentation and executable example authoring without duplicating the API catalog.
  - `en-reve-test`: [./skills/en-reve-test/SKILL.md](./skills/en-reve-test/SKILL.md) - Functional behavior and reproducible qualification through existing runners.
  - `en-reve-theme`: [./skills/en-reve-theme/SKILL.md](./skills/en-reve-theme/SKILL.md) - Token/group/instance boundaries, full/partial theme scopes, and candidate review.

## Global Invariants
- `[packages/elements/src/catalog.ts:registerAll]` / `[packages/elements/src/element-scope.ts:createElementScope]` — Custom element registration is strictly explicit: class, definition, catalog, and main-barrel imports register nothing; generated-child dependencies are declared once in component definitions while authored children remain separately registered.
- `[packages/primitives/src/interactions/events.ts:dispatchChange]` — Transactional semantic updates dispatch synchronous cancelable change events with reversible staging/rollback (`'unchanged'` when `Object.is(previous, proposed)`), while authoritative property writes remain silent.
- `[packages/primitives/src/interactions/editing-controller.ts:EditingController]` — `EditingController` owns live native input values, preserving user drafts, IME composition, selection, focus, and pre-upgrade edits without competing Lit `.value` bindings.
- `[packages/ssr/src/index.ts:renderRequest]` / `[packages/ssr/src/client.ts:createHydrationIsland]` — SSR rendering keeps request data instance-local (never in mutable module-level Signals), installs DOM shims only on explicit SSR entry points, and preserves matching initial server/client snapshots during hydration.
- `[packages/tokens/src/graph.ts:resolveTokens]` / `[packages/styles/scripts/author-css.mjs:authorCSS]` — Full themes reset optional component pins while partial overrides preserve unspecified pins; authored CSS under `packages/styles/src/css/` is compiled into Lit adapters and portable CSS rather than hand-edited in generated outputs.
- `[tooling/metadata/public-graph.ts:verifyPublicGraph]` / `[tooling/customization/verify.mjs:inspectCoverage]` — Public API changes stay synchronized across Custom Elements Manifest (`custom-elements.json`), prepared TypeScript snapshots, public API graph, and documented CSS Parts / `--en-*` customization contracts.
- `[showcases/tools/isolation-plugin.mjs:isolation]` — Isolated comparison showcases under `showcases/` enforce package-local `node_modules` resolution and must not import root workspace packages.
- `[probes/server.mjs:ssrMiddleware]` / `[apps/docs/vite.config.ts:build.rolldownOptions.output.strictExecutionOrder]` — SSR inline snapshot JSON escapes `'<'` as `'\u003c'`, and multi-page docs builds enforce `strictExecutionOrder: true` so Lit hydration hooks install before `LitElement` evaluates.

## Global Side Effects
- `[packages/tokens/scripts/generate.mjs:defaultCSSValues]` / `[packages/styles/scripts/author-css.mjs:authorCSS]` / `[packages/styles/scripts/export-css.mjs:families]` — Writes generated CSS custom properties, Lit `CSSResult` adapters (`packages/styles/src/generated/`), and portable CSS artifacts to disk during package builds.
- `[tooling/metadata/generate-elements.ts:main]` / `[tooling/metadata/prepared-types.ts:writeTypeSnapshot]` / `[tooling/metadata/public-graph.ts:main]` — Generates and validates CEM manifests, receipts, type snapshots, and public API graphs under `apps/docs/public/`.
- `[apps/docs/vite.config.ts:prepareDocs]` — Populates generated docs inputs (`apps/docs/src/generated/`, `apps/docs/public/styles/`, `apps/docs/public/guides/`) and emits static multi-page HTML/JS/CSS bundles to `dist/` (or `EN_DOCS_OUTPUT`).
- `[tooling/publishing/publish-github-build.py:publish]` — Publishes verified static docs builds and `/en-reve/performance/` reader artifacts to `gh-pages` via fast-forward-only Git pushes with build/source provenance.
- `[tooling/test-pipeline/with-toolchain.sh:PATH]` / `[tooling/integration-gates/run.mjs:main]` — Selects the private project toolchain, spawns loopback HTTP/Vite servers and Chromium/Firefox/WebKit Playwright browsers, coordinates cooperative resource locks, and writes verification evidence to fresh `EN_EXECUTION_OUTPUT` directories.

## System Verification
- Build all workspaces and metadata: `npm run build`
- Fast semantic/compiler/tooling check: `npm run test:fast`
- Broad correctness union: `npm run test:union` (inspect plan without running: `npm run test:plan`)
- Focused root gates: `npm run test:tokens`, `npm run test:tooling`, `npm run test:api`, `npm run test:theme`, `npm run test:probes`, `npm run test:release`
