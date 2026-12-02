# Elements Source

## Overview
Public entrypoints, re-export barrels, explicit registration catalog (`catalog.ts`), delivery/lazy-loading and scoped-registry infrastructure (`activation.ts`, `delivery*.ts`, `element-scope.ts`, `lazy*.ts`), shared context/event/document modules (`context.ts`, `events.ts`, `messages-context.ts`, `rich-document.ts`), and 28 inline custom element implementations (`EnActionOverflow`, `EnActivityFeed`, `EnActivityItem`, `EnCarousel`, `EnCarouselSlide`, `EnChart`, `EnCheckboxGroup`, `EnChoiceOption`, `EnColorPlane`, `EnColorSlider`, `EnColorWheel`, `EnContextMenu`, `EnEditorToolbar`, `EnHoverCard`, `EnMediaViewer`, `EnMenubar`, `EnMultiselect`, `EnNavigationGroup`, `EnOtpField`, `EnPresence`, `EnPresenceGroup`, `EnQueryBuilder`, `EnQuestionnaire`, `EnRangeSlider`, `EnSelectionCollection`, `EnSheet`, `EnTag`, `EnToggleButton`, `EnToggleGroup`, `EnTranscript`) for `@en-reve/elements`. Pure imports register no custom elements.

## Interface
- `[index.ts:EnElement]` Main package barrel re-exporting all 96 `En*` element classes, color/rich-text utilities, `context.ts`, `element-scope.ts`, and public event/data types.
- `[catalog.ts:definitions]` / `[catalog.ts:registerAll]` Complete 96-element non-registering definition catalog and explicit `registerAll(registry?)` helper.
- `[element.ts:EnElement]` / `[element-scope.ts:createElementScope]` Base `EnElement` re-export, `elementScopeCapabilities`, `registryCreationScope`, and `createElementScope` for scoped `CustomElementRegistry` support.
- `[activation.ts:createElementActivation]` / `[lazy.ts:createElementLoader]` / `[lazy-loader.ts:createDefinitionLoader]` / `[lazy-manifest.ts:elementLoaders]` Explicit lazy activation boundaries and literal dynamic-import element loaders.
- `[delivery.ts:createDeliveryProfile]` / `[delivery-catalog.ts:deliveryCatalog]` / `[delivery-profiles.ts:selectDeliveryProfile]` / `[delivery-date-picker.ts:datePickerSingleDeferredProfile]` / `[date-picker-shell.ts:datePickerShellDefinition]` Delivery policy types, identity validation (`validateDeliveryIdentity`, `assertDeliveryIdentity`), profile selection, and async feature preparation (`prepareDelivery`).
- `[context.ts:ContextRoot]` / `[messages-context.ts:editorMessagesContext]` / `[events.ts:DraftInputEvent]` / `[rich-document.ts:decodeRichDocument]` / `[editor-command-matcher.ts:createEditorCommandMatcher]` / `[editor-extensions.ts:EditorExtension]` Shared Lit contexts, message override merging, public custom event aliases, and DOM-free `RichDocument` decoding/validation (`safeEditorLink`, `richDocumentText`, `richDocumentFromRuns`).
- `[action-overflow.ts:EnActionOverflow]` / `[activity-feed.ts:EnActivityFeed]` / `[activity-item.ts:EnActivityItem]` / `[carousel.ts:EnCarousel]` / `[carousel-slide.ts:EnCarouselSlide]` / `[chart.ts:EnChart]` / `[checkbox-group.ts:EnCheckboxGroup]` / `[choice-option.ts:EnChoiceOption]` / `[color-plane.ts:EnColorPlane]` / `[color-slider.ts:EnColorSlider]` / `[color-wheel.ts:EnColorWheel]` / `[context-menu.ts:EnContextMenu]` / `[editor-toolbar.ts:EnEditorToolbar]` / `[hover-card.ts:EnHoverCard]` / `[media-viewer.ts:EnMediaViewer]` / `[menubar.ts:EnMenubar]` / `[multiselect.ts:EnMultiselect]` / `[navigation-group.ts:EnNavigationGroup]` / `[otp-field.ts:EnOtpField]` / `[presence.ts:EnPresence]` / `[presence-group.ts:EnPresenceGroup]` / `[query-builder.ts:EnQueryBuilder]` / `[questionnaire.ts:EnQuestionnaire]` / `[range-slider.ts:EnRangeSlider]` / `[selection-collection.ts:EnSelectionCollection]` / `[sheet.ts:EnSheet]` / `[tag.ts:EnTag]` / `[toggle-button.ts:EnToggleButton]` / `[toggle-group.ts:EnToggleGroup]` / `[transcript.ts:EnTranscript]` Inline custom element implementations.
- Per-component barrel re-exports (`[accordion.ts:EnAccordion]` through `[validation-summary.ts:EnValidationSummary]`) forwarding modularized implementations from child subdirectories.
- Subdirectories:
  - `accordion`: [./accordion/EGM.md](./accordion/EGM.md)
  - `accordion-item`: [./accordion-item/EGM.md](./accordion-item/EGM.md)
  - `alert`: [./alert/EGM.md](./alert/EGM.md)
  - `avatar`: [./avatar/EGM.md](./avatar/EGM.md)
  - `badge`: [./badge/EGM.md](./badge/EGM.md)
  - `breadcrumbs`: [./breadcrumbs/EGM.md](./breadcrumbs/EGM.md)
  - `button`: [./button/EGM.md](./button/EGM.md)
  - `calendar`: [./calendar/EGM.md](./calendar/EGM.md)
  - `card`: [./card/EGM.md](./card/EGM.md)
  - `chat-composer`: [./chat-composer/EGM.md](./chat-composer/EGM.md)
  - `chat-message`: [./chat-message/EGM.md](./chat-message/EGM.md)
  - `checkbox`: [./checkbox/EGM.md](./checkbox/EGM.md)
  - `color-field`: [./color-field/EGM.md](./color-field/EGM.md)
  - `color-picker`: [./color-picker/EGM.md](./color-picker/EGM.md)
  - `combobox`: [./combobox/EGM.md](./combobox/EGM.md)
  - `command-palette`: [./command-palette/EGM.md](./command-palette/EGM.md)
  - `data-table`: [./data-table/EGM.md](./data-table/EGM.md)
  - `date-input`: [./date-input/EGM.md](./date-input/EGM.md)
  - `date-picker`: [./date-picker/EGM.md](./date-picker/EGM.md)
  - `define`: [./define/EGM.md](./define/EGM.md)
  - `definitions`: [./definitions/EGM.md](./definitions/EGM.md)
  - `dialog`: [./dialog/EGM.md](./dialog/EGM.md)
  - `drawer`: [./drawer/EGM.md](./drawer/EGM.md)
  - `editor`: [./editor/EGM.md](./editor/EGM.md)
  - `editor-trigger`: [./editor-trigger/EGM.md](./editor-trigger/EGM.md)
  - `file-upload`: [./file-upload/EGM.md](./file-upload/EGM.md)
  - `forms-private`: [./forms-private/EGM.md](./forms-private/EGM.md)
  - `icon`: [./icon/EGM.md](./icon/EGM.md)
  - `internal`: [./internal/EGM.md](./internal/EGM.md)
  - `link`: [./link/EGM.md](./link/EGM.md)
  - `menu`: [./menu/EGM.md](./menu/EGM.md)
  - `menu-item`: [./menu-item/EGM.md](./menu-item/EGM.md)
  - `navigation`: [./navigation/EGM.md](./navigation/EGM.md)
  - `number-field`: [./number-field/EGM.md](./number-field/EGM.md)
  - `pagination`: [./pagination/EGM.md](./pagination/EGM.md)
  - `popover`: [./popover/EGM.md](./popover/EGM.md)
  - `progress-bar`: [./progress-bar/EGM.md](./progress-bar/EGM.md)
  - `progress-step`: [./progress-step/EGM.md](./progress-step/EGM.md)
  - `progress-steps`: [./progress-steps/EGM.md](./progress-steps/EGM.md)
  - `radio`: [./radio/EGM.md](./radio/EGM.md)
  - `radio-group`: [./radio-group/EGM.md](./radio-group/EGM.md)
  - `rating`: [./rating/EGM.md](./rating/EGM.md)
  - `rich-text-editor`: [./rich-text-editor/EGM.md](./rich-text-editor/EGM.md)
  - `search-input`: [./search-input/EGM.md](./search-input/EGM.md)
  - `segmented-control`: [./segmented-control/EGM.md](./segmented-control/EGM.md)
  - `segmented-item`: [./segmented-item/EGM.md](./segmented-item/EGM.md)
  - `select`: [./select/EGM.md](./select/EGM.md)
  - `select-option`: [./select-option/EGM.md](./select-option/EGM.md)
  - `skeleton`: [./skeleton/EGM.md](./skeleton/EGM.md)
  - `slider`: [./slider/EGM.md](./slider/EGM.md)
  - `spinner`: [./spinner/EGM.md](./spinner/EGM.md)
  - `split-view`: [./split-view/EGM.md](./split-view/EGM.md)
  - `splitter`: [./splitter/EGM.md](./splitter/EGM.md)
  - `stack`: [./stack/EGM.md](./stack/EGM.md)
  - `swatch`: [./swatch/EGM.md](./swatch/EGM.md)
  - `switch`: [./switch/EGM.md](./switch/EGM.md)
  - `tab`: [./tab/EGM.md](./tab/EGM.md)
  - `tab-panel`: [./tab-panel/EGM.md](./tab-panel/EGM.md)
  - `table`: [./table/EGM.md](./table/EGM.md)
  - `tabs`: [./tabs/EGM.md](./tabs/EGM.md)
  - `text-field`: [./text-field/EGM.md](./text-field/EGM.md)
  - `textarea`: [./textarea/EGM.md](./textarea/EGM.md)
  - `time-field`: [./time-field/EGM.md](./time-field/EGM.md)
  - `toast`: [./toast/EGM.md](./toast/EGM.md)
  - `toast-region`: [./toast-region/EGM.md](./toast-region/EGM.md)
  - `token-editor`: [./token-editor/EGM.md](./token-editor/EGM.md)
  - `toolbar`: [./toolbar/EGM.md](./toolbar/EGM.md)
  - `tooltip`: [./tooltip/EGM.md](./tooltip/EGM.md)
  - `tree`: [./tree/EGM.md](./tree/EGM.md)
  - `tree-item`: [./tree-item/EGM.md](./tree-item/EGM.md)
  - `validation-summary`: [./validation-summary/EGM.md](./validation-summary/EGM.md)

- Direct component re-export wrapper modules (57 modules): `accordion-item.ts`, `alert.ts`, `avatar.ts`, `badge.ts`, `breadcrumbs.ts`, `calendar.ts`, `chat-composer.ts`, `chat-message.ts`, `checkbox.ts`, `color-field.ts`, `color-picker.ts`, `combobox.ts`, `command-palette.ts`, `data-table.ts`, `date-input.ts`, `dialog.ts`, `drawer.ts`, `editor-trigger.ts`, `file-upload.ts`, `icon.ts`, `link.ts`, `menu-item.ts`, `navigation.ts`, `number-field.ts`, `pagination.ts`, `popover.ts`, `progress-bar.ts`, `progress-step.ts`, `progress-steps.ts`, `radio-group.ts`, `radio.ts`, `rating.ts`, `rich-text-editor.ts`, `search-input.ts`, `segmented-control.ts`, `segmented-item.ts`, `select-option.ts`, `skeleton.ts`, `spinner.ts`, `split-view.ts`, `splitter.ts`, `stack.ts`, `swatch.ts`, `switch.ts`, `tab-panel.ts`, `tab.ts`, `table.ts`, `tabs.ts`, `text-field.ts`, `textarea.ts`, `time-field.ts`, `toast-region.ts`, `toast.ts`, `token-editor.ts`, `tooltip.ts`, `tree-item.ts`, `tree.ts`

## Invariants
- `[catalog.ts:definitions]` / `[index.ts:EnElement]` Pure class, barrel, catalog, and definition imports register zero custom elements; registration is explicit via `registerAll()`, `define/*.js`, `createElementScope()`, or `createElementLoader()`.
- `[activation.ts:createElementActivation]` Enforces non-empty tags, matching `ownerDocument`, mode-specific global/scoped ownership invariants, and atomic re-validation with no `await` between final cancellation check and `scope.register(definitions)`.
- `[element-scope.ts:createElementScope]` / `[element-scope.ts:registryCreationScope]` Verifies native scoped/dormant registry capabilities and forbids cross-document or conflicting registry bindings.
- `[delivery.ts:validateDeliveryIdentity]` / `[delivery-profiles.ts:selectDeliveryProfile]` Validates plain-object `DeliveryIdentity` envelopes and frozen delivery catalogs/profiles.
- `[rich-document.ts:decodeRichDocument]` / `[rich-document.ts:safeEditorLink]` Enforces bounded depth/node/byte limits, safe `http:`/`https:`/`mailto:` links, unique token IDs, and returns deeply frozen clones.
- `[activity-feed.ts:EnActivityFeed.requestOlder]` / `[carousel.ts:EnCarousel.change]` / `[chart.ts:EnChart.hiddenKeys]` / `[color-plane.ts:EnColorPlane.propose]` / `[color-wheel.ts:EnColorWheel.exactError]` / `[media-viewer.ts:EnMediaViewer.select]` / `[presence-group.ts:EnPresenceGroup.expanded]` / `[query-builder.ts:EnQueryBuilder.apply]` / `[range-slider.ts:EnRangeSlider.propose]` / `[sheet.ts:EnSheet.requestSnap]` / `[toggle-button.ts:EnToggleButton.constructor]` Semantic user mutations go through synchronous cancelable `dispatchChange` with revision-guarded staging/rollback while author property writes are silent.
- `[carousel.ts:EnCarousel.play]` / `[hover-card.ts:EnHoverCard.triggerEnter]` / `[context-menu.ts:EnContextMenu.showFor]` / `[transcript.ts:EnTranscript.onScroll]` Respect `prefers-reduced-motion`, ignore touch hover, guard touch long-press/pointer drags, and preserve focus/scroll anchoring across updates.

## Side Effects
- `[catalog.ts:registerAll]` / `[activation.ts:createElementActivation.activate]` / `[element-scope.ts:createElementScope]` Register custom elements into target registries, populate module-level `WeakMap` capability/scope caches, create detached probe/creation documents, and upgrade/initialize DOM trees.
- `[delivery-catalog.ts:deliveryCatalog]` / `[delivery-date-picker.ts:datePickerSingleDeferredProfile]` / `[delivery-profiles.ts:eager]` Construct and freeze delivery metadata at module evaluation; `[lazy-manifest.ts:elementLoaders]` thunks dynamically import `./definitions/*.js` on demand.
- Concrete element implementations attach DOM/document/window/`visualViewport` listeners, `ResizeObserver`/`MutationObserver` instances, timers/rAFs, `ElementInternals`/`FormController`, pointer captures, and dispatch `en-change`, `en-input`, `en-action`, `en-page-change`, `en-load-request`, and `en-load-state-change` events (`[activity-feed.ts:EnActivityFeed]`, `[carousel.ts:EnCarousel]`, `[color-plane.ts:EnColorPlane]`, `[context-menu.ts:EnContextMenu]`, `[editor-toolbar.ts:EnEditorToolbar]`, `[hover-card.ts:EnHoverCard]`, `[media-viewer.ts:EnMediaViewer]`, `[presence-group.ts:EnPresenceGroup]`, `[range-slider.ts:EnRangeSlider]`, `[sheet.ts:EnSheet]`, `[toggle-button.ts:EnToggleButton]`, `[transcript.ts:EnTranscript]`).

## Verification
- Run: `npm run test:fast`
