# Primitives Source

## Overview
Source directory for `@en-reve/primitives`, organizing renderer-independent signal state models, browser/SSR interaction controllers, and pure Lit template helpers.

## Subdirectories & Boundaries
- `interactions`: [./interactions/EGM.md](./interactions/EGM.md) - Browser interaction controllers, SSR projection/hydration recovery helpers, transactional event dispatchers, custom element registration/loading, and collection/tree/table orchestration.
- `state`: [./state/EGM.md](./state/EGM.md) - Pure Signal-backed state models (`ValueModel`, `DisclosureModel`, `DraftModel`, `SelectionModel`, `TableModel`, `VirtualCollection`, `EditorDocument`) and interval/overflow/query helpers.
- `templates`: [./templates/EGM.md](./templates/EGM.md) - Pure Lit `html`/`svg` templates for breadcrumbs, charts, content collections, disclosures, fields, navigation, patterns, tables, and virtualized collections.
