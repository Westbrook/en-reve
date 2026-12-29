# Button group (`en-button-group`)

`EnButtonGroup` groups related actions with shared joined borders, outer-only corner radii, and optional vertical, justified, or clustered layout. Individual buttons retain their own native focus targets and activation semantics. For persistent single- or multi-select toggle state, use `en-toggle-group` or `en-segmented-control`.

## Registration

Class and definition imports register nothing. Register explicitly before use:

```js
import '@en-reve/elements/define/button-group.js';
import '@en-reve/elements/define/button.js';
```

## Usage

```html
<!-- Horizontal joined group with explicit child size inheritance -->
<en-button-group joined size="small" label="Compact actions">
  <en-button size="inherit" variant="secondary">Small</en-button>
  <en-button size="inherit" variant="secondary">Button</en-button>
  <en-button size="inherit" variant="secondary">Group</en-button>
  <en-button size="inherit" variant="secondary" icon-only>
    <en-icon slot="prefix" name="plus"></en-icon>
    <span slot="label">Add item</span>
  </en-button>
</en-button-group>

<!-- Vertical icon stack -->
<en-button-group joined orientation="vertical" label="Zoom controls">
  <en-button variant="secondary" icon-only>
    <en-icon slot="prefix" name="plus"></en-icon>
    <span slot="label">Zoom in</span>
  </en-button>
  <en-button variant="secondary" icon-only>
    <en-icon slot="prefix" name="minus"></en-icon>
    <span slot="label">Zoom out</span>
  </en-button>
</en-button-group>

<!-- Split button with static text segment, hairline separator, and attached menu -->
<en-button-group joined label="Publish actions">
  <span class="en-button-group-text">v1</span>
  <en-button>Publish</en-button>
  <hr class="en-button-group-separator">
  <en-button id="publish-more" icon-only>
    <en-icon slot="prefix" name="chevron-down"></en-icon>
    <span slot="label">More publish options</span>
  </en-button>
  <en-menu for="publish-more" label="Publish options">
    <en-menu-item action="publish.schedule">Schedule publish</en-menu-item>
    <en-menu-item action="publish.draft">Save as draft</en-menu-item>
  </en-menu>
</en-button-group>
```

## Properties

- `label`: Accessible group name applied to `role="group"` via `aria-label`.
- `orientation`: `'horizontal'` (default) or `'vertical'`.
- `joined`: Boolean (`false` by default). Add `joined` to fuse adjacent controls with shared borders and outer-only corner radii; omit it to space actions apart with full corners on each item.
- `justified`: Stretch the group to `inline-size: 100%` with equal-width items.
- `size`: Inherited from `EnElement` (`'inherit' | 'small' | 'medium' | 'large'`). Children opt in explicitly via `size="inherit"`.

## Composition notes

- **Hidden items & overlay siblings**: Elements with `[hidden]` and sibling overlay hosts (`en-tooltip`, `en-popover`, `en-menu`, `en-hover-card`, `en-context-menu`, `en-dialog`, `en-drawer`, `en-sheet`) are excluded from edge-corner calculation so outer buttons keep their rounded corners.
- **Nested clusters**: Placing `en-button-group` inside `en-button-group` automatically spaces the child clusters apart and preserves each cluster's outer corners.
- **Equal-height & compact justified groups**: Horizontal groups stretch child button heights to match the tallest sibling automatically (`--_en-group-item-block-size: 100%`). For compact `justified` toolbar bars where short multi-word labels should not wrap, apply `en-button-group :is(en-button, en-toggle-button)::part(control) { white-space: nowrap; }`.
- **Native CSS helper**: Consumers using native `<button class="en-button">` without custom elements can use `<div class="en-button-group" role="group" aria-label="...">` with `@en-reve/styles/patterns.css` (or `buttonGroupTemplate` from `@en-reve/primitives/templates/patterns.js`).
