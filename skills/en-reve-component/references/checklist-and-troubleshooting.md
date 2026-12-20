# Component Surface Checklist and Troubleshooting

Use `check-component-surface.mjs` to verify a library component's registration, export, inventory, and documentation boundaries before running metadata regeneration.

- Authoring contracts: `AGENTS.md`, `packages/elements/README.md`, `packages/elements/SCOPED-REGISTRIES.md`
- Metadata pipeline: `tooling/metadata/README.md`
- Hosted API reference: [API reference](https://westbrook.github.io/en-reve/api-reference.html) (`packages/elements/public-api.json`)

## Checking Component Surface

Run from `skills/en-reve-component` (pass `--json` for structured output):

```sh
node ./scripts/check-component-surface.mjs en-button-group
node ./scripts/check-component-surface.mjs en-button-group --json
```

Expected human-readable output:

```text
Component surface check: en-button-group
  [PASS] definitionFile     packages/elements/src/definitions/button-group.ts
  [PASS] defineFile         packages/elements/src/define/button-group.ts
  [PASS] catalogEntry       packages/elements/src/catalog.ts
  [PASS] barrelExport       packages/elements/src/button-group.ts, src/index.ts
  [PASS] deliveryInventory  tooling/metadata/delivery-inventory.json
  [PASS] pureDefinition     no registration side effects in class/definition/barrel
  [PASS] readme             packages/elements/src/button-group/README.md
All 7 checks passed for en-button-group.
```

Expected `--json` output:

```json
{
  "tagName": "en-button-group",
  "passed": true,
  "checks": {
    "definitionFile": { "ok": true, "path": "packages/elements/src/definitions/button-group.ts" },
    "defineFile": { "ok": true, "path": "packages/elements/src/define/button-group.ts" },
    "catalogEntry": { "ok": true, "path": "packages/elements/src/catalog.ts" },
    "barrelExport": { "ok": true, "paths": ["packages/elements/src/button-group.ts", "packages/elements/src/index.ts"] },
    "deliveryInventory": { "ok": true, "path": "tooling/metadata/delivery-inventory.json" },
    "pureDefinition": { "ok": true },
    "readme": { "ok": true, "path": "packages/elements/src/button-group/README.md" }
  }
}
```

## Check Remediation Guide

| Check | Failure cause | Remediation |
| --- | --- | --- |
| `definitionFile` | Missing or malformed canonical definition | Add `packages/elements/src/definitions/<name>.ts` exporting `<camel>Definition` (`tagName`, `elementClass`, generated `dependencies?`) with no registration side effects. |
| `defineFile` | Missing explicit global registration entry | Add `packages/elements/src/define/<name>.ts` calling `registerDefinition(customElements, <camel>Definition)`. |
| `catalogEntry` | Component omitted from `catalog.ts` | Import `<camel>Definition` and append it to `definitions` in `packages/elements/src/catalog.ts`. |
| `barrelExport` | Missing class-only or root barrel export | Re-export `En<Pascal>` from `packages/elements/src/<name>/index.ts`, `packages/elements/src/<name>.ts`, and `packages/elements/src/index.ts`. |
| `deliveryInventory` | Tag missing from canonical inventory | Add the tag entry and assessed feature descriptors to `tooling/metadata/delivery-inventory.json`, then verify with `npm run check:delivery`. |
| `pureDefinition` | Side effects on pure import | Remove `customElements.define`, global DOM-shim installs, or browser-global access from class, definition, catalog, and barrel modules. |
| `readme` | Missing component contract guide | Author `packages/elements/src/<name>/README.md` covering registration, attributes/properties, events, slots, CSS Parts, and examples. |

## Metadata Freshness and Regeneration

Always run freshness checks **before** regenerating so stale metadata is surfaced rather than concealed:

```sh
tooling/test-pipeline/with-toolchain.sh npm run check:api
tooling/test-pipeline/with-toolchain.sh npm run check:types
tooling/test-pipeline/with-toolchain.sh npm run check:lazy
tooling/test-pipeline/with-toolchain.sh npm run check:customization
```

When source contracts or customization annotations change, rebuild owning packages and regenerate the complete sibling artifact set together:

```sh
tooling/test-pipeline/with-toolchain.sh npm run build -w @en-reve/tokens
tooling/test-pipeline/with-toolchain.sh npm run build -w @en-reve/styles
tooling/test-pipeline/with-toolchain.sh npm run build -w @en-reve/elements
tooling/test-pipeline/with-toolchain.sh npm run metadata
```

Inspect semantic diffs rather than accepting raw churn, then stage **both** `packages/elements/custom-elements.json` and `packages/elements/custom-elements.json.receipt.json` alongside `public-api.json`, `public-types.json`, `packages/elements/src/delivery-catalog.ts`, and `packages/elements/src/lazy-manifest.ts`.
