# Scoped-Registry Follow-Up Task #8: Deferred Range Feasibility — Closeout Decision Record

- **Task:** #8 — Determine whether deferred range calendars have a sound fallback ([kickoffs](scoped-registry-followup-kickoffs.md#8-determine-whether-deferred-range-calendars-have-a-sound-fallback))
- **Recorded HEAD:** `abc04cc93a4083f43702fb0b4a41b3b0b2d9e989`
- **Decision:** **No-go under the current `en-date-picker` contract; retain `essential-eager` range calendar delivery.**
- **Runtime changes:** None. No new timing campaign was executed; this closeout reconciles current `en-date-picker` source against the Stage D ownership audit in [`plans/lazy-delivery/range-content.md`](lazy-delivery/range-content.md).

## Source-verified structural & ownership audit

Verified at `abc04cc93a4083f43702fb0b4a41b3b0b2d9e989` in [`packages/elements/src/definitions/date-picker.ts`](../packages/elements/src/definitions/date-picker.ts), [`packages/elements/src/date-picker-shell.ts`](../packages/elements/src/date-picker-shell.ts), and [`packages/elements/src/date-picker/element.ts`](../packages/elements/src/date-picker/element.ts):

1. **Definition split & explicit range guard:**
   - Canonical `datePickerDefinition` depends on `[calendarDefinition, dialogDefinition, buttonDefinition, iconDefinition]`; single-date `datePickerShellDefinition` shares constructor `EnDatePicker` and omits `calendarDefinition`.
   - Both `selection` and `calendarLoading` setters (`element.ts:65–77`) explicitly throw `RangeError('Deferred calendar supports single selection only.')` when `selection === 'range'` is combined with `calendarLoading === 'deferred'`.
2. **Paired values & closed-face structure:**
   - In range mode, the closed face (`renderControlFrame`, `element.ts:366`) renders only an accepted summary (`part="range-summary"`) and trigger button—not an endpoint editor. Both `<input type="date">` endpoints and all range actions live inside `<en-dialog>` (`element.ts:376–378`).
3. **Apply/Cancel, Clear, and draft ownership:**
   - `editRange()` (`element.ts:218–225`) returns immediately if `this.calendarElement` is absent and mutates `calendar.setRangeDraft(pair)`.
   - `applyRange()` (`element.ts:209–217`) reads `this.calendarElement?.draftRange` before staging accepted `rangeValue` through synchronous cancelable `dispatchChange`. Removing `<en-calendar>` removes essential draft-state ownership even if the two inputs remain mounted.
   - `clearRange()` (`element.ts:227`), explicit Cancel (`hidePicker()`), and dialog close-veto (`dialog.ts:166–188`) rely on synchronous transaction/dismissal semantics that cannot be conflated with deferred-loading cancellation or Escape-while-loading.
4. **Unavailable-interior validation & constraints:**
   - `validateRange()` (`element.ts:186–191`) and `internal/date-range.ts` enforce same-day inclusive ranges, complete reverse-pair normalization, start-after-end clearing, min/max, step base (`min || defaultValue || '1970-01-01'`), whole-interval step, and synchronous `unavailableDate` interior checks (capped at 36,600 inclusive days when a predicate is supplied).
   - Native per-field `<input type="date">` validation cannot enforce unavailable interior dates or reproduce atomic Apply/Cancel; form submission (`submissionValue`, `element.ts:192–196`) submits `start-name` and `end-name` only for a complete valid accepted pair.
5. **SSR input identity & no-JavaScript boundary:**
   - The two range `<input type="date">` controls inside the shadow dialog use direct Lit `.value=${this.pickerDraft.start}` / `.value=${this.pickerDraft.end}` bindings (`element.ts:376`), outside `EditingController`, and are unnamed shadow-DOM descendants that do not submit to an outer form before upgrade ([`packages/ssr/README.md`](../packages/ssr/README.md)).
   - Retaining those shadow inputs does **not** deliver no-JS form submission. A true no-JS fallback requires light-DOM associated start/end inputs plus server-side pair validation and a single post-hydration form-submission owner without duplicating entries or losing DOM/segment/focus identity on hydration.

## Historical prototype & comparability boundaries

From [`range-content.md`](lazy-delivery/range-content.md):

- **Recovered historical feasibility record:** Sealed at commit `1f82ebd80890267d6a56a22abd58b2b3d97fe01e` (base `66386af7daac295cb2e178236d45289a9ebced4f`). Historical evidence included 506 calendar nodes in each parent diagnostic configuration, 7 private model tests, 8 existing packed tests, and 15 browser functional configurations.
- **Comparability limit:** That prototype was a different control lacking production event, close-veto, SSR, localization, and scoped-registry parity. Its single timing observation per configuration (n=1) and incomparable byte totals are **not** promotion evidence and cannot be pooled with Phase 0–6 workloads or compared against current `HEAD`.
- **Main-to-main reconciliation:** Comparing against `fba5ec19b58606cf1776df44862a38a3898f4c72` found only help/error association changes in picker runtime; draft, endpoint, and form ownership did not move.
- **Automated vs. manual review:** Existing automated suites (including `packages/ssr/tests/browser/composite-accessibility.spec.ts`, whose pre-hydration edit targets the numeric range slider rather than the two date endpoints) do not establish paired date-endpoint hydration drafts, browser autofill/history restoration, physical mobile IME, or screen-reader acceptance.

## Go/no-go recommendation & explicit reopening gates

**Recommendation: No-go.** Keep `selection="range"` strictly `essential-eager` and retain the `RangeError` guard against `calendar-loading="deferred"`.

Reopening deferred range delivery requires a separately scoped design and implementation sequence:
1. Name a real consumer route with frequently unused range calendars and specify the additive authoring contract and no-JS server validation boundary.
2. Extract accepted pair **A**, draft pair **D**, reset baseline **B**, per-endpoint `EditingController` ownership (eliminating competing live `.value` bindings), constraint/unavailable-interior validation, Apply/Cancel/Clear/close-veto, and form ownership into the production `EnDatePicker` shell while preserving eager behavior and CSS Parts.
3. Qualify full ownership parity, paired SSR input identity/hydration (global and native scoped), browser restoration/autofill, and focused physical-device/assistive-technology review.
4. Only then run a predeclared matched production campaign (n ≥ 30 per cell, separate 5×100-cycle retention, explicit preparation traffic, separate native/fallback and cold/warm regimes) comparing the same production control.
