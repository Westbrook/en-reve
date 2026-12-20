---
name: en-reve-component
description: Implement or extend an En Reve library component and its reusable layers, registration, public API and delivery contracts. Use for library authoring, not ordinary application composition with existing components.
---

# Write an En Reve component

## Responsibility

Own: Implementation, reusable layers, definitions and public contracts.

Application integration belongs to `en-reve-consume`; workflow orchestration to `en-reve-app`; theme design to `en-reve-theme`. Use testing/documentation skills only for the corresponding requested work.

Load another skill only when that separate responsibility is needed for the user's request. References provide contracts; they are not an instruction to execute another entire workflow.

Locate the En Reve source checkout and read its `AGENTS.md`, the nearest component README, and the relevant package contract. Preserve unrelated working changes and authored/generated boundaries.

## Establish the actual public contract

Identify the user outcome, native semantic owner, state ownership, slot content, label/description behavior, keyboard flow and application responsibilities. Compare the nearest existing family and its CEM/public graph before adding a new attribute, event, Part or controller. Native semantic recipes may be better than a new custom element for tables, headings and document content.

Place token rules in `packages/tokens`, shared styles in `packages/styles`, pure state/interactions/templates in `packages/primitives`, custom elements in `packages/elements`, rendering/adoption in `packages/ssr`, and examples in `apps/docs`. Extract shared code only when it expresses the same contract.

## Implement without breaking delivery

- Keep class, definition, catalog and barrel imports side-effect free. Add one canonical definition (`packages/elements/src/definitions/<name>.ts`), explicit `define/<name>.ts`, catalog/barrel exports, and a `tooling/metadata/delivery-inventory.json` entry. Authored children keep independent registration. Consult `packages/elements/README.md` and `SCOPED-REGISTRIES.md` before changing registry behavior.
- Follow synchronous `dispatchChange` transactions: tentative state is observable during dispatch; cancellation rolls back only still-owned staging; equal authoritative writes and accepted nested transactions supersede rollback; programmatic writes stay silent (`packages/primitives/README.md`).
- Let `EditingController` own live native input values. Avoid competing Lit `.value` bindings; preserve composition, selection, native reset/restoration and pre-upgrade drafts.
- Keep server state request-local and pure imports free of DOM setup (`packages/ssr/README.md`).
- Expose deliberate CSS Parts, slots and optional `--en-*` overrides. Edit `packages/styles/src/css/` for styles listed in `packages/styles/css-authoring.json`, then rebuild. Preserve `@media (hover: hover)` gating, `:focus-visible`, target floors, forced colors, and explicit `size="inherit"`.
- Clean up observers, controllers, and listeners at lifecycle boundaries and support reconnection without duplicate delivery.

## Verify the public surface

Run the deterministic surface check for any new or modified canonical tag:

```sh
node ./scripts/check-component-surface.mjs <en-tag> [--root <path>] [--json]
```

Then verify metadata freshness before regenerating (`tooling/metadata/README.md`), regenerate with `npm run metadata`, and stage `custom-elements.json` together with `custom-elements.json.receipt.json` (plus `public-api.json`, `public-types.json`, and `tooling/customization/evidence/coverage.{json,md}`). Never hand-edit generated metadata.

For remediation per failed check and the exact metadata regeneration sequence, see [checklist and troubleshooting](./references/checklist-and-troubleshooting.md). Use `en-reve-test` for functional qualification and `en-reve-accessibility` for semantic/interaction evidence.
