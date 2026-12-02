# Split View

## Overview
Two-pane resizable layout element (`en-split-view`) coordinating a contained `en-splitter` handle, cancelable `en-change` resize and `en-collapse` visibility transactions, and focus recovery.

## Interface
- `[index.ts:EnSplitView]` / `[index.ts:SplitPane]` / `[index.ts:SplitCollapsed]` Re-exports `EnSplitView`, `SplitPane`, and `SplitCollapsed`.
- `[split-view.ts:SplitPane]` / `[split-view.ts:SplitCollapsed]` / `[split-view.ts:EnSplitView]` `SplitPane` (`'primary' | 'secondary'`), `SplitCollapsed` (`'none' | SplitPane`), and `EnSplitView` extending `EnElement`, tag `en-split-view`, with properties `value`, `min`, `max`, `step`, `orientation`, `label`, `disabled`, `collapsible`, `collapsed`, `primaryLabel`, `secondaryLabel`, `collapseLabel`, `restoreLabel`, `controlsLabel`, and methods `collapse(pane)`, `restore()`, `toggle(pane)` returning `ChangeOutcome`.
- `[template.ts:SplitViewSnapshot]` / `[template.ts:splitViewTemplate]` View interface and Lit template rendering `<en-button>` collapse/restore controls, `<div part="base">` with `--en-split-ratio`, primary/secondary panes, and `<en-splitter part="separator">`.

## Invariants
- `[split-view.ts:bounds]` / `[split-view.ts:value]` / `[split-view.ts:willUpdate]` `min` is clamped to `[0, 100]` (fallback `10`) and `max` to `[min, 100]` (fallback `90`); `value` setter clamps finite input (fallback `50`) into `[min, max]`, increments `authorRevision`, and resets staged `collapsedState` to `presentedCollapsed`; changing `min`/`max` in `willUpdate` re-clamps `value`.
- `[split-view.ts:collapsed]` Coerces values other than `'primary'`/`'secondary'` to `'none'`, increments `authorRevision`, and restores `model` to `presentedValue` so visibility never alters retained expanded size.
- `[split-view.ts:changeCollapsed]` / `[split-view.ts:handleKey]` Returns `'canceled'` when `disabled` or when `next !== 'none'` and `!allowed(next)`, enforcing the same guard in `canCommit`; `Enter` on the splitter handle collapses `'primary'` if allowed else `'secondary'` if allowed.
- `[split-view.ts:onHandleChange]` Commits only when `!disabled` and `next` is within `[bounds.min, bounds.max]`, and always reconciles `handle.min`, `handle.max`, and `handle.value` to `presentedValue` after settlement.
- `[template.ts:splitViewTemplate]` A collapsed pane and the splitter (when `collapsed !== 'none'`) are marked both `hidden` and `inert`; the splitter's orientation is orthogonal to the split-view's orientation.
- `[split-view.ts:willUpdate]` / `[split-view.ts:updated]` Focus recovery moves focus to `${pane}-action` (or the remaining pane when `disabled`) if a focused pane or handle is collapsed, and to `[part='${restored}']` when restoring a non-collapsible pane removes its restore button.

## Side Effects
- `[split-view.ts:constructor]` / `[split-view.ts:connectedCallback]` / `[split-view.ts:disconnectedCallback]` / `[split-view.ts:setHandle]` Instantiates `SignalController` and registers/clears `setSplitterOwner(this.handle, this.onHandleChange)`.
- `[split-view.ts:changeCollapsed]` / `[split-view.ts:onHandleChange]` Dispatches cancelable `en-collapse` and `en-change` events via `dispatchChange`.
- `[split-view.ts:onHandleChange]` / `[split-view.ts:handleKey]` / `[split-view.ts:updated]` Mutates contained `en-splitter` properties (`min`, `max`, `value`), calls `event.preventDefault()` on splitter `Enter`, and invokes `.focus()` during focus recovery.
- `[split-view.ts:HTMLElementTagNameMap]` Augments global `HTMLElementTagNameMap` with `'en-split-view'`.

## Verification
- Run: `npm run test:fast`
