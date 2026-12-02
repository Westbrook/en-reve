# Scoped-Registry Follow-Up Task #6: Inactive Panels & Collections — Closeout Decision Record

- **Task:** #6 — Evaluate deferred inactive panels and collection internals ([kickoffs](scoped-registry-followup-kickoffs.md#6-evaluate-deferred-inactive-panels-and-collection-internals))
- **Recorded HEAD:** `abc04cc93a4083f43702fb0b4a41b3b0b2d9e989`
- **Decision:** **No-go / Reject deferred authored panel/collection bodies and reject pagination chooser construction opt-in; retain existing explicit windowing/pagination APIs and eager authored DOM.**
- **Runtime changes:** None. No new timing campaign was executed; this closeout reconciles current definitions and backlog constraints against the frozen audits and C0 measurements in [plans/lazy-delivery/](lazy-delivery/README.md).

## Source-verified component & inventory audit

Verified at `abc04cc93a4083f43702fb0b4a41b3b0b2d9e989` and reconciled against Stage D ([`range-content.md`](lazy-delivery/range-content.md)):

- **`en-pagination`** ([`packages/elements/src/definitions/pagination.ts`](../packages/elements/src/definitions/pagination.ts)): declares no generated custom-element dependencies; renders native popover and jump-input controls directly.
- **Authored panel & collection bodies** (20 tags / 25 content features in [`range-content.md`](lazy-delivery/range-content.md)):
  - `en-tabs`, `en-tab-panel`, `en-accordion-item`, `en-navigation`, `en-navigation-group`, `en-table`, `en-split-view`, `en-presence-group`: **rejected-with-evidence** — consumer-authored light-DOM nodes, fragment IDs, labels, links, and native disclosure/table semantics remain mounted.
  - `en-data-table`, `en-tree`, `en-carousel`, `en-activity-feed`: **already-conditional** — explicit `all` / `paginated` / `virtual` data-windowing APIs already bound rendering; authored descendants stay mounted.
  - Minor generated internal splits (`en-tree` 7-node idle Move status, `en-carousel` 19-node rotation control, `en-activity-feed` 38-node hidden button): **rejected-with-evidence** — below meaningful thresholds or required for active-operation/autoplay stop-start access.
  - `en-tab`, `en-splitter`, `en-presence`, active `en-validation-summary`: **essential-eager**; `en-accordion`: **not-applicable**.

## Frozen measurement evidence — Pagination chooser

From [`pagination.md`](lazy-delivery/pagination.md), [`family-census-results.md`](lazy-delivery/family-census-results.md), and [`measured-rejections.md`](lazy-delivery/measured-rejections.md) (C0 candidate `0aa7a3057d993cee04f5c0f49b5ba482945b8ed7` vs accepted reference `fba5ec19b58606cf1776df44862a38a3898f4c72`, preserved at E0 `be9cd5068dbfb9dfc9028b6efe3c943955a97464`):

- **Reference census (`fba5ec19`):** `/api-examples/pagination.html?progress-report` has 8 pagers (7 known-total + 1 unknown-total without chooser). Upper bound across 7 known-total pagers: 35 elements / 168 nodes (22-node `.en-pagination__jump` wrapper, 20 conservative net nodes per opted-in pager). `#api-pagination-slotted` (20/215 = 9.30% < 10%) remained eager; 6 opted-in pagers targeted ~120 nodes (~5.71% of route).
- **C0 observed DOM vs. request gate (`0aa7a305` vs `fba5ec19`):**
  - Observed DOM thresholds **passed**: **115 fewer route nodes** and **20 fewer primary-host nodes**.
  - Request gate **failed across all 14 configuration/input pairs**: **+1 entry request and +2 settled requests**, exceeding the **0** ceiling for both. Same-candidate eager rollback had the same +1 entry / +2 settled request overhead.
- **Disposition:** Pagination construction opt-in rejected; full timing and retention were not acquired after the necessary request-gate failure. Current source retains the eager native chooser, `EditingController`/drafts, and the independent missed-toggle first-hydration recovery.

## Discoverability, SSR, and virtual-table constraints

From [`range-content.md`](lazy-delivery/range-content.md), [`plans/component-follow-up-backlog.md`](component-follow-up-backlog.md), and [`plans/table-followup.md`](table-followup.md):

1. **Find-in-page:** Promised authored text must be discoverable by browser Find and revealed coherently across nested hidden ancestors without synthetic search events or marker-only proxies. Historical `window.find` did not discover inactive tabs/disclosures or inert `<template>` content; offscreen carousel behavior differed by engine; native browser Find UI was not tested.
2. **Deep links / hash navigation:** Target IDs must remain connected; inert template targets are absent from document lookup. Current `en-tabs` forcibly reconciles Boolean `hidden`, and `en-tree` rejects `until-found`.
3. **Print:** Promised reading content must exist before print; window indices and print CSS cannot reconstruct omitted text. Actual native print was unperformed.
4. **No-JS / SSR:** Server-authored text, native `<details>`/`<a>` interactions, and stable IDs must survive blocked/failed JS and hydration; no scoped lazy hydration proof exists for omitted authored bodies.
5. **Virtual-table `TABLE-3` constraint:** **TABLE-3** (known VoiceOver row-skipping/reversal traversal investigation on windowed/virtual tables, tracked in [`component-follow-up-backlog.md`](component-follow-up-backlog.md#L148-L158) and [`table-followup.md`](table-followup.md#L38-L52)) remains **open** as an independent manual acceptance constraint. Automated ARIA snapshots do not close `TABLE-3`, and no lazy collection policy may silently mark it resolved or remove the paginated reading alternative.

## Comparability and manual-review boundaries

- **Historical comparability:** C0 pagination results (`0aa7a305` vs `fba5ec19`; 42 n1 qualification rows belonging to the 84-case combobox/pagination qualification) and inherited panels/collections screening (`5cd7288d466264f993145a38911c3c87078c8901`, source `88427581d6aecd6e567c9bf6c3dec729b0822898`, 57 automated checks, 0 failures) are distinct historical records, not pooled with Phase 0–6 workloads or relabeled as qualification of current `HEAD`.
- **Automated vs. manual review:** Automated DOM/ARIA/focus checks do not establish native Find UI, native Print, physical-device, or spoken screen-reader (VoiceOver/NVDA/JAWS) acceptance. `TABLE-3` and related row/choice-label feedback remain open.

## Recommendation & reopening criteria

Close Task #6 with a **no-go / retain-current** disposition. Do not add blanket virtualization, offscreen unloading, or authored-body omission. Reopen only if a separately scoped proposal defines a browser-verified Find/hash/print/no-JS discovery contract, respects `TABLE-3` with real assistive-technology review, and passes predeclared matched packaging, request, timing (n ≥ 30 per cell), and 5×100-cycle retention gates.
