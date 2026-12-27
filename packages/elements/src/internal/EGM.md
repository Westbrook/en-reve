# Internal

## Overview
Core internal base classes, DOM/focus/ID-reference coordination helpers, Lit context provision/consumption, scoped custom-element registry resolution, owned element creation, lazy child upgrade tracking, delivery policy/profile validation and preparation, calendar/date-range/time arithmetic, overlay/popup geometry and surface utilities, and form-associated multiple-choice base shared across `@en-reve/elements`.

## Interface
- `[calendar-adapter.ts:calendarAdapter]` `CalendarFields`, `calendarAdapter(id, locale?)`, and `calendarConfiguration(calendar, locale, value?)` for Gregorian and Buddhist calendar formatting/validation.
- `[carousel-context.ts:CarouselContextProvider]` `CarouselSlideContext`, `CarouselPresentationService`, `carouselContext`, and `CarouselContextProvider` (`set()`).
- `[child-upgrades.ts:ChildUpgrades]` `registryInitialized`, `Host`, and `ChildUpgrades` (`watch`, `definitionReady`, `hostConnected`, `hostDisconnected`).
- `[context-consumer.ts:TargetContext]` `Host`, `TargetContext<T>` (`value`, `setTarget`, `disconnect`), and `ScopedContext<T>` (`value`, `hostConnected`, `hostDisconnected`).
- `[context-provider.ts:ContextProvider]` `ContextProvider<C>` extending `@lit/context` `ContextProvider`.
- `[create-owned-element.ts:createOwnedElement]` `createOwnedElement<K>(owner, tag)` constructing elements in the owner's render registry.
- `[date-picker-feature.ts:loadDatePickerCalendar]` `datePickerCalendarLoaders`, `availableDatePickerCalendar(definition)`, and `loadDatePickerCalendar(options?)`.
- `[date-range.ts:validateRange]` `DateRange`, `UnavailableDate`, `dateRange(value)`, `emptyRange()`, and `validateRange(value, options)`.
- `[delivery-data.ts:freezeDeliveryData]` `freezeDeliveryData<T>(value)` deep-freezing delivery descriptors.
- `[delivery-policy.ts:deliveryProfiles]` `ProfilePolicy`, `eagerProfilePolicy`, `datePickerSingleDeferredPolicy`, `datePickerCalendarFeature`, `commandPaletteRootFeature`, `deliveryProfiles`, and `deliveryFeatures`.
- `[delivery-profile.ts:createProfile]` `hasDeliveryIdentityValues(identity)`, `createProfile(options, library?)`, and `prepareProfile(profile, featureIds, options?)`.
- `[dom-kind.ts:isDOMNode]` Cross-realm structural DOM guards: `isDOMNode`, `isDOMElement`, `isHTMLElement`, `isHTMLButton`, and `isDOMShadowRoot`.
- `[editor-association.ts:EditorAssociation]` `Host<T>` and `EditorAssociation<T>` (`hostConnected`, `hostUpdated`, `hostDisconnected`, `refresh`).
- `[editor-popup.ts:positionEditorPopup]` `editorTriggerAnchor(editor, trigger, caret)`, `positionEditorPopup(popup, editor, anchor, richPicker?, caret?)`, and `observeEditorPopup(editor, popup, position)`.
- `[element-registry.ts:elementRegistry]` `elementRegistry(element)`, `connectionDocument(element)`, `recordConnectionDocument(element)`, and `releaseConnectionDocument(element)`.
- `[en-element.ts:EnElement]` Base `LitElement` class (`ElementSize`, `ElementEventListener`, `ElementEventRemover`) providing `size` reflection, scoped `customElementRegistry` shadow-root and `creationScope` coordination, adoption handling, and protected `getRenderCreationRegistry()`/`getRenderRegistry()` hooks.
- `[focus-participant.ts:claimFocusParticipant]` `TabStopLease`, `registerFocusParticipant`, and `claimFocusParticipant` for composite tab-stop leasing.
- `[host-descriptions.ts:HostDescriptions]` `ReactiveController` syncing host `aria-describedby` ID references to an inner control's `ariaDescribedByElements`.
- `[id-reference.ts:observeIdReference]` `ReferenceRoot`, `Subscriber`, `referenceRoot`, and `observeIdReference` for shared per-root ID observation.
- `[interaction-availability.ts:interactionAvailable]` Checks connection, layout, and non-hidden/non-inert ancestry across slots and shadow roots.
- `[menu-owner.ts:ownMenuItem]` `MenuItemOwner`, `ownMenuItem`, `menuItemOwner`, `MenuCheckState`, `registerMenuCheckState`, and `menuCheckState`.
- `[messages.ts:resolveMessages]` Pure helper merging optional partial message overrides over a defaults record.
- `[multiple-choice.ts:MultipleChoice]` `ChoiceItem`, `selectionValues`, and abstract form-associated `EnElement` base `MultipleChoice` (`formAssociated = true`).
- `[native-surface.ts:setNativeSurfaceOpen]` `setNativeSurfaceOpen` and `nativeSurfaceBeforeToggle` coordinating native dialog/popover `inert` state.
- `[overlay-arrow.ts:positionOverlayArrow]` `overlayArrowTemplate`, `arrowExtent`, and `positionOverlayArrow`.
- `[overlay-trigger.ts:admitOverlayClick]` `AssociatedTrigger`, `eligibleOverlayTrigger`, and `admitOverlayClick`.
- `[popup-measurement.ts:PopupMeasurement]` `PopupMeasurement`, `calibratedOrigin`, `translatedRect`, `viewportBounds`, `verticalSpace`, and `popupFit`.
- `[selection-item.ts:SelectionItemElement]` Abstract `LitElement` base with immediately reflected `value`, `disabled`, and `label` properties.
- `[time.ts:timePresentation]` `TimeSegment`, `TimeSegmentRange`, `TimePrecision`, `TimeOptions`, `timeSeconds`, `timeString`, `timeError`, and `timePresentation`.

## Invariants
- `[calendar-adapter.ts:calendarAdapter]` Only `'gregory'` (`0001-01-01..9999-12-31`, era `'ce'`, offset `0`) and `'buddhist'` (`1941-01-01..9999-12-31`, era `'be'`, offset `+543`) calendars are accepted; `Intl.DateTimeFormat` resolved calendar must match `id`, invalid ranges/monthCodes throw `RangeError`, and `calendarConfiguration` never silently substitutes another calendar.
- `[carousel-context.ts:CarouselContextProvider]` Subscribing to `carouselContext` does not admit a slide; per-slide values are stored in a `WeakMap`, frozen when non-null, and new subscribers immediately receive the current value or `null`.
- `[child-upgrades.ts:ChildUpgrades]` Keeps one unresolved `whenDefined` promise per `(registry, tag)` in `WeakMap` `pendingDefinitions`, holds subscribers via `WeakRef` with an epoch guard, ignores non-hyphenated or `:defined` elements, upgrades detached defined elements at most once, and coalesces notifications per microtask.
- `[context-consumer.ts:TargetContext]` `ContextRoot` instances are ref-counted per `Document` and detached at zero users; `TargetContext` ignores disconnected targets and unchanged composed ancestry; both `TargetContext` and `ScopedContext` guard callbacks with monotonic generation counters.
- `[context-provider.ts:ContextProvider]` Calls `stopImmediatePropagation()` on matching `context-request` events whose requester is not `host`, and defers `super.hostConnected()` via an installed guard until after the wrapped listener is attached.
- `[create-owned-element.ts:createOwnedElement]` Throws if `elementRegistry(owner)?.get(tag)` is undefined; for owners from an adopted foreign realm, constructs via `<template>` and `registryCreationScope(document, registry).importNode`.
- `[date-picker-feature.ts:loadDatePickerCalendar]` `datePickerCalendarLoaders` is frozen and retains no host or registry; `loadDatePickerCalendar` unwraps `DefinitionLoadError` when `error.stage === 'load'` to rethrow `error.cause`.
- `[date-range.ts:validateRange]` `dateRange` normalizes reversed ranges and returns a frozen `DateRange` or `undefined`; `validateRange` requires non-empty supported endpoints within `min`/`max` and `step` (rejecting multi-day ranges when `step > 1`) and caps `unavailableDate` checks at fewer than 36,600 days.
- `[delivery-profile.ts:createProfile]` Enforces plain-object/plain-array shapes, reserves `'en-reve/'` for `library=true`, requires unique namespace-prefixed feature IDs, allowlisted loader tags with finite JSON scalar initial properties (disallowing `__proto__`/`prototype`/`constructor`), and immutable loader manifests; `prepareProfile` validates all requested feature IDs and bindings before starting any imports.
- `[dom-kind.ts:isDOMNode]` Uses structural checks (`nodeType`, `getRootNode`, XHTML `namespaceURI`, `localName`, shadow root `host`) rather than `instanceof` to survive cross-realm adoption.
- `[editor-association.ts:EditorAssociation]` Precedence is explicit `host.editor` > `host.for` ID lookup in `host.getRootNode()` > implicit `ScopedContext`; explicit references win even when unresolved.
- `[editor-popup.ts:positionEditorPopup]` `editorTriggerAnchor` prefers trigger rect and falls back to caret only when trigger is outside visible bounds and caret is visible; `positionEditorPopup` clamps within `visualViewport` with 8px edge margin and 4px gap, honors RTL, and shifts vertically if overlapping a visible wrapped caret.
- `[element-registry.ts:elementRegistry]` Preserves an explicit `null` scoped `customElementRegistry` instead of falling back to `ownerDocument.defaultView.customElements`.
- `[en-element.ts:EnElement.createRenderRoot]` `normalizeSize` maps unknown sizes to `'medium'`; `attachShadow` and `createRenderRoot` throw on conflicting explicit shadow registries; `#containingRenderCreationRegistry` throws if render context changes during cross-copy resolution; foreign-realm `NotAllowedError` falls back to a local `<style>` tag only when all `elementStyles` expose `cssText`.
- `[focus-participant.ts:claimFocusParticipant]` Superseded leases are no-ops; releasing a registered participant restores tab stop `0`; external author `tabindex` mutations revoke native leases.
- `[id-reference.ts:observeIdReference]` Accepts only `Document` or `ShadowRoot` with `getElementById`; at most one `RootReferences` `MutationObserver` is active per `ReferenceRoot`; duplicate identical element resolutions are suppressed.
- `[interaction-availability.ts:interactionAvailable]` Returns `false` if disconnected, empty client rects, or any ancestor across `assignedSlot`, `parentElement`, and `ShadowRoot.host` has `hidden`/`inert` or computed `display:none`/`visibility:hidden|collapse`.
- `[multiple-choice.ts:MultipleChoice.toggle]` Enforces unique nonempty choice values, blocks changes when disabled/readOnly/hidden or `!proposed.length && !allowEmpty`, stages/rolls back transactionally via `dispatchChange`, and collapses `expanded` when disabled/readOnly.
- `[native-surface.ts:nativeSurfaceBeforeToggle]` Ignores bubbled toggle events (`event.target !== surface`) and reconciles final `inert` state in a microtask against live `dialog.open` or `:popover-open`.
- `[overlay-arrow.ts:positionOverlayArrow]` Arrow SVG is decorative (`aria-hidden="true"`, `focusable="false"`); reads per-side border widths, sizes a fill-only `.en-overlay-arrow-bridge` rect to cover the inner half of the surface border plus 0.5px overlap, and hides arrow when no non-overlapping side matches, arrow height is 0, surface edge is too short, or clamped center falls outside trigger span.
- `[overlay-trigger.ts:admitOverlayClick]` Admits clicks only when `eligibleOverlayTrigger` holds and `!event.defaultPrevented`.
- `[popup-measurement.ts:PopupMeasurement.schedule]` Coalesces concurrent triggers to one rAF; `calibratedOrigin` uses 0.5px hysteresis; `popupFit` requires `!widthChanged`, `!heightChanged`, intersection, positive dimensions, and available height within 0.5px of `minimumHeight` for `'visible'`.
- `[time.ts:timeError]` Validates `precision`, integer `step` in `[1, 86400]`, bounds, `wrap`, and step alignment; `[time.ts:timePresentation]` throws `RangeError` for unsupported locales or hour cycles.

## Side Effects
- `[calendar-adapter.ts:calendarAdapter]` Caches `Intl.DateTimeFormat` instances in a per-adapter `Map`.
- `[carousel-context.ts:CarouselContextProvider]` Installs a `ContextProvider` controller on `host` and synchronously invokes slide subscriber callbacks on `set()`.
- `[child-upgrades.ts:ChildUpgrades]` Mutates module-level `pendingDefinitions` `WeakMap`, calls `registry.upgrade()` on detached defined elements, attaches/removes capturing `en-internal-registry-initialized` listeners on `ownerDocument`, and schedules microtasks.
- `[context-consumer.ts:retainRoot]` Mutates module-level `roots` `WeakMap`, attaches/detaches `ContextRoot` on `Document`, dispatches `ContextEvent`, installs/disconnects `MutationObserver` and `slotchange` listeners, and calls `host.requestUpdate()`.
- `[context-provider.ts:ContextProvider]` Replaces `LitContextProvider`'s `context-request` listener on `host`.
- `[create-owned-element.ts:createOwnedElement]` Creates DOM elements via `document.createElement` or `<template>`/`importNode`.
- `[date-picker-feature.ts:availableDatePickerCalendar]` Mutates module-level `available` definition cache and dynamically imports `../definitions/calendar.js` on demand.
- `[delivery-profile.ts:prepareProfile]` Mutates module-level `manifests` and `profiles` `WeakMaps`, freezes snapshots, and triggers async definition imports via `createDefinitionPreparation(loaders).load()`.
- `[editor-association.ts:EditorAssociation]` Attaches a subtree `MutationObserver` on `host.getRootNode()`.
- `[editor-popup.ts:observeEditorPopup]` Mutates inline styles (`--popup-height`, `--popup-width`, `top`, `left`), creates a `ResizeObserver`, and attaches passive scroll listeners across composed ancestors.
- `[element-registry.ts:recordConnectionDocument]` Mutates module-level `connectedDocuments` `WeakMap`.
- `[en-element.ts:EnElement]` Defines a non-enumerable symbol method on `EnElement.prototype`; attaches `StaticStylesController`; mutates `this.renderOptions.creationScope`; attaches shadow roots and optional fallback `<style>` elements.
- `[focus-participant.ts:participants]` Mutates module-level `WeakMaps` (`participants`, `nativeOwners`) and unregistered hosts' `tabindex` attribute.
- `[host-descriptions.ts:HostDescriptions]` Subscribes to `observeIdReference` and mutates/clears `control.ariaDescribedByElements`.
- `[id-reference.ts:roots]` Caches `RootReferences` in a module-level `WeakMap` and attaches/disconnects subtree `MutationObserver`s.
- `[menu-owner.ts:owners]` Mutates module-level `WeakMaps` (`owners`, `checks`).
- `[multiple-choice.ts:MultipleChoice]` Attaches `ElementInternals`, `FormController`, `SelectionChildrenController`, `DefaultState`, document capture `pointerdown` listener, dispatches cancelable `'en-change'` events, and mutates shadow checkbox `.checked`, `#choices.scrollTop`, and focus.
- `[native-surface.ts:setNativeSurfaceOpen]` Mutates `surface.inert` and schedules microtask reconciliation.
- `[overlay-arrow.ts:positionOverlayArrow]` Mutates `.en-overlay-arrow` `dataset.side`, inline style properties, and `.en-overlay-arrow-bridge` `y`/`height` attributes.
- `[overlay-trigger.ts:admitOverlayClick]` Calls `event.preventDefault()`.
- `[popup-measurement.ts:PopupMeasurement]` Registers window/`visualViewport`/shadow-root scroll & resize listeners, `ResizeObserver`, and `requestAnimationFrame`/`cancelAnimationFrame`.
- `[selection-item.ts:SelectionItemElement]` Attaches `StaticStylesController` and mutates host `value`, `disabled`, and `label` attributes.

## Verification
- Run: `npm run test:fast`
