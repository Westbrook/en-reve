# Breadcrumbs

## Overview
Implements `EnBreadcrumbs` (`en-breadcrumbs`), a manual-slot-assignment breadcrumb landmark delegating light-DOM projection and template rendering to `BreadcrumbsProjectionController` and `breadcrumbsTemplate`.

## Interface
- `[index.ts:EnBreadcrumbs]` Re-exports `EnBreadcrumbs`.
- `[element.ts:EnBreadcrumbs]` Custom element class (`en-breadcrumbs`, extends `EnElement`) with `shadowRootOptions { mode: 'open', slotAssignment: 'manual' }` and property `label` (`string`, `useDefault: true`, default `'Breadcrumbs'`).
- `[element.ts:HTMLElementTagNameMap]` Declares global tag mapping `'en-breadcrumbs': EnBreadcrumbs`.

## Invariants
- `[element.ts:EnBreadcrumbs.shadowRootOptions]` Shadow root is fixed to `mode: 'open'` with `slotAssignment: 'manual'` for controlled projection.

## Side Effects
- `[element.ts:EnBreadcrumbs.#projection]` Registers a `BreadcrumbsProjectionController` reactive controller on the host instance.

## Verification
- Run: `npm run test:fast`
