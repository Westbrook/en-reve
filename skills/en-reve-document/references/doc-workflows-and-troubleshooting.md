# Documentation Workflows and Troubleshooting

Use `verify-doc-surface.mjs` to check that a component's sticker sheet specimen, API reference record, isolated API example target, and skill catalog entries stay aligned.

- Docs verification guide: `apps/docs/tests/README.md`
- API reference & example contracts: `apps/docs/src/api-reference/README.md`, `apps/docs/src/api-example/README.md`
- Hosted docs: [Guides](https://westbrook.github.io/en-reve/guides.html) (`apps/docs/guides.html`), [API reference](https://westbrook.github.io/en-reve/api-reference.html), [API examples](https://westbrook.github.io/en-reve/api-examples.html)

## Verifying a Documentation Surface

Run from `skills/en-reve-document` (pass `--json` for structured output):

```sh
node ./scripts/verify-doc-surface.mjs --tag en-button-group
node ./scripts/verify-doc-surface.mjs --tag en-button-group --json
```

Expected human-readable output:

```text
Documentation surface check: en-button-group
  [PASS] publicApi      packages/elements/public-api.json
  [PASS] specimen       apps/docs/src/examples.ts (id: button-group)
  [PASS] controlTarget  apps/docs/scripts/api-control-targets.mjs (#api-button-group)
  [PASS] readme         packages/elements/src/button-group/README.md
  [PASS] skillCatalog   skills/catalog.json (7 skills verified)
All documentation surface checks passed for en-button-group.
```

Expected `--json` output:

```json
{
  "tagName": "en-button-group",
  "passed": true,
  "exampleId": "button-group",
  "selector": "#api-button-group",
  "checks": {
    "publicApi": { "ok": true },
    "specimen": { "ok": true, "id": "button-group" },
    "controlTarget": { "ok": true, "caseId": "button-group", "selector": "#api-button-group" },
    "readme": { "ok": true, "path": "packages/elements/src/button-group/README.md" },
    "skillCatalog": { "ok": true, "count": 7 }
  }
}
```

## Documentation Wiring Checklist

1. **Sticker sheet specimen (`apps/docs/src/examples.ts`)**: Add `// example-start:<id>` ... `// example-end:<id>` around the specimen function (no undefined globals, explicit imports/handlers) and append `{ id, title, tags, render, interactive, wide }` to `specimens`.
2. **Sticker sheet shell (`apps/docs/src/app.ts`)**: Ensure the specimen maps to an entry in `sections`; add very large specimens to `enhancedSpecimenIds` so initial SSR stays below the host HTML limit while standalone `api-examples/<id>.html` retains full SSR.
3. **Isolated API control target (`apps/docs/scripts/api-control-targets.mjs`)**: Register `'<tag>': target('<caseId>', '<selector>', '<title>', excludedProperties?)` matching one exact node inside `.api-example-content` (add relationship/owned exclusions rather than mutating IDs or piercing shadow DOM).
4. **Skills & handbook (`skills/catalog.json`, `apps/docs/scripts/prepare-guides.mjs`, `apps/docs/guides.html`)**: Register any skill entry in `skills/catalog.json` (`schemaVersion: 1`) and link it in `apps/docs/guides.html`; never hand-edit generated files in `apps/docs/public/guides/`.
5. **Verify built docs**: Rebuild with `npm run build` and run `EN_EXECUTION_OUTPUT=/tmp/en-docs-run tooling/test-pipeline/with-toolchain.sh npm run test:workflows -w @en-reve/docs -- guides.spec.ts` (see `apps/docs/tests/README.md` for full matrix).

## Troubleshooting Non-Zero Exits

- **`CEM customization contract metadata is stale`**: `tooling/metadata/generate-elements.ts` detected token/CSS changes after the last CEM run. Rebuild tokens and styles, regenerate the full metadata set, and commit/stage **both** `packages/elements/custom-elements.json` and `packages/elements/custom-elements.json.receipt.json` (with `public-api.json` and `public-types.json`):
  ```sh
  tooling/test-pipeline/with-toolchain.sh npm run build -w @en-reve/tokens
  tooling/test-pipeline/with-toolchain.sh npm run build -w @en-reve/styles
  tooling/test-pipeline/with-toolchain.sh npm run metadata
  ```
- **Stale `node_modules/.cache/docs-preparation/producer.lock`**: `apps/docs/scripts/prepare-docs.mjs` acquires an exclusive `'wx'` lock (`Docs preparation already owned by another process`). Verify no `prepare-docs`, Vite, or `test:union` process is still running, remove `node_modules/.cache/docs-preparation/producer.lock` only after confirming its owner is gone, and serialize docs builds.
