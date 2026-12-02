# Reference Workflows (`apps/docs/src/workflows`)

## Overview
Groups the six self-contained `@en-reve/docs` reference workflows and their shared framework-agnostic workflow infrastructure (`Result`, `RequestLane`, `FixtureScheduler`, and workflow/service contracts).

## Subdirectories & Boundaries
- `assets`: [./assets/EGM.md](./assets/EGM.md) - Local asset browser workflow with sample/1,000-record catalogs, search/kind filtering, multi-column sorting, grid/list/table layouts, detail preview, and single-flight insertion.
- `chat`: [./chat/EGM.md](./chat/EGM.md) - Contextual creative-control chat workflow with IME-safe draft composition, collaborator scene revisions, and a finite-schema image-opacity adjustment card.
- `selection`: [./selection/EGM.md](./selection/EGM.md) - SSR-safe scrollable form-assignment workflow using `en-combobox` over a frozen 40-project catalog with native `FormData` submission and generation-guarded focus transfer.
- `settings`: [./settings/EGM.md](./settings/EGM.md) - Creative output settings workflow with local/saved/incoming state, simulated persistence/conflict service, command palette/menu catalog, and six guided review scenarios.
- `shared`: [./shared/EGM.md](./shared/EGM.md) - Shared workflow primitives (`Result`, `RequestLane`, `FixtureScheduler`, and `WorkflowController`/`WorkflowModel`/`ServiceContext` contracts).
- `sso`: [./sso/EGM.md](./sso/EGM.md) - Multi-step simulated SSO sign-in workflow with Signal-backed domain model, local fixture service, pure Lit template, and validation/focus management.
