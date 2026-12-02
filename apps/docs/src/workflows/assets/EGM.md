# Assets Workflow (`apps/docs/src/workflows/assets`)

## Overview
Local asset browser reference workflow for `@en-reve/docs` supporting 9-record sample and 1,000-record deterministic catalogs, search and kind filtering, multi-column sorting, grid/list/table layouts with windowed or paginated `TableModel` delivery, single-asset radio selection, focus-restoring detail preview, and simulated single-flight asset insertion.

## Interface
- `[index.ts:createAssetsWorkflow]` — `(opts: WorkflowOptions) => { render: () => TemplateResult; reset: () => void; dispose: () => void }` workflow controller factory.
- `[index.ts:assetsStyles]` — Re-exported Lit `CSSResult` stylesheet from `[styles.ts:assetsStyles]`.
- `[model.ts:AssetKind]` — Union type `'icon' | 'document'`.
- `[model.ts:AssetLayout]` — Union type `'grid' | 'list' | 'table'`.
- `[model.ts:AssetSortField]` — Union type `'name' | 'type' | 'modified'`.
- `[model.ts:AssetSort]` — Sort descriptor `'original' | '${AssetSortField}-${'ascending' | 'descending'}'`.
- `[model.ts:assetSortChoices]` — Readonly `{ value: AssetSort; label: string }[]` sort option descriptors.
- `[model.ts:AssetFilter]` — Filter union `'all' | AssetKind`.
- `[model.ts:AssetDelivery]` — Table delivery mode `'windowed' | 'paginated'`.
- `[model.ts:Asset]` — Asset record contract (`id`, `name`, `kind`, `description`, `format`, `modified`, optional `icon` and `excerpt`).
- `[model.ts:assets]` — Bundled 9-record `readonly Asset[]` fixture catalog.
- `[model.ts:largeAssets]` — `() => readonly Asset[]` deterministic 1,000-record catalog builder.
- `[model.ts:AssetReceipt]` — Insertion receipt contract `{ sequence: number; assetId: string; name: string }`.
- `[model.ts:AssetsState]` — Workflow state contract (`records`, `catalog`, `delivery`, `query`, `filter`, `layout`, `sort`, `selectedId`, `previewId`, `pending`, `receipt`, `status`).
- `[model.ts:createAssetsState]` — `() => AssetsState` pure initial state factory.
- `[model.ts:visibleAssets]` — `(state) => readonly Asset[]` query/kind filter and deterministic tie-breaking sorter.
- `[service.ts:createAssetService]` — `() => { insert(asset: Asset, context: ServiceContext): Promise<AssetReceipt>; reset(): void; dispose(): void }` local simulated insertion service.
- `[styles.ts:assetsStyles]` — Lit `CSSResult` stylesheet for the asset browser workflow.
- `[table.ts:assetColumnDefinitions]` — `readonly TableColumnDefinition<Asset>[]` base column definitions.
- `[table.ts:assetColumns]` — `(state: AssetsState, actions: AssetsActions) => TableColumn<Asset>[]` interactive column builder.
- `[template.ts:AssetField]` — `HTMLElement` contract with mutable `value: string`.
- `[template.ts:AssetsRefs]` — Template element ref bag (`root`, `search`, `collectionHeading`).
- `[template.ts:AssetsActions]` — Action callback contract consumed by the workflow template.
- `[template.ts:assetsTemplate]` — `(state, refs, actions, table, columns, uploadReset) => TemplateResult` Lit view renderer.

## Invariants
- `[index.ts:createAssetsWorkflow]` — Construction is pure and allocates state, `TableModel`, request lane, and fixture service without timers, DOM reads, or focus mutations prior to render/connect.
- `[index.ts:createAssetsWorkflow]` — `insert()` enforces single-flight execution (`!lane.pending`), requires `selectedId` to resolve in `state.records`, and checks `request.isCurrent()` after awaiting `service.insert()` so canceled or reset requests never emit late receipts.
- `[index.ts:createAssetsWorkflow]` — `dispose()` marks the workflow disposed so subsequent `update()`, `reset()`, `insert()`, microtask continuations, and action callbacks become no-ops.
- `[index.ts:createAssetsWorkflow]` `[model.ts:largeAssets]` — `selectedId` and `previewId` hold at most one stable record ID verified against `state.records`; `largeAssets()` preserves the 9 sample IDs ahead of generated `study-0010`..`study-1000` records, and `updateSelected` mutates `description`/`modified` without changing `id` or `selectedId`.
- `[index.ts:createAssetsWorkflow]` `[model.ts:visibleAssets]` — `syncTable` sets `TableModel` mode to `'all'` for `'sample'`, `state.delivery` for large `'table'` layout, and `'paginated'` for large `'grid'`/`'list'` layouts; `visibleAssets` matches whitespace-tokenized lowercase terms across `name`/`description`/`format` and breaks sort ties by `name` then `id`.
- `[index.ts:createAssetsWorkflow]` — `actions.connect` adopts a hydrated `:checked` radio input at most once when `selectedId` is empty, and microtask focus restoration (`collectionUpdated`, `previewHeading`) runs only when the target is connected, visible (`getClientRects().length > 0`), not inside `[hidden]`/`[inert]`, and enabled.
- `[model.ts:assets]` `[service.ts:createAssetService]` — Fixture records contain only local SVG symbol names and plain-text excerpts, and `createAssetService` resolves after a local 750ms timer with monotonic sequence numbers resettable to `0`.

## Side Effects
- `[index.ts:createAssetsWorkflow]` — Invokes `WorkflowOptions.requestUpdate()` on state changes and registers/removes `TableController` (and `tableController.virtual`) on the nearest `en-workflows-app` or shadow-root `LitElement` host.
- `[index.ts:createAssetsWorkflow]` — Mutates live DOM controls and focus (`input[type="radio"][name="asset"].checked`, `refs.search.value.value` on `reset`/`clearFilters`/`showSelected`, `activeElement`, `getClientRects()`, and `.focus()` on triggers and headings).
- `[index.ts:createAssetsWorkflow]` `[service.ts:createAssetService]` — Schedules `queueMicrotask` callbacks for focus/hydration synchronization and 750ms delayed timers via `createFixtureScheduler`.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
