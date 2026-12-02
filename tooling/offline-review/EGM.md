# tooling/offline-review

## Overview
Provides build verification, immutable bundle packaging, and a standalone Node-only loopback HTTP server and verifier for offline theme review packages.

## Interface
- `[build.mjs:inspectBuild]` — Exports `inspectBuild(buildRoot, { allowProjectPath = false } = {}) -> { buildRoot, build, buildBytes, assets, deployment }`.
- `[build.mjs:copyBuild]` — Exports `copyBuild(snapshot, output)`.
- `[package.mjs:packageReview]` — Exports `packageReview({ buildDirectory, candidateFile, outputDirectory }) -> manifest`; CLI entrypoint accepts 3 positional args `<original-dist> <candidate.json> <new-output-directory>` (`[package.mjs:process.argv]`).
- `[runtime.mjs:digest]` — Exports `digest(bytes) -> 'sha256:<hex>'`.
- `[runtime.mjs:safePath]` — Exports `safePath(path)`.
- `[runtime.mjs:inventory]` — Exports `inventory(root, prefix = '')`.
- `[runtime.mjs:verifyFiles]` — Exports `verifyFiles(root, files, manifestPath, actual = null)`.
- `[runtime.mjs:readVerifiedFile]` — Exports `readVerifiedFile(root, path, expectedDigest)`.
- `[runtime.mjs:verifyPackage]` — Exports `verifyPackage(root)`.
- `[runtime.mjs:startOfflineReview]` — Exports `startOfflineReview(root, { port = 0 } = {}) -> { url, close }`, serving `/offline-review`, `/offline-candidate.json`, and `site/*`.
- `[runtime.mjs:--verify]` — CLI flag (`node serve.mjs [--verify]`) to run `verifyPackage(root)` without starting the HTTP server.

## Invariants
- `[build.mjs:inspectBuild]` — Requires `review-build.json` with `schemaVersion === 1`, 64-hex `sha256` fingerprint, array `assets`/`pages`/`caseIds`, all pages within `deployment.basePath` and `deployment.origin`, exact SHA-256 parity between `build.assets` and disk inventory, and verified HTML documents.
- `[build.mjs:deploymentFor]` — Requires `basePath` matching `/^\/(?:[a-zA-Z0-9_-]+\/)*$/`; root `'/'` requires `baseURL === null`; non-root paths require `allowProjectPath === true` and an `https:` `baseURL` without credentials, query, or hash whose pathname matches `basePath`.
- `[build.mjs:verifyDocument]` — Requires exactly one `<meta name="en-review-build">` in `<head>` matching `build.fingerprint`; root deployment forbids `<base>`, while non-root requires exactly one `<base href="...">` in `<head>` matching `deployment.baseURL`.
- `[build.mjs:copyBuild]` — Re-hashes each asset before writing and throws if its digest changed; writes exclusively with `{ flag: 'wx' }`.
- `[package.mjs:packageReview]` — Forbids overlapping `output` and `buildRoot`; requires `theme-review.html`; requires `candidateFile` to be a regular file `<= 8_000_000` bytes with `schema === 'en-reve/local-theme-review'`, `schemaVersion` in `[1, 2]`, `hashValue(payload) === integrity`, and `stableStringify(candidate.build) === stableStringify(build)`; requires exclusive `mkdir(output)` and passes `verifyPackage(output)`.
- `[runtime.mjs:safePath]` — Rejects non-strings, empty strings, backslashes, NUL bytes, empty/`.`/`..` segments, Windows drive prefixes, and leading `'/'`.
- `[runtime.mjs:inventory]` — Rejects non-directories, symbolic links, and non-regular files.
- `[runtime.mjs:verifyFiles]` — Rejects duplicate paths, manifest self-entries, malformed `sha256` digests, mismatched digests, extra files, or missing files.
- `[runtime.mjs:readVerifiedFile]` — Checks ancestor directories up to `root` for symlinks and verifies SHA-256 digest before returning file bytes.
- `[runtime.mjs:verifyPackage]` — Requires `offline-review.json` with `schema === 'en-reve/offline-review'`, `schemaVersion === 1`, required entries (`serve.mjs`, `site/review-build.json`, `site/theme-review.html`, `candidate.json`, `index.html`), and `manifest.buildFingerprint === build.fingerprint`.
- `[runtime.mjs:startOfflineReview]` — Requires integer `port` in `0..65535`; enforces `Host === '127.0.0.1:<port>'` (403), `GET`/`HEAD` only (405), per-request `readVerifiedFile` digest check (409 on error), and CSP/`no-store`/`nosniff` response headers.

## Side Effects
- `[build.mjs:copyBuild]` — Creates directories and writes copied build files to `output` with `{ flag: 'wx' }`.
- `[package.mjs:packageReview]` — Creates `output`, writes `site/*`, `candidate.json`, `serve.mjs`, `index.html`, `README.txt`, and `offline-review.json`, and deletes `output` recursively on failure; CLI mode logs JSON summary to stdout (`[package.mjs:console.log]`).
- `[runtime.mjs:startOfflineReview]` — Binds and listens on a loopback HTTP server at `127.0.0.1:<port>`.
- `[runtime.mjs:process.on]` — In CLI mode, prints verification status or loopback URL to stdout and registers `SIGINT`/`SIGTERM` handlers that close the server and call `process.exit(0)`.

## Verification
- Run: `npm run test:tooling`
