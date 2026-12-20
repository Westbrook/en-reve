---
name: en-reve-document
description: Write or update En Reve component documentation, runnable examples, migrations and machine-readable contract delivery. Use when documenting the library or its integration recipes; generated metadata alone is not sufficient behavioral documentation.
---

# Document En Reve

## Responsibility

Own: User/developer/designer guidance, runnable example presentation, migrations and contract delivery.

Do not redesign public APIs, implement runtime features, certify accessibility or publish a release as a side effect of documenting them. Route an exposed defect to its owning skill.

Load another skill only when that separate responsibility is needed for the user's request. References provide contracts; they are not an instruction to execute another entire workflow.

Read the affected component's README, public declaration/definition and example, then `apps/docs/src/api-reference/README.md`, `apps/docs/src/api-example/README.md` and `plans/experience.md`. For cross-cutting guidance use `apps/docs/guides.html`; do not create a competing catalog or overwrite historical checkpoints.

## Verify documentation coverage first

Run the deterministic documentation surface check to validate `skills/catalog.json` and check whether a target `en-*` tag is wired across the sticker sheet (`examples.ts`, `app.ts`) and API reference controls (`api-control-targets.mjs`):

```sh
node ./scripts/verify-doc-surface.mjs [--tag <en-tag>] [--root <path>] [--json]
```

## Explain what consumers need to know

- Document purpose, when a native recipe is simpler, the semantic owner, attributes vs properties, defaults, events (detail types, cancellation, timing), slots, CSS Parts, `--en-*` hooks, and explicit imports (including authored child registration).
- Explain draft/proposal/result ownership, async failure/recovery, focus/keyboard behavior, RTL/localization, and evidence limits. Include migration notes for removed or changed contracts even when package versions stay at `0.1.0`.
- Keep all four audiences served without persona gates: ordinary usage first, developer contracts, designer customization/scope, and machine retrieval. Keep simulation controls behind clear review affordances.

## Keep examples, metadata, and skills executable

- Author examples in `apps/docs/src/examples.ts` (`// example-start:<id>` ... `// example-end:<id>`), mount them in `apps/docs/src/app.ts`, and wire live API controls in `apps/docs/scripts/api-control-targets.mjs` so displayed source is the running example. Show selective public imports; never teach private deep imports or shadow-class styling.
- Check metadata freshness before regenerating (`tooling/metadata/README.md`), then run `npm run metadata` and commit `custom-elements.json`, `custom-elements.json.receipt.json`, `public-api.json`, and `public-types.json` together.
- Portable skills live under `skills/` and are indexed in `skills/catalog.json`; `apps/docs/scripts/prepare-guides.mjs` copies exact `SKILL.md` bytes and records SHA-256 digests in `/guides/contract-index.json`. Do not hand-edit generated public copies.

## Verify and hand off

Run `verify-doc-surface.mjs` (exit `0`), build `@en-reve/docs`, and verify links, rendered examples, no-JS readability, and narrow/keyboard delivery (`apps/docs/tests/README.md`). Preserve `?progress-report` only on existing Developer UI links.

For expected output and troubleshooting (including stale CEM receipts and `producer.lock`), read [doc workflows and troubleshooting](./references/doc-workflows-and-troubleshooting.md).
