# Primitives Templates

## Overview
Pure Lit `html`/`svg` template functions and presentation adapters for breadcrumbs, charts, content collections/cards/metadata/empty states, descriptions, disclosures, fields, navigation landmarks, UI patterns, tables, and virtualized lists/tables.

## Interface
- `[breadcrumbs.ts:breadcrumbsTemplate]` `BreadcrumbsTemplateOptions` and `breadcrumbsTemplate` rendering `<nav part="base">`, diagnostic status `<p>`, and keyed `<ol part="list">` with named projection slots.
- `[chart.ts:chartModel]` / `[chart.ts:barChart]` `ChartDatum`, `ChartModel`, `ChartRenderer`, `chartModel`, and decorative `aria-hidden` SVG `barChart`.
- `[content.ts:contentCollectionTemplate]` `Content`, `CollectionLayout`, `ContentListType`, `EmptyStateKind`, `ContentCollectionOptions`, `ContentPlaceholderOptions`, `FileCardOptions`, `MetadataItem`, `MetadataListOptions`, `EmptyStateOptions`, `contentPlaceholderTemplate`, `contentCollectionTemplate`, `fileCardTemplate`, `metadataListTemplate`, and `emptyStateTemplate`.
- `[description.ts:descriptionTemplate]` Renders `#description` container with named `description` slot and fallback span.
- `[disclosure.ts:disclosureTemplate]` `DisclosureTemplateOptions` and `disclosureTemplate` toggling `[part="panel"]` via `?hidden`.
- `[field.ts:fieldTemplate]` `FieldContent`, `FieldTemplateOptions`, and `fieldTemplate` rendering `[part="field"]` with label, control, description, and error wrappers.
- `[navigation.ts:sectionNavigationTemplate]` `NavigationLabel`, `NavigationCurrent`, `NavigationItem`, `SectionNavigationOptions`, `BreadcrumbItem`, `BreadcrumbOptions`, `SkipLinkOptions`, `sectionNavigationTemplate`, `breadcrumbTemplate`, and `skipLinkTemplate`.
- `[patterns.ts:appShellTemplate]` Composable native templates: `meterTemplate`, `choiceCardTemplate`, `buttonGroupTemplate`, `attachmentTemplate`, `appShellTemplate`, `navigationFlyoutTemplate`, `joinedFieldTemplate`, `localDateTimeTemplate`, `messageMarkerTemplate`, `systemMessageTemplate`, `codeBlockTemplate`, `scrollAreaTemplate`, `chartDetailTemplate`, and `mediaCardTemplate`.
- `[slotted-navigation.ts:slottedNavigationTemplate]` `SlottedNavigationOptions` and `slottedNavigationTemplate`.
- `[table.ts:tableRows]` `TableColumn`, `TableHeaderOptions`, `TableRowsOptions`, `tableColgroup`, `tableHeader`, `tableCells`, and `tableRows`.
- `[virtual-collection.ts:virtualListRows]` / `[virtual-collection.ts:virtualTableRows]` `VirtualListRowsOptions`, `VirtualTableRowsOptions`, `virtualListRows`, and `virtualTableRows`.

## Invariants
- `[chart.ts:chartModel]` Filters out non-finite datum values and clamps `min <= 0` and `max >= 1`.
- `[content.ts:contentCollectionTemplate]` / `[content.ts:emptyStateTemplate]` Throws `TypeError` for invalid list `type`, non-safe-integer `start`, invalid `layout`, duplicate/empty keys, or invalid `EmptyStateKind`.
- `[description.ts:descriptionTemplate]` Renders `fallback || nothing` instead of an empty text node to preserve SSR hydration.
- `[field.ts:fieldTemplate]` Renders `[part="error"]` only when `invalid && error != null`.
- `[navigation.ts:linkTemplate]` Defaults `rel` to `'noopener'` when `target` is case-insensitively `'_blank'` and `rel` is omitted or blank.
- `[patterns.ts:choiceCardTemplate]` Binds `.checked` to `noChange` when `isServer || options.checked === undefined`, and `live(options.checked)` otherwise.
- `[table.ts:tableRows]` Throws `RangeError` if rendered columns do not match `model.columns` in length and key order.
- `[virtual-collection.ts:virtualTableRows]` Throws `RangeError` unless `options.columns` is a positive integer and `headerRows` is a non-negative integer.

## Side Effects
- `[patterns.ts:navigationFlyoutTemplate]` Inline `@keydown` listener mutates `details.open = false`, focuses `summary`, and calls `event.preventDefault()` on `Escape`.
- `[patterns.ts:choiceCardTemplate]` / `[patterns.ts:attachmentTemplate]` / `[patterns.ts:joinedFieldTemplate]` / `[patterns.ts:localDateTimeTemplate]` / `[patterns.ts:codeBlockTemplate]` / `[table.ts:tableHeader]` Wire caller-provided event handler callbacks (`@change`, `@click`, `@input`).

## Verification
- Run: `npm test -w @en-reve/primitives`
