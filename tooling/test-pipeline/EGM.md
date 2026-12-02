# tooling/test-pipeline

## Overview
Runtime provisioning, toolchain wrapper, test execution, Playwright/verifier output routing, `npm pack` receipt parsing, and validation-wave identity/command recording scripts.

## Interface
- `[browser-identity.mjs:process.argv]` — CLI taking output JSON path in `process.argv[2]` to record Node, Playwright, and browser engine (`chromium`, `firefox`, `webkit`, `chromium-full`) executables, launch arguments, and versions.
- `[config-output.mjs:pipelineOutput]` — Exported function `pipelineOutput(configURL)` returning Playwright `{ outputDir, reporter }` settings (or `{}`) driven by `EN_TEST_PIPELINE_OUTPUT` and JSON-encoded `EN_TEST_PIPELINE_CONFIG_OUTPUTS`.
- `[consumer-types.mjs:files]` — CLI script running `node_modules/typescript/bin/tsc` (`--ignoreConfig --strict --noEmit --skipLibCheck --target ES2022 --module NodeNext`) over `probes/*/consumer.types.ts` and `tooling/css-authoring/consumer.types.ts`.
- `[evidence-output.mjs:evidenceDirectory]` — Exported function `evidenceDirectory(moduleURL, fallback)` returning a `file://` URL under `EN_TEST_PIPELINE_OUTPUT/<sha256-12>/` when `EN_TEST_PIPELINE_OUTPUT` is set, else `fallback`.
- `[identity.py:sys.argv]` — CLI taking output JSON path in `sys.argv[1]` to snapshot SHA-256 digests of source files, build outputs, and runtime/OpenSSL versions.
- `[node-suite.mjs:discover]` — CLI script recursively discovering `*.test.{ts,cts,mts,mjs}` under `packages/elements/src` plus explicit docs, primitives, and theme-candidates test files and running `node --test`.
- `[npm-pack.mjs:parsePackOutput]` — Exported function `parsePackOutput(text)` normalizing `npm pack` JSON output (array or npm 12 object keyed by package name) into validated entry objects.
- `[npm-pack.mjs:singlePackOutput]` — Exported function `singlePackOutput(text, expectedName)` returning the single validated pack entry matching `expectedName`.
- `[record.py:--out]` — CLI accepting required `--out <dir>` and trailing command (optional `--` separator), optionally reading `EN_TEST_PIPELINE_IDENTITY`, to execute a command and record logs and monotonic wall-clock receipt.
- `[setup-openssl.py:version]` — CLI script provisioning static-linked OpenSSL 4.0.2 under `.toolchains/openssl-4.0.2` and symlinking `.toolchains/bin/openssl`.
- `[setup-runtimes.py:versions]` — CLI script provisioning Node (`.node-version` and `24.21.0`) and npm (`package.json` `packageManager`) under `.toolchains/`.
- `[with-toolchain.sh:EN_TEST_NODE_LINE]` — Shell wrapper selecting `current` (default, `.toolchains/bin`) or `lts` (`.toolchains/lts-bin`), prepending `.toolchains` bin paths and `.toolchains/cpython-3.14.7/bin` to `PATH`, and `exec`ing `"$@"`.

## Invariants
- `[browser-identity.mjs:writeFile]` — Writes output JSON with `{ flag: 'wx' }` so existing files are never overwritten.
- `[config-output.mjs:pipelineOutput]` — Throws if `EN_TEST_PIPELINE_CONFIG_OUTPUTS[configURL]` is defined and not a string.
- `[identity.py:destination]` — Refuses to overwrite an existing destination file (`SystemExit`), skips symlinks, `.DS_Store`, and excluded archive/cache directories, and classifies `dist`, `.tsbuildinfo`, and generated performance-results files separately into `build` vs `source`.
- `[npm-pack.mjs:parsePackOutput]` — Throws `'Invalid npm pack receipt'` unless entries are non-empty and each has string `name`, string `integrity`, and basename-only `*.tgz` `filename` (`/^[^/\\]+\.tgz$/`).
- `[npm-pack.mjs:singlePackOutput]` — Throws unless exactly one entry exists and `entries[0].name === expectedName`.
- `[record.py:out]` — Requires a non-existing `--out` directory (`exist_ok=False`) and propagates the child exit code via `SystemExit(child.returncode)`.
- `[setup-openssl.py:expected]` — Requires a 64-hex-char official SHA-256 checksum matching the downloaded archive, aborts if prior `openssl-source-4.0.2` exists, and refuses to overwrite a non-symlink `.toolchains/bin/openssl`.
- `[setup-runtimes.py:arch]` — Restricts host support to macOS/Linux `arm64`/`x64`, verifies Node SHA-256 (`SHASUMS256.txt`) and npm SRI integrity digest, and refuses to overwrite non-symlink files at `.toolchains/bin/{node,npm,npx}` or `.toolchains/lts-bin/node`.
- `[with-toolchain.sh:EN_TEST_NODE_LINE]` — Rejects values other than `current` or `lts` and exits `1` if `$node_bin/node` is not executable.

## Side Effects
- `[browser-identity.mjs:selections]` — Launches Playwright browser servers (`chromium`, `firefox`, `webkit`, `chromium-full`), writes JSON to `process.argv[2]`, and prints JSON to stdout.
- `[consumer-types.mjs:result]` — Spawns `tsc` subprocess with inherited stdio and sets `process.exitCode`.
- `[identity.py:versions]` — Runs `node`, `npm`, `python3`, and `openssl` subprocesses, creates parent directories, writes identity JSON to `sys.argv[1]`, and prints summary JSON to stdout.
- `[node-suite.mjs:result]` — Spawns `node --test` subprocess with inherited stdio and sets `process.exitCode`.
- `[record.py:child]` — Creates `--out` directory, runs `git rev-parse HEAD` and target command subprocess, writes `command.log` and `receipt.json`, and prints receipt JSON to stdout.
- `[setup-openssl.py:commands]` — Downloads OpenSSL tarball and `.sha256` from GitHub into `.toolchains/`, extracts and builds via `perl Configure` and `make`, writes `provision.json` / `configuration-provision.json`, updates `.toolchains/bin/openssl` symlink, and runs `openssl version -a`.
- `[setup-runtimes.py:download]` — Downloads Node tarballs/`SHASUMS256` from `nodejs.org` and npm metadata/tarball from `registry.npmjs.org` into `.toolchains/`, extracts them, and updates symlinks in `.toolchains/bin/` and `.toolchains/lts-bin/`.
- `[with-toolchain.sh:PATH]` — Exports updated `PATH` and replaces the shell process via `exec "$@"`.

## Verification
- Run: `npm run test:tooling`
