# probes/scoped-registry

## Overview
Scoped custom element registry browser fixtures, packed-consumer builder, endpoint contract, Vite fixture server, and Playwright configurations (including context-protocol regressions).

## Interface
- Exports `scopeEndpoint(env = process.env)` returning `{host, port, origin}` from `EN_SCOPE_PORT` (default `4198`) `[port.mjs:scopeEndpoint]`
- Compile-time consumer type contract exercising `createElementScope`, `elementScopeCapabilities`, and `datePickerDefinition` `[consumer.types.ts:createElementScope]`
- Browser fixtures attaching `window.scopeTest` and `window.ownershipTest` `[fixture.ts:scopeTest]` `[ownership-fixture.ts:ownershipTest]`
- Packed-consumer preparation CLI reading `EN_SCOPED_REGISTRY_OUT` (default `artifacts/scoped-registry-phase-2/packed`) `[prepare-packed.mjs:preparedPackages]`
- Vite fixture server on `scopeEndpoint` with `packed-registry-fixture` middleware for `/artifacts/scoped-registry-phase-2/packed/fixture.js` `[server.mjs:createServer]`
- Default Playwright configs for scoped-registry specs and context-protocol regression specs `[playwright.config.ts:defineConfig]` `[context-regressions.config.ts:defineConfig]`

## Invariants
- `EN_SCOPE_PORT` must be a decimal integer from 1 to 65535 `[port.mjs:scopeEndpoint]`
- Type-level `@ts-expect-error` checks reject `registry: null` and missing `document` in `createElementScope` `[consumer.types.ts:createElementScope]`
- Vite server binds strictly to `endpoint.host:endpoint.port` (`strictPort: true`) `[server.mjs:createServer]`
- Playwright configs enforce `forbidOnly: true`; main config uses `workers: 1` and `reuseExistingServer: false` `[playwright.config.ts:defineConfig]` `[context-regressions.config.ts:defineConfig]`

## Side Effects
- Creates a temporary staging directory under `os.tmpdir()`, extracts packed `@en-reve/{elements,primitives,styles}`, symlinks third-party `node_modules`, runs `tsc --strict --noEmit`, bundles `ownership-fixture.ts` to `fixture.js`, and writes `receipt.json` `[prepare-packed.mjs:mkdtemp]`
- Mutates `window.scopeTest` and `window.ownershipTest` globals in browser fixtures `[fixture.ts:scopeTest]` `[ownership-fixture.ts:ownershipTest]`
- Starts a Vite HTTP server on `127.0.0.1` `[server.mjs:createServer]`

## Verification
- Run: `npm run test:probes`
