# Tree Item

## Overview
Hierarchical tree item (`en-tree-item`) owned by `en-tree`, delegating selection, expansion, and hierarchy presentation to its parent while preserving SSR presentation recovery and `key`-over-`value` attribute precedence (`[element.ts:EnTreeItem]`, `[template.ts:treeItemTemplate]`).

## Interface
- `[element.ts:EnTreeItem]` / `[index.ts:EnTreeItem]` Class extending `EnElement` and registered in `HTMLElementTagNameMap` as `'en-tree-item'`.
- `[element.ts:TreeItemOwner]` / `[template.ts:TreeItemView]` / `[template.ts:treeItemTemplate]` Exported/internal interfaces and template.
- `[element.ts:EnTreeItem.properties]` / `[element.ts:EnTreeItem.key]` Reactive properties: `key` (`noAccessor: true`, aliases `value`), `value` (`String`, reflected, deprecated), `label` (`String`), `disabled` (`Boolean`, reflected), `branch` (`Boolean`, reflected).
- `[element.ts:EnTreeItem.focus]` Public method `focus(options?)`.
- `[element.ts:EnTreeItem]` Internal parent-coordination API: `treeReady`, `setTreeReorderable()`, `setTreeOwner()`, `releaseTreeOwner()`, `setTreePresentation()`, `hasTreeFocus()`, `isTreeIndicator()`, `isTreeRowEvent()`, `treeLabel()`.

## Invariants
- `[element.ts:EnTreeItem.attributeChangedCallback]` `key` attribute takes precedence over `value` attribute during upgrade and SSR; ignores `value` changes when `hasAttribute('key')` is true.
- `[element.ts:EnTreeItem.setTreeOwner]` / `[element.ts:EnTreeItem.releaseTreeOwner]` / `[element.ts:EnTreeItem.setTreePresentation]` Parent ownership is exclusive: `releaseTreeOwner(owner)` and `setTreePresentation(owner, presentation)` only apply when `this.owner === owner`; releasing owner resets to `emptyTreeItemPresentation`.
- `[element.ts:EnTreeItem.connectedCallback]` / `[element.ts:EnTreeItem.applyPresentation]` / `[element.ts:EnTreeItem.firstUpdated]` When an SSR baseline presentation is recovered in `connectedCallback()`, subsequent `applyPresentation()` updates queue in `pendingPresentation` until `firstUpdated()` finishes hydration.
- `[element.ts:EnTreeItem.applyPresentation]` Skips updates when all presentation keys are equal and synchronously assigns `control.tabIndex` before requesting render so tab stops settle before `focusin`.
- `[template.ts:treeItemTemplate]` `aria-expanded` renders only when `p.branch` is true; drag handle and `data-reorderable` render only when `reorderable && !disabled`.

## Side Effects
- `[element.ts:EnTreeItem.constructor]` / `[element.ts:EnTreeItem.connectedCallback]` Registers SSR presentation callback via `registerTreeItemPresentation()` and recovers SSR presentation via `recoverTreeItemPresentation()`.
- `[element.ts:EnTreeItem.firstUpdated]` Removes `TREE_PRESENTATION_ATTRIBUTE` from host.
- `[element.ts:EnTreeItem.applyPresentation]` Directly mutates `tabIndex` on the shadow `[role='treeitem']` element.
- `[element.ts:EnTreeItem.connectedCallback]` / `[element.ts:EnTreeItem.disconnectedCallback]` / `[element.ts:EnTreeItem.slotChanged]` / `[element.ts:EnTreeItem.firstUpdated]` / `[element.ts:EnTreeItem.updated]` Notifies `owner.invalidate()`.

## Verification
- Run: `npm run test:fast`
