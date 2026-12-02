# Scoped-Registry Follow-Up Task #5: Editor & Media Auxiliary UI — Closeout Decision Record

- **Task:** #5 — Find one safe editor or media auxiliary boundary ([kickoffs](scoped-registry-followup-kickoffs.md#5-find-one-safe-editor-or-media-auxiliary-boundary))
- **Recorded HEAD:** `abc04cc93a4083f43702fb0b4a41b3b0b2d9e989`
- **Decision:** **No-go / Reject deferred construction for both contextual editor toolbar and media gallery body; retain eager controls and neutral `en-editor-trigger` ownership.**
- **Runtime changes:** None. No new timing campaign was executed; this closeout reconciles current definitions against the frozen C0 measurements and audits in [plans/lazy-delivery/](lazy-delivery/README.md).

## Source-verified component & ownership audit

Verified at `abc04cc93a4083f43702fb0b4a41b3b0b2d9e989`:

1. **Neutral `en-editor-trigger` ownership** ([`packages/elements/src/definitions/editor-trigger.ts`](../packages/elements/src/definitions/editor-trigger.ts), [`editor.md`](lazy-delivery/editor.md)):
   - Declares no generated child dependencies (`dependencies` omitted), renders no UI, and has no editor-backend dependency.
   - Its supplied extension registration must precede typed-trigger recognition; preserving neutral ownership (not choosing an editor backend) and its minimal host leaves no worthwhile deferral boundary.
2. **`en-editor-toolbar` dependency graph** ([`packages/elements/src/definitions/editor-toolbar.ts`](../packages/elements/src/definitions/editor-toolbar.ts)):
   - Depends on `iconDefinition`, `toolbarDefinition`, `buttonDefinition`, `textFieldDefinition`.
   - On `/api-examples/rich-text.html`, the persistent formatting toolbar already imports these exact modules, so deferring contextual toolbar construction yields zero unique optional JS modules.
3. **Other editor auxiliary surfaces** ([`editor.md`](lazy-delivery/editor.md)):
   - `en-rich-text-editor` view import is already conditional on connected mount and immediately required for editing.
   - Rich/token extension popup bodies and Link editing are already session-conditional.
   - Native color and clipboard actions must remain synchronous in the initiating user activation.
4. **`en-media-viewer` dependency graph** ([`packages/elements/src/definitions/media-viewer.ts`](../packages/elements/src/definitions/media-viewer.ts)):
   - Depends on `buttonDefinition`, `iconDefinition`, `carouselDefinition`. On the existing two-image data-URI consumer, images are already previewed data URIs with no image-request or optional-code saving ([`family-census-results.md`](lazy-delivery/family-census-results.md)).

## Frozen measurement evidence

All measurements come from [`editor.md`](lazy-delivery/editor.md), [`editor-results.md`](lazy-delivery/editor-results.md), [`family-census-results.md`](lazy-delivery/family-census-results.md), and [`measured-rejections.md`](lazy-delivery/measured-rejections.md) (C0 candidate `0aa7a3057d993cee04f5c0f49b5ba482945b8ed7` vs accepted reference `fba5ec19b58606cf1776df44862a38a3898f4c72`, preserved at E0 `be9cd5068dbfb9dfc9028b6efe3c943955a97464`):

| Candidate | Reference census upper bound (`fba5ec19`) | C0 measured necessary gate (`0aa7a305` vs `fba5ec19`) | Frozen ceiling | Verdict |
| --- | --- | --- | --- | --- |
| **Contextual toolbar** (`/api-examples/rich-text.html`, `#selection-toolbar`) | 1,716 whole-route nodes (Chromium 153.0.8010.12 / WebKit 26.6), 1,712 (Firefox 155.0); contextual host 179 nodes, 166 in generated toolbar (92.74% toolbar / 9.67–9.70% route; historical 135-node count from `1033a1e8` kept historical) | Rich-text entry: **176,827 → 183,469 gzip bytes (+6,642 B)**; emitted-JS entry requests: **80 → 81 (+1 req)**. Same-candidate eager rollback: 183,461 B / 81 reqs (8 B descriptive only) | **≤ +4,096 gzip B** and **0 new requests** | **Rejected** (fails both byte and request ceilings) |
| **Media gallery body** (`en-media-viewer`, two data-URI images) | 69 elements / 201 nodes (75.824% elements — 0.824 pp above 75% component gate; 6.128–6.144% route elements) | Selective class **+804 gzip B**, definition **+875 gzip B**; requests 1 → 1 | **≤ +512 gzip B** | **Rejected** (both selective class and definition exceed +512 B) |

- Neither candidate proceeded to timing or retention acquisition after these necessary packaging/request failures.
- Current source restores eager contextual-toolbar controls and eager media gallery construction while retaining independent fixes: contextual selection visibility, focus/tabstop, selection/bookmark, Link draft and placement fixes, destination-realm JSON transfer boundary (rejecting B2 root-selection-reader / cross-document backend movement), and the hidden-carousel geometry repair.

## Comparability and manual-review boundaries

- **Historical comparability:** C0 measurements (`0aa7a305` vs `fba5ec19`) and the historical 135-node count (`1033a1e87fbf3294dd3e5417d2899ee076d1f9b7`) remain bound to their original commits; they are not pooled with Phase 0–6 workloads or relabeled as qualification of current `HEAD` or later eager-restoration commits.
- **Automated vs. manual review:** Unchanged-route baseline checks (6 cells: Chromium 153.0.8010.12, Firefox 155.0, WebKit 26.6 at 1280×900 and 390×844) showed the old minimal-fixture phone interception did not reproduce on the real route, but phone-width desktop pointer checks are **not** physical touch, mobile keyboard, or screen-reader acceptance. No latency, retention, physical-device, or assistive-technology acceptance follows. Existing open editor feedback (contextual link dismissal, tool Enter, native color chip, token styling/editing, composer picker layout, rich token prefix, editor action reset) remains open.

## Recommendation & reopening criteria

Close Task #5 with a **retain-eager** disposition for both editor contextual toolbar and media gallery auxiliary surfaces. Reopen only if a distinct, genuinely optional editor or media surface clears packaging/request ceilings on an unchanged production route without breaking active session state (selection/caret, IME composition, undo/redo, Link drafts, playback, or synchronous clipboard/native actions), followed by full matched timing (n ≥ 100 for p95 editor gates or n ≥ 30 per cell as applicable), 5×100-cycle retention, and physical/AT review.
