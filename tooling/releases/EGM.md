# tooling/releases

## Overview
Release-engineering and offline version-review tooling: Custom Elements Manifest (CEM), TypeScript public-type, and public-contract-graph diffing; release-draft and changelog generation; CLI orchestration; git source-identity hashing and candidate-bound verification; esbuild scoped-registry fixture bundling; and offline interactive review packaging, loopback multi-origin HTTP serving, and browser review UI.

## Interface
- `[cem-diff.ts:ChangeLevel]` — Exported union type: `'breaking' | 'removal' | 'deprecation' | 'feature' | 'fix'`.
- `[cem-diff.ts:Surface]` — Exported union type of public API surfaces (`'element'`, `'attribute'`, `'property'`, `'method'`, `'event'`, `'slot'`, `'css-property'`, `'css-part'`, `'css-state'`, `'declaration'`, `'export'`, `'type'`).
- `[cem-diff.ts:ApiFact]` — Exported interface describing a single added/removed/changed API fact with `id`, `element`, `surface`, `name`, `operation`, `suggestedLevel`, `reviewRequired`, and `reason`.
- `[cem-diff.ts:CemDiff]` — Exported interface for CEM diff output (`schemaVersion: 1`, `digests`, `facts`, `gaps`, `reviewRequired`).
- `[cem-diff.ts:snapshotCem]` — `snapshotCem(input: unknown)` extracts normalized element surfaces, package exports, and gaps from a CEM.
- `[cem-diff.ts:diffCem]` — `diffCem(before: unknown, after: unknown): CemDiff` diffs two CEM manifests.
- `[type-diff.ts:TypeSnapshotPair]` — Exported interface `{ before: TypeSnapshot; after: TypeSnapshot; graphs?: { before: any; after: any } }`.
- `[type-diff.ts:validateTypeSnapshot]` — `validateTypeSnapshot(input: TypeSnapshot): void` validates TypeScript API snapshot structure, compiler provenance, and references.
- `[type-diff.ts:publicTypeContract]` — `publicTypeContract(snapshot: TypeSnapshot, exportedName: string): Json | undefined` builds a cycle-safe reachable declaration closure for an export.
- `[type-diff.ts:diffPublicApi]` — `diffPublicApi(beforeCem: unknown, afterCem: unknown, types: TypeSnapshotPair)` combines CEM diffing with package-export TypeScript contract diffing.
- `[graph-diff.ts:diffPublicGraph]` — `diffPublicGraph(beforeCem: unknown, afterCem: unknown, before: any, after: any)` extends `diffPublicApi` with policy, entrypoint support, component registration, and event-behavior contract diffs.
- `[release.ts:EvidenceLink]` — Exported interface for change evidence links (`kind`, `label`, `href`, `digest?`, `status`, `reason?`).
- `[release.ts:DeclaredChange]` — Exported interface for authored release changes (`id`, `components`, `tokens?`, `level`, `summary`, `rationale`, `migration?`, `replacement?`, `plannedRemoval?`, `evidence`, `cemFactIds?`, `affected?`).
- `[release.ts:ComponentHistory]` — Exported interface `{ introducedIn, lastChangedIn, releasedIn }`.
- `[release.ts:ReleaseInput]` — Exported interface for release draft input (`schemaVersion: 1`, `packageTrain`, `baseVersion`, `baseArtifacts`, `candidateArtifacts`, `changes`, `componentHistory?`, `stabilize?`, `sample?`).
- `[release.ts:VersionBump]` — Exported union type: `'none' | 'initial-y' | 'initial-x' | 'patch' | 'minor' | 'major' | 'stabilize'`.
- `[release.ts:ReviewIssue]` — Exported interface for release review blockers with `code`, `message`, `changeId?`, and `factId?`.
- `[release.ts:ReleaseDraft]` — Exported return type of `createRelease`.
- `[release.ts:parseVersion]` — `parseVersion(version: string): [number, number, number]` parses plain `x.y.z` versions.
- `[release.ts:nextVersion]` — `nextVersion(base: string, changes: ChangeLevel[], stabilize?: boolean)` computes proposed version and `VersionBump`.
- `[release.ts:createRelease]` — `createRelease(input: ReleaseInput, beforeCem: unknown, afterCem: unknown, types?: TypeSnapshotPair)` validates input, diffs APIs, collects `ReviewIssue` items, and returns a digested release-draft.
- `[release.ts:changelog]` — `changelog(draft: ReleaseDraft): string` renders a Markdown review changelog.
- `[cli.ts:help]` — Exported CLI usage string.
- `[cli.ts:main]` — `main(args: string[]): Promise<void>` implements subcommands `graph`, `diff`, and `draft` with flags `[cli.ts:--help]`, `[cli.ts:--types]`, and `[cli.ts:--cem-only]`.
- `[scoped-fixture.mjs:bundleScopedFixture]` — `bundleScopedFixture({ entry, scenarios, outputDirectory })` bundles a self-contained browser ESM fixture (`fixture.js`) and writes `fixture.json`; CLI accepts `<entry.js> <comma-separated-scenario-ids> <new-output-directory>`.
- `[review-package.mjs:scenarioPath]` — `scenarioPath(value, assets)` validates and normalizes a local HTML scenario path against build assets.
- `[review-package.mjs:packageVersionReview]` — `packageVersionReview({ beforeDirectory, afterDirectory, releaseFile, scenarios, scoped, outputDirectory })` builds a self-contained offline version-review directory and returns its manifest; CLI accepts `<configuration.json> <new-output-directory>`.
- `[review-server.mjs:verifyVersionReview]` — `verifyVersionReview(root)` verifies `version-review.json` manifest, file hashes, required entries, and `review.json` digest.
- `[review-server.mjs:startVersionReview]` — `startVersionReview(directory)` starts loopback portal, before, and after HTTP servers and returns `{ url, origins, close }`.
- `[review-client.js:selectScenario]` — Browser module script (no ESM exports) fetching `/review.json`, `/release.json`, and `/session.json`, loading sandboxed before/after iframes, mounting `/scoped/{before|after}/fixture.js` modules via `mount({ host, registry, scenario })`, and exporting/importing `en-reve/version-review-feedback` JSON.
- `[source-identity.mjs:sourceIdentity]` — `sourceIdentity(root, { digestFile }?)` returns `{ head, sourceDigest, files }` for git-listed source files.
- `[verify.mjs:--skip-build]` — Top-level verification script (no exports) accepting optional flag `--skip-build` and env vars `[verify.mjs:EN_RELEASE_TEST_OUTPUT_DIR]`, `[verify.mjs:EN_SIZE_TEST_PORT]`, `[verify.mjs:EN_COMMANDS_TEST_PORT]`.

## Invariants
- `[cem-diff.ts:snapshotCem]` — Rejects non-object CEMs, missing `modules` arrays, duplicate module paths, duplicate `modulePath#declarationName` keys, duplicate member slots, duplicate surface names per declaration, conflicting definitions for the same `tagName`, and duplicate non-definition exports; excludes private/protected members and `inheritedFrom` provenance; records gaps for inheritance cycles, external/unresolved bases outside `HTMLElement`/`Element`/`Object`, unvalidated schema versions outside `['1.0.0', '2.1.0']`, and unresolved local/definition exports.
- `[cem-diff.ts:diffCem]` — Description/summary-only changes yield `suggestedLevel: 'fix'` and `reviewRequired: false`; added contracts with `required === true` or new deprecation metadata require review; overall `reviewRequired` is `true` if `gaps.length > 0` or any fact has `reviewRequired`.
- `[type-diff.ts:validateTypeSnapshot]` — Enforces `schemaVersion === 1`, `generator.version` in `[1, 2]`, explicit compiler provenance (`compiler.version === 1`, `wrapper.name === '@typescript/typescript6'`, matching `apiVersion`/`effective.version`, string `boundaryDigest`) when `generator.version === 2`, valid maps, `exportKinds` in `['type', 'value']`, and all export targets and declaration references present in `declarations` or `externalReferences`.
- `[type-diff.ts:diffPublicApi]` — Rejects comparing snapshots from different packages (`packageName` mismatch); marks all type-surface facts `reviewRequired: true`; adds gaps when dependencies or generator metadata change.
- `[graph-diff.ts:diffPublicGraph]` — Requires `schemaVersion === 1`, `manifestDigest === digestJson(cem)`, `typeDigest === digestJson(graph.types)`, and unique component `tagName`s; all contract-graph facts set `suggestedLevel: null` and `reviewRequired: true`.
- `[release.ts:parseVersion]` — Accepts only plain `x.y.z` non-negative safe integers without leading zeros.
- `[release.ts:nextVersion]` — Allows `stabilize` only when `major === 0` (returning `1.0.0`); bumps `0.x.y` minor (`initial-x`) for deprecation/removal/breaking and patch (`initial-y`) for feature/fix.
- `[release.ts:createRelease]` — Enforces `schemaVersion === 1`, non-empty `packageTrain`, content-addressed `baseArtifacts`/`candidateArtifacts` digests, unique change ids, valid evidence statuses (with `reason` required when `status !== 'available'`), and valid `cemFactIds` owned by `change.components`; always outputs `adopted: false`, `published: false`, and `status: 'needs-review'` whenever any `ReviewIssue` exists (including `understated-change`, `stabilization`, `sample`, `missing-evidence`, `unidentified-evidence`, `migration-guidance`, `unexplained-fact`, `unclassified-fact`, `cem-gap`).
- `[cli.ts:main]` — Requires `public-api.json` on both sides or neither and verifies graph `typeDigest` matches selected `public-types.json` digests; `draft` never overwrites an existing output directory or files (`mkdir` `recursive: false`, `writeFile` `flag: 'wx'`).
- `[scoped-fixture.mjs:bundleScopedFixture]` — Requires non-empty unique scenario IDs matching `/^[a-z0-9][a-z0-9-]*$/` and rejects bundles with any external module imports.
- `[review-package.mjs:packageVersionReview]` — Requires `outputDirectory` to be disjoint from `beforeDirectory`, `afterDirectory`, and scoped fixture directories; verifies `release.json` is an intact, unadopted (`adopted === false`, `published === false`) release-draft whose `reviewBuild` artifacts match before/after build manifests and whose digest reproduces via `createRelease`; requires every release component owner to have a mapped local HTML scenario or explicit unavailable reason, and matching `scopedFixture` digests when scoped fixtures are supplied.
- `[review-server.mjs:verifyVersionReview]` — Requires `schema === 'en-reve/version-review'`, `schemaVersion === 1`, verified SHA-256 hashes for all manifest files, presence of `index.html`, `review.js`, `review.css`, `review.json`, `release.json`, `before/review-build.json`, and `after/review-build.json`, and `review.digest === manifest.reviewDigest`.
- `[review-server.mjs:startVersionReview]` — Binds only to `127.0.0.1`, enforces exact `Host` header match (403), restricts methods to `GET`/`HEAD` (405), validates paths via `safePath`, limits portal routes to allowlisted files or `scoped/`, re-verifies file SHA-256 on every read (409 on failure), and sends strict per-origin `Content-Security-Policy` headers.
- `[review-client.js:scoped-load]` — Probes native `attachShadow({ mode: 'open', customElementRegistry })` root association with no global fallback and verifies `host.shadowRoot.customElementRegistry === registry` after `module.mount`.
- `[review-client.js:import]` — Rejects feedback files over 8 MB, mismatched `schema`/`schemaVersion`/`reviewDigest`/`releaseDigest`/side fingerprints or `manifestDigests`, `adopted !== false`, strings over 10000 characters, or invalid/mismatched scenario observations.
- `[source-identity.mjs:sourceIdentity]` — Excludes `artifacts/` and any `node_modules/`, `dist/`, `artifacts/`, or `results/` segments; bounds concurrent disk reads to 8 while hashing entries in sorted path order.
- `[verify.mjs:candidate]` — Asserts `sourceIdentity(root)` `head` and `sourceDigest` are unchanged between post-build start and verification completion.

## Side Effects
- `[cli.ts:main]` — Reads JSON files from disk; writes JSON or help text to `process.stdout` (and error messages to `process.stderr` with `process.exitCode = 1` when run as CLI); `draft` creates `outputDirectory` and writes `release.json` (via `.release-<uuid>.tmp` rename) and `CHANGELOG.md`.
- `[scoped-fixture.mjs:bundleScopedFixture]` — Creates `outputDirectory`, invokes esbuild `build()`, writes `fixture.js` and `fixture.json` (and recursively removes `outputDirectory` on failure); CLI prints manifest JSON to stdout.
- `[review-package.mjs:packageVersionReview]` — Creates `outputDirectory`, copies `before/`, `after/`, optional `scoped/{before,after}/`, and review runtime/UI assets, and writes `review.json`, `release.json`, `serve.mjs`, `README.txt`, and `version-review.json` (recursively removing `outputDirectory` on failure); CLI prints summary JSON to stdout.
- `[review-server.mjs:startVersionReview]` — Starts and listens on three ephemeral loopback TCP HTTP servers on `127.0.0.1` (portal, before, after).
- `[review-client.js:load]` — Performs browser `fetch` calls to `/review.json`, `/release.json`, and `/session.json` and dynamic `import()` of `/scoped/{before|after}/fixture.js`; mutates DOM, inserts sandboxed iframes (`allow-scripts allow-same-origin allow-forms allow-downloads`), attaches shadow roots with `CustomElementRegistry`, creates/revokes Blob URLs to trigger `version-review-feedback.json` downloads, and reads user-selected feedback files.
- `[source-identity.mjs:sourceIdentity]` — Spawns `git ls-files --cached --others --exclude-standard -z`, executes `git rev-parse HEAD` synchronously, and reads source files from disk.
- `[verify.mjs:run]` — Creates output directory (`EN_RELEASE_TEST_OUTPUT_DIR` or `node_modules/.cache/release-verification`), spawns npm/node/Playwright child processes (`build`, `test:api`, `node --test`, `check:customization`, `geometry`, `commands`), streams output to `process.stdout`, writes `<id>.log` and `verification.json`, and reads `packages/elements` metadata artifacts.

## Verification
- Run: `npm run test:tooling`
