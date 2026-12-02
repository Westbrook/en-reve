# Scoped-Registry Follow-Up Task #4: Optional Color Tools — Closeout Decision Record

- **Task:** #4 — Pilot deferred delivery for one optional color tool ([kickoffs](scoped-registry-followup-kickoffs.md#4-pilot-deferred-delivery-for-one-optional-color-tool))
- **Recorded HEAD:** `abc04cc93a4083f43702fb0b4a41b3b0b2d9e989`
- **Decision:** **No-go / Reject deferred delivery; retain eager color definitions and existing session-conditional popup DOM.**
- **Runtime changes:** None. No new timing campaign was executed; this closeout reconciles current definitions against the frozen C0 measurements in [plans/lazy-delivery/](lazy-delivery/README.md).

## Source-verified component & definition audit

Verified at `abc04cc93a4083f43702fb0b4a41b3b0b2d9e989`:

1. **`en-color-field` native picker activation boundary** ([`packages/elements/src/definitions/color-field.ts`](../packages/elements/src/definitions/color-field.ts), [`packages/elements/src/color-field/element.ts`](../packages/elements/src/color-field/element.ts)):
   - Declares no generated custom-element dependencies (`dependencies` omitted).
   - Wraps a native `<input type="color">` owned by `EditingController` and `ColorPickerController`.
   - `showPicker()` (lines 79–100) synchronously invokes `control.showPicker()` (falling back to `control.focus()` + `control.click()`) inside the initiating trusted user activation. Awaiting deferred imports before native activation would violate user-activation semantics; `en-color-field` is not a deferred custom popup.
2. **`en-color-picker` hard dependency graph** ([`packages/elements/src/definitions/color-picker.ts`](../packages/elements/src/definitions/color-picker.ts)):
   - Declares hard generated-child dependencies: `colorPlaneDefinition`, `buttonDefinition`, `textFieldDefinition`, `colorSliderDefinition`, `selectDefinition`, `switchDefinition`.
   - `en-color-plane` is a required structural dependency of `en-color-picker`, not an independently optional plane.
3. **`en-color-wheel` separate entry** ([`packages/elements/src/definitions/color-wheel.ts`](../packages/elements/src/definitions/color-wheel.ts)):
   - Already ships as an independent definition depending only on `textFieldDefinition`; routes that do not use `en-color-wheel` already omit it.

## Frozen measurement evidence

All measurements come from the frozen lazy-delivery rollout ([`color-popup.md`](lazy-delivery/color-popup.md), [`measured-rejections.md`](lazy-delivery/measured-rejections.md), [`README.md`](lazy-delivery/README.md)):

| Check | Measured subject / comparator | Result | Predeclared gate | Verdict |
| --- | --- | --- | --- | --- |
| Static graph attribution (baseline docs freeze) | `fba5ec19b58606cf1776df44862a38a3898f4c72` (`/api-examples/composable-chat.html`) | Complete route: 120 chunks / 814,710 raw / 233,707 gzip B; without 5 optional roots (`en-color-picker`, `en-swatch`, `en-tabs`, `en-tab`, `en-tab-panel`): 96 chunks / 725,076 raw / 201,743 gzip B; unique closure: 24 chunks / 89,634 raw / 31,964 gzip B (13.68% attribution; C0 packet attribution 31,364 B) | Attribution only (not achieved route saving) | Context only |
| Cold-latency baseline eligibility probe | `fba5ec19` unchanged route, Chromium 4× CPU / 150 ms / 1.6 Mbps / 750 Kbps | Attempt 01: calibration failure (0 eligible, 29 not run). Attempt 02 (n=30): eager median 144.75 ms, p75 145.475 ms, range 125.9–177.6 ms, rank-21 one-sided upper bound 145.4 ms (`149 − 145.4 = 3.6 ms ≤ 50 ms`) | Necessary floor > 50 ms to early-reject | Inconclusive |
| **C0 matched startup JS gzip saving** (`application-color-popup-code`) | Candidate `0aa7a3057d993cee04f5c0f49b5ba482945b8ed7` vs accepted reference `fba5ec19b58606cf1776df44862a38a3898f4c72` (preserved at E0 `be9cd5068dbfb9dfc9028b6efe3c943955a97464`) | **22,513 / 234,287 gzip bytes = 9.6091545839% (~9.61%)** | **≥ 4,096 gzip bytes AND ≥ 10%** of complete actual route startup JS gzip | **Fail** (passes 4,096 B; fails 10% threshold) |

- No threshold was relaxed, rounded, or substituted with static closure attribution (31,364 B / 31,964 B).
- Cold, control, full timing, and 5×100-cycle retention campaigns were **not acquired** after this necessary gate failure.
- Current source retains eager application color definitions, existing session-conditional inline popup DOM, shared color parsing/serialization, and synchronous native picker/editor owners.

## Comparability and manual-review boundaries

- **Historical comparability:** The C0 rejection compares `0aa7a3057d993cee04f5c0f49b5ba482945b8ed7` against `fba5ec19b58606cf1776df44862a38a3898f4c72`. Those observations are not pooled with Phase 0–6 workloads and are not relabeled as timing/retention qualification of `abc04cc93a4083f43702fb0b4a41b3b0b2d9e989` or later eager-restoration commits.
- **Automated vs. manual review:** No latency, retention, physical touch/virtual-keyboard, wide-gamut display, native OS color-chooser, or screen-reader acceptance follows from this audit or from automated DOM/focus checks. Existing unresolved color/typeahead/layout/editor feedback remains open.

## Recommendation & reopening criteria

Close Task #4 with a **retain-eager** disposition. Reopen deferred color delivery only if a separately scoped consumer route or architectural split achieves **both ≥ 4,096 gzip bytes and ≥ 10%** matched production startup JS gzip savings without breaking synchronous native picker activation, followed by full cold/prepared timing (n ≥ 30 per cell), 5×100-cycle retention, and targeted physical-device/AT review under predeclared budgets.
