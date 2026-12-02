# API Reference (`apps/docs/src/api-reference`)

## Overview
Implements the `@en-reve/docs` API Reference application (`<en-api-reference-app>`), Custom Elements Manifest normalization and search helpers, parent-side live-demo iframe and scalar property-editor controllers, and 18 component-family consumption guide templates.

## Interface
- `[app.ts:APIReferenceApp]` — Light-DOM `LitElement` page component (`<en-api-reference-app>`) exposing `previewCSS`, `followInitialAnchor()`, `connectedCallback()`, `disconnectedCallback()`, and `render()`.
- `[demo-controller.ts:APILiveDemoController]` — `ReactiveController` coordinating same-origin `/api-examples/<id>.html` demo iframes (`hostConnected()`, `hostDisconnected()`, `hostUpdated()`, `render(example, componentTag)`).
- `[element-controls.ts:APIElementControlsController]` — Parent-side scalar property editor controller (`operation(tag)`, `reset(tag)`, `receive(tag, raw)`, `render(tag)`).
- `[model.ts:APIItem]` — Normalized manifest member row (`name`, `type`, `default`, `description`, `notes`, `inheritedFrom`).
- `[model.ts:sectionNames]` — Readonly map of API section keys (`attributes`, `properties`, `methods`, `events`, `slots`, `cssParts`, `cssProperties`) to display titles.
- `[model.ts:APISection]` — Section key union `keyof typeof sectionNames`.
- `[model.ts:APIComponent]` — Normalized component descriptor (`tagName`, `className`, `description`, `source`, `classImport`, `definitionImport`, `example`, `sections`).
- `[model.ts:APIReferenceData]` — Top-level reference payload (`schemaVersion: 1`, `packageName`, `packageVersion`, `manifestDigest`, `manifestSchemaVersion`, `components`, optional `typeSnapshotDigest` and `publicTypes`).
- `[model.ts:VerifiedEntry]` — Verified manifest entry input contract (`tagName`, `className`, `classImport`, `definitionImport`, optional `example`).
- `[model.ts:normalizeAPIReference]` — `(input) => APIReferenceData` deterministic Custom Elements Manifest normalizer.
- `[model.ts:filterComponents]` — `(components: APIComponent[], query: string) => APIComponent[]` pure search filter.
- `[calendar.ts:calendarReference]` — Lit consumption guide for `en-calendar`, `en-date-picker`, and `en-time-field`.
- `[carousel.ts:carouselReference]` — Lit consumption guide for `en-carousel` and `en-carousel-slide`.
- `[chat.ts:chatReference]` — Lit consumption guide for `en-chat-message`, `en-chat-composer`, `en-token-editor`, and `en-editor-trigger`.
- `[color-picker.ts:colorPickerReference]` — Lit consumption guide for `en-color-picker`, `en-color-slider`, `en-color-plane`, and `en-color-wheel`.
- `[content-recipes.ts:contentRecipesReference]` — Lit consumption guide and lazy `/api-examples/content-recipes.html` demo frame for layout/content templates.
- `[descriptions.ts:descriptionReference]` — Lit consumption guide for `description` property usage.
- `[file-upload.ts:fileUploadReference]` — Lit consumption guide for `en-file-upload`.
- `[form-navigation.ts:formNavigationReference]` — Lit consumption guide for `en-progress-step`, `en-progress-steps`, and `en-validation-summary`.
- `[navigation.ts:navigationReference]` — Lit consumption guide for `en-navigation` and `en-navigation-group`.
- `[pagination.ts:paginationReference]` — Lit consumption guide for `en-pagination`.
- `[presence-activity.ts:presenceActivityReference]` — Lit consumption guide for `en-presence`, `en-presence-group`, `en-activity-item`, and `en-activity-feed`.
- `[rich-text.ts:richTextReference]` — Lit consumption guide for `en-rich-text-editor` and `en-editor-toolbar`.
- `[split-view.ts:splitViewReference]` — Lit consumption guide for `en-split-view` and `en-splitter`.
- `[table-composition.ts:tableCompositionReference]` — Lit consumption guide for `en-table` and `en-data-table`.
- `[toast.ts:toastReference]` — Lit consumption guide for `en-toast` and `en-toast-region`.
- `[toolbar.ts:toolbarReference]` — Lit consumption guide for `en-toolbar`.
- `[tooltip.ts:tooltipReference]` — Lit consumption guide for `en-tooltip`.
- `[tree.ts:treeReference]` — Lit consumption guide for `en-tree` and `en-tree-item`.

## Invariants
- `[model.ts:normalizeAPIReference]` — Throws if any `VerifiedEntry` does not match a single declaration in `input.manifest.modules`; omits `private`, `protected`, `#`-prefixed, `static`, and lifecycle members, preserves missing metadata as `null`, and sorts rows and components in `'en'` locale under `schemaVersion: 1`.
- `[model.ts:filterComponents]` — Performs pure lowercase `'en'` term-conjunction matching over `tagName`, `className`, `description`, and section item `name` values without mutating selection state.
- `[app.ts:APIReferenceApp]` — Preserves a matching SSR/client initial snapshot (`selected = reference.components[0]?.tagName ?? ''`, `query = ''`, `flagged = false`), hydrates light DOM once when `data-ssr` is present, and defers `location.search` (`?component`, `?progress-report`) parsing to `connect()` after `firstUpdated()`.
- `[app.ts:APIReferenceApp]` — Accepts only known `reference.components` tag names in `choose()`/`readLocation()`, keeps filtered-out active selections selectable in `<en-select>`, preserves `?progress-report` in `href()`, and sets `.api-table-scroll` `tabIndex` to `0` iff `scrollWidth > clientWidth + 1`.
- `[main.ts:app]` — Awaits `while (!(await app.updateComplete))` so post-hydration `readLocation()` updates finish before `app.followInitialAnchor()`.
- `[demo-controller.ts:APILiveDemoController]` — Accepts iframe `message` events only when `event.origin === host.ownerDocument.location.origin`, `version === API_EXAMPLE_VERSION`, `frame.contentWindow === event.source`, `frame.dataset.exampleId === message.caseId`, and `frame.contentDocument.documentElement.dataset.enApiExampleDocument === message.documentId`; correlates `'en-api-example-ready'` against `requestId`, `componentTag`, `controlRevision`, `mode`, `density`, and `resetRevision`.
- `[element-controls.ts:APIElementControlsController]` — Validates incoming `APIControlsSnapshot` payloads, preserves uncommitted `state.dirty` drafts across snapshot updates, blocks submission while `!state.available` or IME composition is active, and validates edits with `acceptsControlValue(control, value)`.

## Side Effects
- `[main.ts:app]` — Imports `@lit-labs/ssr-client/lit-element-hydrate-support.js`, registers 7 `@en-reve/elements/define/*` elements, defines `en-api-reference-app`, queries `document.querySelector('en-api-reference-app')`, awaits `updateComplete`, and calls `followInitialAnchor()`.
- `[app.ts:APIReferenceApp]` — Hydrates `[data-ssr]` light DOM, listens to `window` `'popstate'`, observes host resize via `ResizeObserver`, mutates `.api-table-scroll` `tabIndex`, attaches `attachAnchorNavigation`, calls `history.replaceState` on component selection, and lazy-loads `'microlighter'` to populate `CSS.highlights`.
- `[demo-controller.ts:APILiveDemoController]` — Subscribes to `window` `'message'` events, posts `'en-api-example-connect'` and `'en-api-example-configure'` messages to `.api-demo-frame` iframes, toggles `data-example-ready`, and resets navigated/errored `frame.src` URLs.
- `[element-controls.ts:APIElementControlsController]` — Prevents default form/checkbox/Enter events, updates `<en-checkbox>.checked`, calls `form.requestSubmit()`, and dispatches property operations via parent callbacks.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
