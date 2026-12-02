# probes

## Overview
Root Playwright configuration and Vite MPA server with Lit SSR middleware for ordinary SSR and hydration probes, plus focused integration, consumer-contract, framework-consumption, lazy-delivery, scoped-registry, SSR, and performance probe suites.

## Interface
- Default Playwright config targeting `./tests` across `chromium`, `firefox`, and `webkit` against `http://127.0.0.1:4179` `[playwright.config.ts:defineConfig]`
- Vite MPA server with `probe-ssr` middleware handling `/ssr?` requests (`count` and `label` query params) and exposing `window.hydrateProbe` on rendered pages `[server.mjs:ssrMiddleware]`
- Subdirectory [activation-library](./activation-library/EGM.md): Packed browser probe for `@en-reve/elements` activation boundaries on two `en-command-palette` surfaces
- Subdirectory [activation-registry](./activation-registry/EGM.md): Packed scoped-registry activation probe, consumer type check, and Chromium timing/retention campaign
- Subdirectory [api-collections](./api-collections/EGM.md): Type-only consumer contract verification for collection component properties, modes, and events
- Subdirectory [api-contracts](./api-contracts/EGM.md): Vite-served browser fixture registering all `@en-reve/elements` catalog definitions for cross-browser API contract specs
- Subdirectory [api-events](./api-events/EGM.md): Type-level event listener contract verification and Vite-backed Playwright harness for `events.spec.ts`
- Subdirectory [api-forms](./api-forms/EGM.md): Vite dev server and Playwright config for form API specs
- Subdirectory [api-localization](./api-localization/EGM.md): Type-level localization message contract checks and Vite-backed Playwright harness
- Subdirectory [api-outcomes](./api-outcomes/EGM.md): Type-level verification of synchronous `ChangeOutcome` return types, readonly editor payloads, and Playwright harness
- Subdirectory [api-transactions](./api-transactions/EGM.md): Vite dev server and Playwright config for transactional change specs
- Subdirectory [breadcrumbs-ssr-adapter](./breadcrumbs-ssr-adapter/EGM.md): End-to-end SSR, hydration, streaming, and minified-build probe for `createBreadcrumbsSsrAdapter`
- Subdirectory [calendar-recipes](./calendar-recipes/EGM.md): Packed consumer probe composing calendar primitives and styles without `@en-reve/elements`
- Subdirectory [choice-overlay-recipes](./choice-overlay-recipes/EGM.md): Packed consumer probe composing choice, combo, command, and overlay primitives and styles without `@en-reve/elements`
- Subdirectory [collection-recipes](./collection-recipes/EGM.md): Packed SSR and browser probe for virtual-collection table and document-scroll demos
- Subdirectory [collection-style-recipes](./collection-style-recipes/EGM.md): Packed consumer probe composing table, pagination, and carousel primitives and styles without `@en-reve/elements`
- Subdirectory [color-recipes](./color-recipes/EGM.md): Packed consumer probe exercising `@en-reve/styles` color-family exports in Lit and portable CSS modes
- Subdirectory [component-patterns](./component-patterns/EGM.md): Playwright configurations and Vite servers for gallery, CSS Parts, and transactional component-pattern specs
- Subdirectory [composable-editor](./composable-editor/EGM.md): Experimental structured token-document model, `probe-editor` element, Vite dev server, and Playwright configs
- Subdirectory [consumer-contracts](./consumer-contracts/EGM.md): Packed-tarball consumer contract probe for public APIs, esbuild closures, and SSR request isolation
- Subdirectory [context-protocol](./context-protocol/EGM.md): Context protocol type-contract checks and SSR/hydration probe for `en-tree`/`en-tree-item`
- Subdirectory [date-picker-performance](./date-picker-performance/EGM.md): Phase 6 date-picker performance, deferred-loading, lifecycle, SSR, and archival qualification harness
- Subdirectory [document-scroll](./document-scroll/EGM.md): Playwright configuration for document-scroll desktop and mobile browser tests
- Subdirectory [editor-collaboration-recipes](./editor-collaboration-recipes/EGM.md): Packed-tarball consumer probe for editor, chat, rich-text, and collaboration primitives and styles
- Subdirectory [form-recipes](./form-recipes/EGM.md): Packed-tarball consumer probe for form navigation, validation, and file-upload primitives and styles
- Subdirectory [framework-consumption](./framework-consumption/EGM.md): Multi-framework (HTML, React 18/19, Vue 2/3, Svelte 4/5) packed-tarball consumer build, SSR island hydration, and Playwright suite
- Subdirectory [helper-recipes](./helper-recipes/EGM.md): Packed-tarball consumer probe for `@en-reve/primitives` static-styles, optional-slot, and scroll helpers
- Subdirectory [large-collections](./large-collections/EGM.md): TypeScript consumer type-contract probe for `EnActivityFeed` and `EnCarousel`
- Subdirectory [lazy-delivery](./lazy-delivery/EGM.md): Packed-tarball lazy delivery and SSR delivery-identity agreement probe
- Subdirectory [lazy-delivery-color](./lazy-delivery-color/EGM.md): Full lazy-delivery color-picker performance, retention, and paired-block bootstrap analysis suite
- Subdirectory [lazy-delivery-editor](./lazy-delivery-editor/EGM.md): Lazy-delivery contextual toolbar probe for `en-rich-text-editor` and `en-editor-toolbar`
- Subdirectory [lazy-delivery-families](./lazy-delivery-families/EGM.md): Matched actual-route lazy-delivery performance, census, retention, SSR, and report suite for `media`, `combobox`, `command`, and `pagination`
- Subdirectory [lazy-delivery-pagination](./lazy-delivery-pagination/EGM.md): Packed-package correctness, scoped/global registration, and SSR hydration probe for `en-pagination`
- Subdirectory [lazy-delivery-performance](./lazy-delivery-performance/EGM.md): End-to-end sealed performance evidence pipeline for En Reve lazy-delivery evaluation
- Subdirectory [lazy-delivery-reports](./lazy-delivery-reports/EGM.md): Python descriptive scenario-index and static HTML wave-report generators for lazy-delivery evidence
- Subdirectory [lazy-registry](./lazy-registry/EGM.md): Packed-package lazy vs. eager custom-element registration probe and campaign for the settings workflow
- Subdirectory [native-browser-products](./native-browser-products/EGM.md): macOS native Firefox (WebDriver BiDi) and Safari (`safaridriver`) qualification probes
- Subdirectory [native-recipes](./native-recipes/EGM.md): Isolated packed-consumer probe for content and navigation SSR/CSS recipes
- Subdirectory [notification-recipes](./notification-recipes/EGM.md): Isolated packed-consumer probe for notification, toast, alert, badge, progress, and loading recipes
- Subdirectory [performance-review](./performance-review/EGM.md): Local Chromium diagnostic probe measuring `dist/` asset sizes, DSD deduplication, hydration timings, and CLI summarizer
- Subdirectory [presentation-recipes](./presentation-recipes/EGM.md): Isolated packed-consumer probe for presentation templates, bar chart models, and native styles
- Subdirectory [production-registry](./production-registry/EGM.md): End-to-end Phase 0–3 production Vite SSR settings workflow reconstruction, benchmarking, and freezing harness
- Subdirectory [projection-recipes](./projection-recipes/EGM.md): Isolated packed-consumer probe for breadcrumbs projection, slotted navigation, and selection children controllers
- Subdirectory [reference-target](./reference-target/EGM.md): Cross-browser probe evaluating native and polyfilled `ShadowRoot` `referenceTarget`, `OwnedLabels`, and SSR islands
- Subdirectory [registry-diagnostics](./registry-diagnostics/EGM.md): Self-contained qualification harness, pull-based registry diagnostic observer, build-proof bundler, and lock coordinator
- Subdirectory [reusable-layers](./reusable-layers/EGM.md): Packed-consumer probe verifying lower-layer `@en-reve/{primitives,styles,tokens}` composition without `@en-reve/elements`
- Subdirectory [rich-ranges](./rich-ranges/EGM.md): Type-contract and Playwright browser probe for rich document ranges, decorations, replacements, and extensions
- Subdirectory [scoped-hydration](./scoped-hydration/EGM.md): SSR rendering, chunk-splitting, streaming server, and Playwright probe for scoped and global hydration islands
- Subdirectory [scoped-registry](./scoped-registry/EGM.md): Scoped custom element registry fixtures, packed-consumer builder, Vite server, and Playwright configs
- Subdirectory [state-recipes](./state-recipes/EGM.md): Packed-consumer probe composing query, collection, interval, overflow, draft, and lazy registration primitives
- Subdirectory [tree-recipes](./tree-recipes/EGM.md): Packed-consumer probe composing tree data, selection, lazy branch loading, and reordering primitives

## Invariants
- Playwright runs with `forbidOnly: true`, `fullyParallel: true`, and `reuseExistingServer: false` `[playwright.config.ts:defineConfig]`
- Vite server binds `127.0.0.1:4179` with `strictPort: true` `[server.mjs:vite]`
- Serialized snapshot JSON escapes `'<'` as `'\u003c'` before inline script embedding `[server.mjs:ssrMiddleware]`

## Side Effects
- Installs the global Lit SSR DOM shim on module import (`@lit-labs/ssr/lib/install-global-dom-shim.js`) `[server.mjs:install-global-dom-shim.js]`
- Starts a Vite HTTP server rooted at `probes` on `127.0.0.1:4179` `[server.mjs:vite]`

## Verification
- Run: `npm run test:probes`
