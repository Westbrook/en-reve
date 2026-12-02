# tooling/publishing

## Overview
Publishes a qualified static documentation build and its `/en-reve/performance/` reader to a separate fast-forward-only `gh-pages` branch in a source-only Git export repository.

## Interface
- `[publish-github-build.py:BASE_URL]` — Constant `'https://westbrook.github.io/en-reve/'`.
- `[publish-github-build.py:git]` — Helper `git(repo, *args, data=None, env=None)` invoking `git -C`.
- `[publish-github-build.py:sha256]` — Helper `sha256(path)` returning hex SHA-256 digest.
- `[publish-github-build.py:verify_performance_results]` — Verifies `build/performance/{index.html,results.md,source.json}` provenance and linked documents against source.
- `[publish-github-build.py:github_html]` — Validates that published HTML has one `<head>` containing exact `<base href="https://westbrook.github.io/en-reve/">`.
- `[publish-github-build.py:publish]` — Main publication function accepting parsed argparse args and returning a publication summary dict.
- `[publish-github-build.py:--source]` — CLI flag (default `Path.cwd()`) for the clean local `main` source checkout.
- `[publish-github-build.py:--repository]` — Required CLI flag for the existing source-only Git export repository.
- `[publish-github-build.py:--remote]` — CLI flag (default `'origin'`).
- `[publish-github-build.py:--build]` — Required CLI flag for the qualified static output directory.
- `[publish-github-build.py:--receipt]` — Required CLI flag for the passed qualification receipt JSON file.

## Invariants
- `[publish-github-build.py:publish]` — Requires clean `git status` in source; requires `receipt['status'] == 'passed'` and `receipt['productionBuild']['SSRBuild'] == 'passed'`; verifies all receipt `inputs` and `generatedModules` resolve inside source and match SHA-256 digests; forbids symlinks and files `>= 100 * 1024 * 1024` bytes; requires `index.html` and forbids `.en-reve-build.json` in build; requires `distFiles` count and `distManifestSHA256` match; requires `review-build.json` deployment `== {'basePath': '/en-reve/', 'baseURL': BASE_URL}` and matching asset SHA-256s; requires remote `main`'s `.source-export/manifest.json` `sourceCommit == local HEAD`; detects mid-snapshot file changes and concurrent remote `main`/`gh-pages` updates; pushes without `--force`.
- `[publish-github-build.py:verify_performance_results]` — Requires `index.html`, `results.md`, and `source.json` under `build/performance`; requires `source == 'plans/native-showcase-performance-results.md'` and `basePath == '/en-reve/performance/'`; verifies `sourceHash`, `viewerInputs` (including `'showcases/performance-results/scripts/render.mjs'`), and non-empty `resources` under `documents/` matching `resourceCount` and SHA-256 digests, with all resolved paths remaining relative to their root.
- `[publish-github-build.py:github_html]` — Requires exactly one explicit `<head>` and exactly one `<base href="https://westbrook.github.io/en-reve/">` inside `<head>` without rewriting content.

## Side Effects
- `[publish-github-build.py:publish]` — Fetches remote `main` and `gh-pages` into temporary refs under `refs/en-build-publish/<uuid>/` and deletes them in `finally`; creates a temporary directory for an isolated `GIT_INDEX_FILE`; writes Git blobs (`hash-object -w`), tree (`write-tree`), and commit (`commit-tree`) into repository (adding `.nojekyll` if absent and `.en-reve-build.json`); pushes `<commit>:refs/heads/gh-pages` to `args.remote` when the tree changed.
- `[publish-github-build.py:__main__]` — Prints JSON output of `publish(...)` to stdout.

## Verification
- Run: `npm run test:tooling`
